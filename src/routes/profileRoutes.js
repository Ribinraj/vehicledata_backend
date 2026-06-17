const express = require('express')
const {
  changePassword,
  getProfile,
  updateProfile,
} = require('../controllers/profileController')
const authenticate = require('../middleware/auth')
const validate = require('../middleware/validate')
const {
  changePasswordRules,
  updateProfileRules,
} = require('../validators/profileValidators')

const router = express.Router()

router.use(authenticate)
router.get('/', getProfile)
router.put('/', updateProfileRules, validate, updateProfile)
router.put('/password', changePasswordRules, validate, changePassword)

module.exports = router
