const bcrypt = require('bcryptjs')
const env = require('../config/env')
const { getDefaultPermissions, ROLES } = require('../constants/roles')
const { sequelize, User } = require('../models')

const run = async () => {
  await sequelize.authenticate()
  const existing = await User.scope('withPassword').findOne({
    where: { username: env.masterAdmin.username },
  })

  if (existing) {
    await existing.update({
      name: env.masterAdmin.name,
      email: env.masterAdmin.email,
      role: ROLES.MASTER_ADMIN,
      status: 'Active',
      permissions: getDefaultPermissions(ROLES.MASTER_ADMIN),
    })
    console.log('Master Admin already exists; account details and permissions refreshed')
    await sequelize.close()
    return
  }

  const passwordHash = await bcrypt.hash(env.masterAdmin.password, 12)
  await User.create({
    name: env.masterAdmin.name,
    email: env.masterAdmin.email,
    username: env.masterAdmin.username,
    passwordHash,
    role: ROLES.MASTER_ADMIN,
    status: 'Active',
    permissions: getDefaultPermissions(ROLES.MASTER_ADMIN),
  })

  console.log(`Master Admin created: ${env.masterAdmin.username}`)
  await sequelize.close()
}

run().catch(async (error) => {
  console.error(error)
  await sequelize.close()
  process.exit(1)
})
