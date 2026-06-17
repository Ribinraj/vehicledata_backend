const bcrypt = require('bcryptjs')
const { Op } = require('sequelize')
const { User } = require('../models')
const { profileUser } = require('../serializers/userSerializer')
const ApiError = require('../utils/apiError')
const asyncHandler = require('../utils/asyncHandler')

const getProfile = asyncHandler(async (req, res) => {
  res.json({ profile: profileUser(req.user) })
})

const updateProfile = asyncHandler(async (req, res) => {
  const updates = {}

  if (Object.prototype.hasOwnProperty.call(req.body, 'name')) updates.name = req.body.name
  if (Object.prototype.hasOwnProperty.call(req.body, 'email')) updates.email = req.body.email
  if (Object.prototype.hasOwnProperty.call(req.body, 'phone')) updates.phone = req.body.phone || null

  if (updates.email && updates.email !== req.user.email) {
    const existing = await User.findOne({
      where: {
        email: updates.email,
        id: { [Op.ne]: req.user.id },
      },
    })
    if (existing) throw new ApiError(409, 'Email is already in use')
  }

  await req.user.update(updates)

  res.json({
    message: 'Profile updated successfully',
    profile: profileUser(req.user),
  })
})

const changePassword = asyncHandler(async (req, res) => {
  const user = await User.scope('withPassword').findByPk(req.user.id)
  if (!user) throw new ApiError(401, 'User account is inactive or missing')

  const valid = await bcrypt.compare(req.body.currentPassword, user.passwordHash)
  if (!valid) throw new ApiError(400, 'Current password is incorrect')

  const passwordHash = await bcrypt.hash(req.body.newPassword, 12)
  await user.update({ passwordHash })

  res.json({ message: 'Password changed successfully' })
})

module.exports = {
  changePassword,
  getProfile,
  updateProfile,
}
