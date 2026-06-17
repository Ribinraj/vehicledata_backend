const app = require('./app')
const env = require('./config/env')
const { sequelize } = require('./models')

const start = async () => {
  try {
    await sequelize.authenticate()
    app.listen(env.port, () => {
      console.log(`Backend API running on port ${env.port}`)
    })
  } catch (error) {
    console.error('Unable to start backend API')
    console.error(error)
    process.exit(1)
  }
}

start()

