import express from 'express'
import {
  getCategories,
  getProductsByCategory,
} from '../controllers/productController.js'

const router = express.Router()

router.route('/').get(getCategories)
router.route('/:category').get(getProductsByCategory)

export default router