const fs = require('fs')
const path = require('path')
const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const migrationsDir = path.join(__dirname, '..', 'migrations')

const ensureMetaTable = async (queryInterface) => {
  await queryInterface.createTable('sequelize_meta', {
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      primaryKey: true,
    },
  }).catch((error) => {
    if (!String(error.message).includes('already exists')) throw error
  })
}

const run = async () => {
  const queryInterface = sequelize.getQueryInterface()
  await sequelize.authenticate()
  await ensureMetaTable(queryInterface)

  const applied = await sequelize.query('SELECT name FROM sequelize_meta', {
    type: sequelize.QueryTypes.SELECT,
  })
  const appliedNames = new Set(applied.map((row) => row.name))
  const migrationFiles = fs.readdirSync(migrationsDir).filter((file) => file.endsWith('.js')).sort()

  for (const file of migrationFiles) {
    if (appliedNames.has(file)) continue
    const migration = require(path.join(migrationsDir, file))
    await migration.up(queryInterface, sequelize)
    await sequelize.query('INSERT INTO sequelize_meta (name) VALUES (?)', { replacements: [file] })
    console.log(`Applied migration: ${file}`)
  }

  console.log('Database migrations complete')
  await sequelize.close()
}

run().catch(async (error) => {
  console.error(error)
  await sequelize.close()
  process.exit(1)
})

