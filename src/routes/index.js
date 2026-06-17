const express = require('express')
const authRoutes = require('./authRoutes')
const dashboardRoutes = require('./dashboardRoutes')
const employeeRoutes = require('./employeeRoutes')
const permissionRoutes = require('./permissionRoutes')
const profileRoutes = require('./profileRoutes')
const reportRoutes = require('./reportRoutes')
const userRoutes = require('./userRoutes')
const vehicleRoutes = require('./vehicleRoutes')

const router = express.Router()

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

router.use('/auth', authRoutes)
router.use('/dashboard', dashboardRoutes)
router.use('/employees', employeeRoutes)
router.use('/permissions', permissionRoutes)
router.use('/profile', profileRoutes)
router.use('/reports', reportRoutes)
router.use('/users', userRoutes)
router.use('/vehicles', vehicleRoutes)

module.exports = router
