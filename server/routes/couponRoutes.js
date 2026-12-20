import express from 'express'
import {
  validateCoupon,
  getCouponStats,
  createCoupon,
  getCoupons,
} from '../controllers/couponController.js'
import { protect, admin } from '../middleware/auth.js'

const router = express.Router()

// Customer routes
router.route('/:code/validate').get(validateCoupon)

// Admin routes
router.post('/', protect, admin, createCoupon)
router.get('/', protect, admin, getCoupons)
router.get('/admin/stats', protect, admin, getCouponStats)

export default router
