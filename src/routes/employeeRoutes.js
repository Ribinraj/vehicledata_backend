const express = require('express')
const authenticate = require('../middleware/auth')
const { requireAdmin } = require('../middleware/authorize')
const validate = require('../middleware/validate')
const {
  createEmployee,
  getEmployee,
  listEmployees,
  updateEmployee,
} = require('../controllers/employeeController')
const {
  employeeCreateRules,
  employeeIdParam,
  employeeListRules,
  employeeUpdateRules,
} = require('../validators/employeeValidators')

const router = express.Router()

router.use(authenticate, requireAdmin)
router.get('/', employeeListRules, validate, listEmployees)
router.post('/', employeeCreateRules, validate, createEmployee)
router.get('/:id', employeeIdParam, validate, getEmployee)
router.put('/:id', employeeUpdateRules, validate, updateEmployee)

module.exports = router
