const { validationResult } = require('express-validator')
const ApiError = require('../utils/apiError')

const validate = (req, _res, next) => {
  const result = validationResult(req)
  if (result.isEmpty()) {
    next()
    return
  }

  next(new ApiError(422, 'Validation failed', result.array()))
}

module.exports = validate

