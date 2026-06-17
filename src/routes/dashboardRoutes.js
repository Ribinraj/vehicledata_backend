const express = require('express')
const authenticate = require('../middleware/auth')
const { requirePermission } = require('../middleware/authorize')
const {
  getDashboard,
  getDashboardHome,
  getRecentlyRenewed,
  getUpcomingRenewals,
} = require('../controllers/dashboardController')

const router = express.Router()

router.use(authenticate, requirePermission('viewDashboard'))
router.get('/', getDashboard)
router.get('/home', getDashboardHome)
router.get('/upcoming-renewals', getUpcomingRenewals)
router.get('/recently-renewed', getRecentlyRenewed)

module.exports = router
