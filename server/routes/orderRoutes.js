import express from 'express'
import {
  createOrder,
  getOrderById,
  getUserOrders,
  cancelOrder,
  updateOrderStatus,
  getAdminOrders,
} from '../controllers/orderController.js'
import { protect, admin, optionalAuth } from '../middleware/auth.js'

const router = express.Router()

// Public/Customer routes
router.post('/', optionalAuth, createOrder)
router.get('/', protect, getUserOrders)

// Admin routes (must be before '/:id')
router.get('/admin/all', protect, admin, getAdminOrders)

router.get('/:id', protect, getOrderById)
router.put('/:id/cancel', protect, cancelOrder)
router.put('/:id/status', protect, admin, updateOrderStatus)

export default router
