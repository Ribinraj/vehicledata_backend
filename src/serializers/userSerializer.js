const { getDefaultPermissions, ROLES } = require('../constants/roles')

const userPermissions = (user) => {
  if (user.role === ROLES.MASTER_ADMIN) {
    return getDefaultPermissions(ROLES.MASTER_ADMIN)
  }
  return Array.isArray(user.permissions) ? user.permissions : []
}

const appStatus = (status) => String(status || '').toLowerCase()

const authUser = (user) => ({
  id: user.id,
  username: user.username,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  status: appStatus(user.status),
  permissions: userPermissions(user),
})

const profileUser = (user) => ({
  ...authUser(user),
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
})

module.exports = {
  authUser,
  profileUser,
}
