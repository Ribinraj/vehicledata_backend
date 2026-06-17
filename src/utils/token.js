const crypto = require('crypto')
const jwt = require('jsonwebtoken')
const env = require('../config/env')

const signAccessToken = (user) =>
  jwt.sign(
    {
      sub: user.id,
      role: user.role,
      type: 'access',
    },
    env.jwt.accessSecret,
    { expiresIn: env.jwt.accessExpiresIn },
  )

const signRefreshToken = (user) =>
  jwt.sign(
    {
      sub: user.id,
      type: 'refresh',
    },
    env.jwt.refreshSecret,
    { expiresIn: env.jwt.refreshExpiresIn },
  )

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex')

const getRefreshExpiry = () => {
  const daysMatch = String(env.jwt.refreshExpiresIn).match(/^(\d+)d$/)
  const days = daysMatch ? Number(daysMatch[1]) : 7
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000)
}

module.exports = {
  getRefreshExpiry,
  hashToken,
  signAccessToken,
  signRefreshToken,
}

