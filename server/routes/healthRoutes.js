import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'NEXORA API is running',
    database: req.app.locals.mongoReady ? 'connected' : 'disconnected',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  })
})

export default router
