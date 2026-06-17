const express = require('express')
const authenticate = require('../middleware/auth')
const { requireMasterAdmin } = require('../middleware/authorize')
const { getPermissions } = require('../controllers/permissionController')

const router = express.Router()

router.get('/', authenticate, requireMasterAdmin, getPermissions)

module.exports = router

