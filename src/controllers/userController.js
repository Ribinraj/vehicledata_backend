const bcrypt = require('bcryptjs')
const { Op } = require('sequelize')
const { getDefaultPermissions, ROLES } = require('../constants/roles')
const { User } = require('../models')
const ApiError = require('../utils/apiError')
const asyncHandler = require('../utils/asyncHandler')

const safeUser = (user) => user.toSafeJSON()

const canModifyTarget = (actor, target) => {
  if (target.role !== ROLES.MASTER_ADMIN) return true
  return actor.role === ROLES.MASTER_ADMIN
}

const listUsers = asyncHandler(async (req, res) => {
  const { q, role, status } = req.query
  const where = {}
  if (role) where.role = role
  if (status) where.status = status
  if (q) {
    where[Op.or] = [
      { name: { [Op.like]: `%${q}%` } },
      { email: { [Op.like]: `%${q}%` } },
      { username: { [Op.like]: `%${q}%` } },
    ]
  }
  const users = await User.findAll({ where, order: [['createdAt', 'DESC']] })
  res.json({ users: users.map(safeUser) })
})

const getUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id)
  if (!user) throw new ApiError(404, 'User not found')
  res.json({ user: safeUser(user) })
})

const createUser = asyncHandler(async (req, res) => {
  const requestedRole = req.user.role === ROLES.MASTER_ADMIN ? req.body.role || ROLES.EMPLOYEE : ROLES.EMPLOYEE
  if (requestedRole === ROLES.MASTER_ADMIN && req.user.role !== ROLES.MASTER_ADMIN) {
    throw new ApiError(403, 'Only Master Admin can create Master Admin users')
  }

  const passwordHash = await bcrypt.hash(req.body.password, 12)
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    username: req.body.username,
    passwordHash,
    phone: req.body.phone || null,
    role: requestedRole,
    status: req.body.status || 'Active',
    permissions:
      req.user.role === ROLES.MASTER_ADMIN && Array.isArray(req.body.permissions)
        ? req.body.permissions
        : getDefaultPermissions(requestedRole),
  })

  res.status(201).json({ user: safeUser(user) })
})

const updateUser = asyncHandler(async (req, res) => {
  const user = await User.scope('withPassword').findByPk(req.params.id)
  if (!user) throw new ApiError(404, 'User not found')
  if (!canModifyTarget(req.user, user)) throw new ApiError(403, 'Admin cannot modify Master Admin accounts')

  const updates = {
    name: req.body.name ?? user.name,
    email: req.body.email ?? user.email,
    username: req.body.username ?? user.username,
    phone: req.body.phone ?? user.phone,
    status: req.body.status ?? user.status,
  }

  if (req.body.password) {
    updates.passwordHash = await bcrypt.hash(req.body.password, 12)
  }

  if (req.user.role === ROLES.MASTER_ADMIN) {
    updates.role = req.body.role ?? user.role
    updates.permissions = Array.isArray(req.body.permissions)
      ? req.body.permissions
      : req.body.role && req.body.role !== user.role
        ? getDefaultPermissions(req.body.role)
        : user.permissions
  }

  await user.update(updates)
  const fresh = await User.findByPk(user.id)
  res.json({ user: safeUser(fresh) })
})

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id)
  if (!user) throw new ApiError(404, 'User not found')
  if (!canModifyTarget(req.user, user)) throw new ApiError(403, 'Admin cannot delete Master Admin accounts')
  if (user.role === ROLES.MASTER_ADMIN) throw new ApiError(403, 'Master Admin accounts cannot be deleted')
  await user.destroy()
  res.json({ message: 'User deleted' })
})

const assignRole = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id)
  if (!user) throw new ApiError(404, 'User not found')
  if (user.role === ROLES.MASTER_ADMIN) throw new ApiError(403, 'Master Admin role cannot be changed')
  await user.update({
    role: req.body.role,
    permissions: getDefaultPermissions(req.body.role),
  })
  res.json({ user: safeUser(user) })
})

const updatePermissions = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id)
  if (!user) throw new ApiError(404, 'User not found')
  if (user.role === ROLES.MASTER_ADMIN) throw new ApiError(403, 'Master Admin permissions cannot be reduced')
  await user.update({ permissions: req.body.permissions })
  res.json({ user: safeUser(user) })
})

module.exports = {
  assignRole,
  createUser,
  deleteUser,
  getUser,
  listUsers,
  updatePermissions,
  updateUser,
}
