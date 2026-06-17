const jwt = require('jsonwebtoken')
const env = require('../config/env')
const { User } = require('../models')
const ApiError = require('../utils/apiError')

const authenticate = async (req, _res, next) => {
  try {
    const header = req.headers.authorization
    if (!header?.startsWith('Bearer ')) {
      throw new ApiError(401, 'Authentication token is required')
    }

    const token = header.slice(7)
    const payload = jwt.verify(token, env.jwt.accessSecret)
    if (payload.type !== 'access') {
      throw new ApiError(401, 'Invalid token type')
    }

    const user = await User.findByPk(payload.sub)
    if (!user || user.status !== 'Active') {
      throw new ApiError(401, 'User account is inactive or missing')
    }

    req.user = user
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      next(new ApiError(401, 'Invalid or expired token'))
      return
    }
    next(error)
  }
}

module.exports = authenticate

