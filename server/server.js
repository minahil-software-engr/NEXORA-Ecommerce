import 'dotenv/config'
import cors from 'cors'
import helmet from 'helmet'
import express from 'express'
import connectDB from './config/db.js'
import healthRoutes from './routes/healthRoutes.js'
import indexRoutes from './routes/index.js'

const app = express()

app.locals.mongoReady = false

app.use(helmet())
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Test route - must be before indexRoutes to work
app.get('/test', (req, res) => {
  res.json({ success: true, message: 'Test route working' })
})

app.use('/api', indexRoutes)

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

app.use((err, req, res, next) => {
  void req
  void next
  console.error(err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Server error',
  })
})

const start = async () => {
  const port = Number(process.env.PORT) || 5000
  app.listen(port, () => {
    console.log(`NEXORA API listening on http://localhost:${port}`)
  })

  try {
    await connectDB()
    app.locals.mongoReady = true
  } catch (error) {
    app.locals.mongoReady = false
    console.error('MongoDB connection failed:', error.message)
  }
}

start()