const express = require('express')
const authenticate = require('../middleware/auth')
const { requireMasterAdmin, requirePermission } = require('../middleware/authorize')
const validate = require('../middleware/validate')
const {
  assignRole,
  createUser,
  deleteUser,
  getUser,
  listUsers,
  updatePermissions,
  updateUser,
} = require('../controllers/userController')
const {
  assignRoleRules,
  createUserRules,
  idParam,
  updatePermissionsRules,
  updateUserRules,
} = require('../validators/userValidators')

const router = express.Router()

router.use(authenticate)
router.get('/', requirePermission('viewUsers'), listUsers)
router.post('/', requirePermission('createUsers'), createUserRules, validate, createUser)
router.get('/:id', requirePermission('viewUsers'), idParam, validate, getUser)
router.put('/:id', requirePermission('editUsers'), updateUserRules, validate, updateUser)
router.delete('/:id', requirePermission('deleteUsers'), idParam, validate, deleteUser)
router.patch('/:id/role', requireMasterAdmin, assignRoleRules, validate, assignRole)
router.patch('/:id/permissions', requireMasterAdmin, updatePermissionsRules, validate, updatePermissions)

module.exports = router
