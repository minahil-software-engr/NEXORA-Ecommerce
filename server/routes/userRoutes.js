import express from 'express'
import asyncHandler from 'express-async-handler'
import { register, login } from '../controllers/UserController.js'

const router = express.Router()

// Public routes
router.post('/register', register)
router.post('/login', login)

// Protected routes (simple auth check)
router.use(async (req, res, next) => {
  try {
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      const jwt = await import('jsonwebtoken')
      const decoded = jwt.default.verify(
        req.headers.authorization.split(' ')[1],
        process.env.JWT_SECRET
      )
      const User = (await import('../models/User.js')).default
      req.user = await User.findById(decoded.userId).select('-password')
    }
    next()
  } catch (error) {
    next()
  }
})

router.get('/profile', asyncHandler(async (req, res) => {
  const User = (await import('../models/User.js')).default
  const user = await User.findById(req.user._id).select('-password')
  res.json({ success: true, user })
}))

export default router