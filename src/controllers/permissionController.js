const { PERMISSION_CATALOG, ROLE_PERMISSIONS } = require('../constants/roles')
const asyncHandler = require('../utils/asyncHandler')

const getPermissions = asyncHandler(async (_req, res) => {
  res.json({
    catalog: PERMISSION_CATALOG,
    rolePermissions: ROLE_PERMISSIONS,
  })
})

module.exports = {
  getPermissions,
}
