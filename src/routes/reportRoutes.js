const express = require('express')
const authenticate = require('../middleware/auth')
const { requirePermission } = require('../middleware/authorize')
const { getRenewalReport } = require('../controllers/reportController')

const router = express.Router()

router.get('/renewals', authenticate, requirePermission('viewReports'), getRenewalReport)

module.exports = router

