const { body, param, query } = require('express-validator')

const statusValues = ['active', 'inactive', 'Active', 'Inactive']

const employeeIdParam = [param('id').isUUID().withMessage('Valid employee id is required')]

const employeeListRules = [
  query('q').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
  query('status').optional({ checkFalsy: true }).isIn(statusValues).withMessage('Invalid status'),
  query('page').optional({ checkFalsy: true }).isInt({ min: 1 }).toInt(),
  query('limit').optional({ checkFalsy: true }).isInt({ min: 1, max: 100 }).toInt(),
]

const employeeCreateRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 120 }),
  body('email').trim().isEmail().withMessage('Valid email is required').isLength({ max: 160 }),
  body('username').trim().notEmpty().withMessage('Username is required').isLength({ max: 80 }),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').optional({ nullable: true, checkFalsy: true }).isLength({ max: 40 }),
  body('status').optional({ checkFalsy: true }).isIn(statusValues).withMessage('Invalid status'),
]

const employeeUpdateRules = [
  ...employeeIdParam,
  body('name').optional().trim().notEmpty().isLength({ max: 120 }),
  body('email').optional().trim().isEmail().isLength({ max: 160 }),
  body('username').optional().trim().notEmpty().isLength({ max: 80 }),
  body('password').optional({ checkFalsy: true }).isLength({ min: 6 }),
  body('phone').optional({ nullable: true, checkFalsy: true }).isLength({ max: 40 }),
  body('status').optional({ checkFalsy: true }).isIn(statusValues).withMessage('Invalid status'),
]

module.exports = {
  employeeCreateRules,
  employeeIdParam,
  employeeListRules,
  employeeUpdateRules,
}
