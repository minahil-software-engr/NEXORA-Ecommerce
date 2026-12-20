import express from 'express'
import {
  register,
  login,
  getUserProfile,
} from '../controllers/UserController.js'

const router = express.Router()

// Public routes
router.post('/register', register)
router.post('/login', login)

// Protected routes - will add auth middleware later
router.use(async (req, res, next) => {
  try {
    let token
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1]
      const jwt = await import('jsonwebtoken')
      const decoded = jwt.default.verify(token, process.env.JWT_SECRET)
      req.user = await User.findById(decoded.userId).select('-password')
    }
    next()
  } catch (error) {
    // Continue without auth - frontend will handle
    next()
  }
})

router.get('/profile', getUserProfile)

export default router