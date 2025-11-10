import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

import connectWithRetry from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import articleRoutes from './routes/articleRoutes.js'
import userRoutes from './routes/userRoutes.js'
import errorHandler from './middleware/error.js'

dotenv.config()

const app = express()

app.use(helmet())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true
  })
)
app.use(express.json({ limit: '1mb' }))

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'))
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/auth', authRoutes)
app.use('/articles', articleRoutes)
app.use('/users', userRoutes)

app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'Not found' })
})

app.use(errorHandler)

const port = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectWithRetry(process.env.MONGO_URI)
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()

