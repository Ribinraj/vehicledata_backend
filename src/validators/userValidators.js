const { body, param } = require('express-validator')
const { PERMISSIONS, ROLES } = require('../constants/roles')

const roleValues = [ROLES.MASTER_ADMIN, ROLES.ADMIN, ROLES.EMPLOYEE]

const idParam = [param('id').isUUID().withMessage('Valid user id is required')]

const createUserRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 120 }),
  body('email').trim().isEmail().withMessage('Valid email is required').isLength({ max: 160 }),
  body('username').trim().notEmpty().withMessage('Username is required').isLength({ max: 80 }),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').optional({ nullable: true, checkFalsy: true }).isLength({ max: 40 }),
  body('role').optional().isIn(roleValues).withMessage('Invalid role'),
  body('status').optional().isIn(['Active', 'Inactive']).withMessage('Invalid status'),
  body('permissions').optional().isArray().withMessage('Permissions must be an array'),
  body('permissions.*').optional().isIn(PERMISSIONS).withMessage('Invalid permission'),
]

const updateUserRules = [
  ...idParam,
  body('name').optional().trim().notEmpty().isLength({ max: 120 }),
  body('email').optional().trim().isEmail().isLength({ max: 160 }),
  body('username').optional().trim().notEmpty().isLength({ max: 80 }),
  body('password').optional({ checkFalsy: true }).isLength({ min: 6 }),
  body('phone').optional({ nullable: true, checkFalsy: true }).isLength({ max: 40 }),
  body('role').optional().isIn(roleValues).withMessage('Invalid role'),
  body('status').optional().isIn(['Active', 'Inactive']).withMessage('Invalid status'),
  body('permissions').optional().isArray().withMessage('Permissions must be an array'),
  body('permissions.*').optional().isIn(PERMISSIONS).withMessage('Invalid permission'),
]

const assignRoleRules = [
  ...idParam,
  body('role').isIn([ROLES.ADMIN, ROLES.EMPLOYEE]).withMessage('Role must be Admin or Employee'),
]

const updatePermissionsRules = [
  ...idParam,
  body('permissions').isArray().withMessage('Permissions must be an array'),
  body('permissions.*').isIn(PERMISSIONS).withMessage('Invalid permission'),
]

module.exports = {
  assignRoleRules,
  createUserRules,
  idParam,
  updatePermissionsRules,
  updateUserRules,
}
