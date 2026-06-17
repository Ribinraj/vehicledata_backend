const cookieParser = require('cookie-parser')
const cors = require('cors')
const express = require('express')
const helmet = require('helmet')
const morgan = require('morgan')
const swaggerUi = require('swagger-ui-express')
const env = require('./config/env')
const swaggerSpec = require('./docs/swagger')
const errorHandler = require('./middleware/errorHandler')
const notFound = require('./middleware/notFound')
const routes = require('./routes')

const app = express()
const allowedDevOrigin = /^http:\/\/(127\.0\.0\.1|localhost):51\d{2}$/
const allowedApiOrigins = new Set([
  `http://127.0.0.1:${env.port}`,
  `http://localhost:${env.port}`,
])

app.use(helmet())
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === env.frontendUrl || allowedDevOrigin.test(origin) || allowedApiOrigins.has(origin)) {
        callback(null, true)
        return
      }
      callback(new Error('Not allowed by CORS'))
    },
    credentials: true,
  }),
)
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'))

app.get('/api-docs.json', (_req, res) => {
  res.json(swaggerSpec)
})
app.use(
  '/api-docs',
  (_req, res, next) => {
    res.removeHeader('Content-Security-Policy')
    next()
  },
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'Vehicle Data API Docs',
  }),
)

app.use('/api', routes)

app.use(notFound)
app.use(errorHandler)

module.exports = app
