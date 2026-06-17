const { body, param, query } = require('express-validator')
const { DOCUMENT_RENEWAL_FIELDS } = require('../services/vehicleDocuments')

const vehicleIdParam = [param('id').isUUID().withMessage('Valid vehicle id is required')]

const dateField = (name) => body(name).optional({ nullable: true, checkFalsy: true }).isISO8601()

const renewalDateRules = () => DOCUMENT_RENEWAL_FIELDS.flatMap(({ renewedKey, expiryKey, name }) => [
  dateField(renewedKey),
  dateField(expiryKey),
  body(renewedKey).custom((value, { req }) => {
    if (value && !req.body[expiryKey]) {
      throw new Error(`${name} last date is required when renewed date is provided`)
    }
    return true
  }),
  body(expiryKey).custom((value, { req }) => {
    if (value && !req.body[renewedKey]) {
      throw new Error(`${name} renewed date is required when last date is provided`)
    }
    return true
  }),
])

const vehicleCreateRules = [
  body('vehicleNumber').trim().notEmpty().withMessage('Vehicle number is required').isLength({ max: 40 }),
  body('vehicleType').trim().notEmpty().withMessage('Vehicle type is required').isLength({ max: 80 }),
  body('owner').trim().notEmpty().withMessage('Owner is required').isLength({ max: 120 }),
  body('wheels').isInt({ min: 2, max: 32 }).withMessage('Wheels must be a valid number'),
  body('model').optional({ nullable: true, checkFalsy: true }).isLength({ max: 80 }),
  body('idValue').optional().isFloat({ min: 0 }).withMessage('ID value must be a positive number'),
  body('status').optional().isIn(['Active', 'Maintenance', 'Inactive']),
  body('location').optional({ nullable: true, checkFalsy: true }).isLength({ max: 120 }),
  body('driver').optional({ nullable: true, checkFalsy: true }).isLength({ max: 120 }),
  ...renewalDateRules(),
]

const vehicleUpdateRules = [
  ...vehicleIdParam,
  body('vehicleNumber').optional().trim().notEmpty().isLength({ max: 40 }),
  body('vehicleType').optional().trim().notEmpty().isLength({ max: 80 }),
  body('owner').optional().trim().notEmpty().isLength({ max: 120 }),
  body('wheels').optional().isInt({ min: 2, max: 32 }),
  body('model').optional({ nullable: true, checkFalsy: true }).isLength({ max: 80 }),
  body('idValue').optional().isFloat({ min: 0 }),
  body('status').optional().isIn(['Active', 'Maintenance', 'Inactive']),
  body('location').optional({ nullable: true, checkFalsy: true }).isLength({ max: 120 }),
  body('driver').optional({ nullable: true, checkFalsy: true }).isLength({ max: 120 }),
  ...renewalDateRules(),
]

const vehicleListRules = [
  query('q').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
  query('status').optional({ checkFalsy: true }).isIn(['Active', 'Maintenance', 'Inactive']),
  query('type').optional({ checkFalsy: true }).trim().isLength({ max: 80 }),
  query('owner').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
  query('page').optional({ checkFalsy: true }).isInt({ min: 1 }).toInt(),
  query('limit').optional({ checkFalsy: true }).isInt({ min: 1, max: 100 }).toInt(),
]

module.exports = {
  vehicleCreateRules,
  vehicleIdParam,
  vehicleListRules,
  vehicleUpdateRules,
}
