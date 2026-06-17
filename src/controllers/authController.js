const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const env = require('../config/env')
const { RefreshToken, User } = require('../models')
const { authUser } = require('../serializers/userSerializer')
const ApiError = require('../utils/apiError')
const asyncHandler = require('../utils/asyncHandler')
const { getRefreshExpiry, hashToken, signAccessToken, signRefreshToken } = require('../utils/token')

const sendAuthPayload = async (res, user) => {
  const accessToken = signAccessToken(user)
  const refreshToken = signRefreshToken(user)
  await RefreshToken.create({
    userId: user.id,
    tokenHash: hashToken(refreshToken),
    expiresAt: getRefreshExpiry(),
  })

  res.json({
    message: 'Login successful',
    accessToken,
    refreshToken,
    user: authUser(user),
  })
}

const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body
  const user = await User.scope('withPassword').findOne({ where: { username } })

  if (!user || user.status !== 'Active') {
    throw new ApiError(401, 'Invalid username or password')
  }

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) {
    throw new ApiError(401, 'Invalid username or password')
  }

  await sendAuthPayload(res, user)
})

const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body
  if (!refreshToken) throw new ApiError(400, 'Refresh token is required')

  let payload
  try {
    payload = jwt.verify(refreshToken, env.jwt.refreshSecret)
  } catch (_error) {
    throw new ApiError(401, 'Invalid refresh token')
  }

  if (payload.type !== 'refresh') throw new ApiError(401, 'Invalid refresh token')

  const tokenHash = hashToken(refreshToken)
  const stored = await RefreshToken.findOne({ where: { tokenHash } })
  if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
    throw new ApiError(401, 'Refresh token expired or revoked')
  }

  const user = await User.findByPk(payload.sub)
  if (!user || user.status !== 'Active') {
    throw new ApiError(401, 'User account is inactive or missing')
  }

  res.json({
    message: 'Token refreshed',
    accessToken: signAccessToken(user),
  })
})

const logout = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body
  if (refreshToken) {
    await RefreshToken.update(
      { revokedAt: new Date() },
      { where: { tokenHash: hashToken(refreshToken), revokedAt: null } },
    )
  }
  res.json({ message: 'Logged out successfully' })
})

const me = asyncHandler(async (req, res) => {
  res.json({ user: authUser(req.user) })
})

module.exports = {
  login,
  logout,
  me,
  refresh,
}
