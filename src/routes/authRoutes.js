const express = require('express')
const authenticate = require('../middleware/auth')
const validate = require('../middleware/validate')
const { login, logout, me, refresh } = require('../controllers/authController')
const { loginRules, refreshRules } = require('../validators/authValidators')

const router = express.Router()

router.post('/login', loginRules, validate, login)
router.post('/refresh', refreshRules, validate, refresh)
router.post('/logout', logout)
router.get('/me', authenticate, me)

module.exports = router

