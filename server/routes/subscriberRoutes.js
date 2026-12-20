import express from 'express'
import { subscribe, getSubscribers } from '../controllers/subscriberController.js'
import { protect, admin } from '../middleware/auth.js'

const router = express.Router()

router.post('/', subscribe)
router.get('/', protect, admin, getSubscribers)

export default router
