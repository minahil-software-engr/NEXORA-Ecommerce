import express from 'express'
import {
  getProducts,
  getProductById,
  getNewArrivals,
  getFeaturedProducts,
  getProductsByCategory,
  getCategories,
  createProductReview,
} from '../controllers/productController.js'
import { protect, admin } from '../middleware/auth.js'

const router = express.Router()

// Public routes
router.route('/').get(getProducts)
router.route('/categories').get(getCategories)
router.route('/new-arrivals').get(getNewArrivals)
router.route('/featured').get(getFeaturedProducts)
router.route('/:id').get(getProductById)
router.route('/category/:category').get(getProductsByCategory)

// Review route (protected)
router.route('/:id/reviews').post(protect, createProductReview)

export default router