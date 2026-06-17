const ApiError = require('../utils/apiError')

const errorHandler = (error, _req, res, _next) => {
  const statusCode = error instanceof ApiError ? error.statusCode : 500
  const message = error instanceof ApiError ? error.message : 'Internal server error'

  if (statusCode === 500) {
    console.error(error)
  }

  res.status(statusCode).json({
    message,
    details: error.details || null,
  })
}

module.exports = errorHandler

