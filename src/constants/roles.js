const ROLES = {
  MASTER_ADMIN: 'Master Admin',
  ADMIN: 'Admin',
  EMPLOYEE: 'Employee',
}

const PERMISSION_CATALOG = [
  { key: 'viewDashboard', label: 'View dashboard', module: 'Dashboard' },
  { key: 'viewVehicles', label: 'View vehicle data', module: 'Vehicles' },
  { key: 'searchVehicles', label: 'Search and filter vehicles', module: 'Vehicles' },
  { key: 'addVehicles', label: 'Add vehicles', module: 'Vehicles' },
  { key: 'editVehicles', label: 'Edit vehicles', module: 'Vehicles' },
  { key: 'deleteVehicles', label: 'Delete vehicles', module: 'Vehicles' },
  { key: 'viewUsers', label: 'View users', module: 'Users' },
  { key: 'createUsers', label: 'Create users', module: 'Users' },
  { key: 'editUsers', label: 'Edit users', module: 'Users' },
  { key: 'deleteUsers', label: 'Delete users', module: 'Users' },
  { key: 'assignRoles', label: 'Assign roles', module: 'Permissions' },
  { key: 'changePermissions', label: 'Change permissions', module: 'Permissions' },
  { key: 'viewReports', label: 'View reports', module: 'Reports' },
  { key: 'viewSettings', label: 'View settings', module: 'Settings' },
]

const PERMISSIONS = PERMISSION_CATALOG.map((permission) => permission.key)

const ROLE_PERMISSIONS = {
  [ROLES.MASTER_ADMIN]: PERMISSIONS,
  [ROLES.ADMIN]: [
    'viewDashboard',
    'viewVehicles',
    'searchVehicles',
    'addVehicles',
    'editVehicles',
    'deleteVehicles',
    'viewUsers',
    'createUsers',
    'editUsers',
    'deleteUsers',
    'viewReports',
    'viewSettings',
  ],
  [ROLES.EMPLOYEE]: [
    'viewDashboard',
    'viewVehicles',
    'searchVehicles',
    'viewReports',
  ],
}

const getDefaultPermissions = (role) => ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS[ROLES.EMPLOYEE]

module.exports = {
  getDefaultPermissions,
  PERMISSIONS,
  PERMISSION_CATALOG,
  ROLE_PERMISSIONS,
  ROLES,
}
