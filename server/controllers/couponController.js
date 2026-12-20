import Coupon from '../models/Coupon.js'
import asyncHandler from 'express-async-handler'

export const validateCoupon = asyncHandler(async (req, res, next) => {
  const { code } = req.params

  if (!code) {
    return res.status(400).json({
      success: false,
      message: 'Coupon code is required',
    })
  }

  const coupon = await Coupon.findOne({
    code: code.toUpperCase(),
    isActive: true,
    expiryDate: { $gt: Date.now() },
  })

  if (!coupon) {
    return res.status(400).json({
      success: false,
      message: 'Invalid or expired coupon',
    })
  }

  // Check usage limit
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    return res.status(400).json({
      success: false,
      message: 'Coupon usage limit reached',
    })
  }

  res.status(200).json({
    success: true,
    coupon: {
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      minPurchase: coupon.minPurchase,
      maxDiscount: coupon.maxDiscount,
    },
  })
})

export const getCouponStats = asyncHandler(async (req, res, next) => {
  const stats = await Coupon.aggregate([
    {
      $group: {
        _id: '$type',
        count: { $sum: 1 },
        totalDiscount: { $sum: '$value' },
        activeCount: {
          $sum: { $cond: ['$isActive', 1, 0] },
        },
      },
    },
  ])

  res.status(200).json({
    success: true,
    stats,
  })
})

export const createCoupon = asyncHandler(async (req, res) => {
  const { code, title, type, value, minPurchase, maxDiscount, expiryDate, usageLimit } = req.body

  if (!code || !title || !type || value === undefined || !expiryDate) {
    return res.status(400).json({
      success: false,
      message: 'code, title, type, value and expiryDate are required',
    })
  }

  const existing = await Coupon.findOne({ code: code.toUpperCase().trim() })
  if (existing) {
    return res.status(400).json({ success: false, message: 'Coupon code already exists' })
  }

  const coupon = await Coupon.create({
    code,
    title,
    type,
    value,
    minPurchase,
    maxDiscount,
    expiryDate,
    usageLimit,
  })

  res.status(201).json({ success: true, message: 'Coupon created', coupon })
})

export const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 }).lean()
  res.status(200).json({ success: true, count: coupons.length, coupons })
})