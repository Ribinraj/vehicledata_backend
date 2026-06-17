const { body } = require('express-validator')

const updateProfileRules = [
  body('name').optional().trim().notEmpty().withMessage('Name is required').isLength({ max: 120 }),
  body('email').optional().trim().isEmail().withMessage('Valid email is required').isLength({ max: 160 }),
  body('phone').optional({ nullable: true, checkFalsy: true }).trim().isLength({ max: 40 }),
]

const changePasswordRules = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('New password must be at least 8 characters long'),
]

module.exports = {
  changePasswordRules,
  updateProfileRules,
}
