import express from 'express'
import userRouter from './userRoutes.js'
import productRouter from './productRoutes.js'
import orderRouter from './orderRoutes.js'
import couponRouter from './couponRoutes.js'
import categoryRouter from './categoryRoutes.js'
import adminRouter from './adminRoutes.js'
import healthRouter from './healthRoutes.js'
import subscriberRouter from './subscriberRoutes.js'

const router = express.Router()

// Health check
router.use('/health', healthRouter)

// User routes
router.use('/users', userRouter)

// Product routes
router.use('/products', productRouter)

// Order routes
router.use('/orders', orderRouter)

// Coupon routes
router.use('/coupons', couponRouter)

// Category routes
router.use('/categories', categoryRouter)

// Admin routes
router.use('/admin', adminRouter)

// Subscriber routes
router.use('/subscribers', subscriberRouter)

export default router