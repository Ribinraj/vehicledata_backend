const { body } = require('express-validator')

const loginRules = [
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('password').notEmpty().withMessage('Password is required'),
]

const refreshRules = [
  body('refreshToken').notEmpty().withMessage('Refresh token is required'),
]

module.exports = {
  loginRules,
  refreshRules,
}

