import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const protect = async (req, res, next) => {
  let token

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1]

      const decoded = jwt.verify(token, process.env.JWT_SECRET)

      req.user = await User.findById(decoded.userId).select('-password')

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User not found with this token',
        })
      }

      next()
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Token expired, please login again',
        })
      }
      return res.status(401).json({
        success: false,
        message: 'Invalid token',
      })
    }
  } else {
    return res.status(401).json({
      success: false,
      message: 'No token provided',
    })
  }
}

export const admin = async (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next()
  } else {
    return res.status(403).json({
      success: false,
      message: 'Not authorized as an admin',
    })
  }
}

export const optionalAuth = async (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      const token = req.headers.authorization.split(' ')[1]
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = await User.findById(decoded.userId).select('-password')
    } catch (error) {
      // Continue without setting req.user
    }
  }
  next()
}

export const passwordReset = async (req, res, next) => {
  const { token } = req.params

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if (!decoded) {
      return res.status(400).json({
        success: false,
        message: 'Invalid token',
      })
    }

    next()
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Token expired or invalid',
    })
  }
}