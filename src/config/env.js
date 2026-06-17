const dotenv = require('dotenv')

dotenv.config()

const required = [
  'DB_HOST',
  'DB_NAME',
  'DB_USER',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
]

for (const key of required) {
  if (!process.env[key]) {
    // Keep startup explicit; database scripts can still be configured through .env.
    console.warn(`Missing environment variable: ${key}`)
  }
}

module.exports = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  frontendUrl: process.env.FRONTEND_URL || 'http://127.0.0.1:5173',
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    name: process.env.DB_NAME || 'vehicle_data',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'dev_access_secret_change_me',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'dev_refresh_secret_change_me',
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },
  masterAdmin: {
    username: process.env.MASTER_ADMIN_USERNAME || 'crisant',
    password: process.env.MASTER_ADMIN_PASSWORD || 'M@njula1105',
    name: process.env.MASTER_ADMIN_NAME || 'Crisant Master Admin',
    email: process.env.MASTER_ADMIN_EMAIL || 'crisant@vehicledata.local',
  },
}

