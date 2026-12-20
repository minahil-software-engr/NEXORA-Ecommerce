import express from 'express'
import {
  getAdminDashboardStats,
} from '../controllers/adminController.js'
import { protect, admin } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)
router.use(admin)

// Dashboard
router.route('/dashboard/stats').get(getAdminDashboardStats)

export default router