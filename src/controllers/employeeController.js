const bcrypt = require('bcryptjs')
const { Op, UniqueConstraintError } = require('sequelize')
const { getDefaultPermissions, ROLES } = require('../constants/roles')
const { User } = require('../models')
const { profileUser } = require('../serializers/userSerializer')
const ApiError = require('../utils/apiError')
const asyncHandler = require('../utils/asyncHandler')

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 20

const employeeUser = (user) => profileUser(user)

const toBackendStatus = (status) => {
  if (!status) return null
  const normalized = String(status).toLowerCase()
  if (normalized === 'active') return 'Active'
  if (normalized === 'inactive') return 'Inactive'
  return null
}

const rethrowEmployeeWriteError = (error) => {
  if (error instanceof UniqueConstraintError) {
    throw new ApiError(409, 'Username or email already exists')
  }
  throw error
}

const employeeWhere = (extra = {}) => ({
  role: ROLES.EMPLOYEE,
  ...extra,
})

const listEmployees = asyncHandler(async (req, res) => {
  const { q, status } = req.query
  const page = Number.parseInt(req.query.page, 10) || DEFAULT_PAGE
  const limit = Number.parseInt(req.query.limit, 10) || DEFAULT_LIMIT
  const offset = (page - 1) * limit
  const statusValue = toBackendStatus(status)
  const where = employeeWhere(statusValue ? { status: statusValue } : {})

  if (q) {
    where[Op.or] = [
      { name: { [Op.like]: `%${q}%` } },
      { email: { [Op.like]: `%${q}%` } },
      { username: { [Op.like]: `%${q}%` } },
      { phone: { [Op.like]: `%${q}%` } },
    ]
  }

  const { count, rows } = await User.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
  })

  res.json({
    employees: rows.map(employeeUser),
    pagination: {
      page,
      limit,
      total: count,
      totalPages: Math.ceil(count / limit) || 1,
    },
  })
})

const getEmployee = asyncHandler(async (req, res) => {
  const employee = await User.findOne({ where: employeeWhere({ id: req.params.id }) })
  if (!employee) throw new ApiError(404, 'Employee not found')
  res.json({ employee: employeeUser(employee) })
})

const createEmployee = asyncHandler(async (req, res) => {
  const passwordHash = await bcrypt.hash(req.body.password, 12)

  let employee
  try {
    employee = await User.create({
      name: req.body.name,
      email: req.body.email,
      username: req.body.username,
      passwordHash,
      phone: req.body.phone || null,
      role: ROLES.EMPLOYEE,
      status: toBackendStatus(req.body.status) || 'Active',
      permissions: getDefaultPermissions(ROLES.EMPLOYEE),
    })
  } catch (error) {
    rethrowEmployeeWriteError(error)
  }

  res.status(201).json({
    message: 'Employee registered successfully',
    employee: employeeUser(employee),
  })
})

const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await User.scope('withPassword').findOne({
    where: employeeWhere({ id: req.params.id }),
  })
  if (!employee) throw new ApiError(404, 'Employee not found')

  const updates = {
    name: req.body.name ?? employee.name,
    email: req.body.email ?? employee.email,
    username: req.body.username ?? employee.username,
    phone: req.body.phone ?? employee.phone,
    status: toBackendStatus(req.body.status) ?? employee.status,
    role: ROLES.EMPLOYEE,
    permissions: getDefaultPermissions(ROLES.EMPLOYEE),
  }

  if (req.body.password) {
    updates.passwordHash = await bcrypt.hash(req.body.password, 12)
  }

  try {
    await employee.update(updates)
  } catch (error) {
    rethrowEmployeeWriteError(error)
  }

  const fresh = await User.findByPk(employee.id)
  res.json({
    message: 'Employee updated successfully',
    employee: employeeUser(fresh),
  })
})

module.exports = {
  createEmployee,
  getEmployee,
  listEmployees,
  updateEmployee,
}
