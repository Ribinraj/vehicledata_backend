const express = require('express')
const authenticate = require('../middleware/auth')
const { requirePermission } = require('../middleware/authorize')
const validate = require('../middleware/validate')
const {
  createVehicle,
  deleteVehicle,
  getVehicle,
  listVehicles,
  updateVehicle,
} = require('../controllers/vehicleController')
const {
  vehicleCreateRules,
  vehicleIdParam,
  vehicleListRules,
  vehicleUpdateRules,
} = require('../validators/vehicleValidators')

const router = express.Router()

router.use(authenticate)
router.get('/', requirePermission('viewVehicles'), vehicleListRules, validate, listVehicles)
router.post('/', requirePermission('addVehicles'), vehicleCreateRules, validate, createVehicle)
router.get('/:id', requirePermission('viewVehicles'), vehicleIdParam, validate, getVehicle)
router.put('/:id', requirePermission('editVehicles'), vehicleUpdateRules, validate, updateVehicle)
router.delete('/:id', requirePermission('deleteVehicles'), vehicleIdParam, validate, deleteVehicle)

module.exports = router

