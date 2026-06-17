const { ROLES } = require('../constants/roles')
const ApiError = require('../utils/apiError')

const requirePermission = (...permissions) => (req, _res, next) => {
  const userPermissions = req.user?.permissions || []
  const employeeVehicleEdit =
    req.user?.role === ROLES.EMPLOYEE &&
    permissions.length === 1 &&
    permissions[0] === 'editVehicles'
  const allowed =
    req.user?.role === ROLES.MASTER_ADMIN ||
    employeeVehicleEdit ||
    permissions.every((item) => userPermissions.includes(item))
  if (!allowed) {
    next(new ApiError(403, 'You do not have permission to perform this action'))
    return
  }
  next()
}

const requireMasterAdmin = (req, _res, next) => {
  if (req.user?.role !== ROLES.MASTER_ADMIN) {
    next(new ApiError(403, 'Only Master Admin can perform this action'))
    return
  }
  next()
}

const requireAdmin = (req, _res, next) => {
  if (![ROLES.MASTER_ADMIN, ROLES.ADMIN].includes(req.user?.role)) {
    next(new ApiError(403, 'Only admin can manage employees'))
    return
  }
  next()
}

module.exports = {
  requireAdmin,
  requireMasterAdmin,
  requirePermission,
}
