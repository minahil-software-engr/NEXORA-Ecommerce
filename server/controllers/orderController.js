import Order from '../models/Order.js'
import Product from '../models/Product.js'
import Coupon from '../models/Coupon.js'
import asyncHandler from 'express-async-handler'
import mongoose from 'mongoose'

const PAYMENT_METHODS = {
  cod: 'cash_on_delivery',
  cash_on_delivery: 'cash_on_delivery',
  stripe: 'stripe',
  card: 'stripe',
  jazzcash: 'jazz_cash',
  jazz_cash: 'jazz_cash',
  easypaisa: 'easypaisa',
}

export const createOrder = asyncHandler(async (req, res, next) => {
  try {
    const {
      items,
      shippingAddress,
      paymentMethod,
      paymentId,
      couponCode,
      subTotal,
      shippingCharges,
      total,
    } = req.body

    // Validate required fields
    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No items in order',
      })
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.address || !shippingAddress.city) {
      return res.status(400).json({
        success: false,
        message: 'Complete shipping address is required',
      })
    }

    // Resolve each item to a real product in the database.
    // The storefront uses its own product catalog, so match by id first, then by name.
    const resolvedItems = []
    for (const item of items) {
      let product = null
      if (mongoose.isValidObjectId(item.product)) {
        product = await Product.findById(item.product)
      }
      if (!product && item.name) {
        product = await Product.findOne({ name: item.name })
      }
      if (!product) {
        return res.status(400).json({
          success: false,
          message: `Product "${item.name || item.product}" is not available in the store. Please remove it from your bag.`,
        })
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}`,
        })
      }
      resolvedItems.push({
        product,
        productId: String(product._id),
        name: item.name || product.name,
        price: item.price ?? product.price,
        quantity: item.quantity,
        color: item.color,
        size: item.size,
      })
    }

    const baseTotal = Number(subTotal) || resolvedItems.reduce((sum, i) => sum + (Number(i.price) || 0) * i.quantity, 0)
    const shipping = Number(shippingCharges) || 0

    // Validate and apply coupon
    let couponDiscount = 0
    let appliedCoupon = null
    if (couponCode) {
      const coupon = await Coupon.findOne({
        code: String(couponCode).toUpperCase().trim(),
        isActive: true,
        expiryDate: { $gt: Date.now() },
      })

      if (!coupon) {
        return res.status(400).json({ success: false, message: 'Coupon is invalid or expired' })
      }
      if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
        return res.status(400).json({ success: false, message: 'Coupon usage limit reached' })
      }
      if (coupon.minPurchase && baseTotal < coupon.minPurchase) {
        return res.status(400).json({
          success: false,
          message: `Minimum purchase of ${coupon.minPurchase} required for this coupon`,
        })
      }

      couponDiscount = coupon.type === 'percentage' ? Math.round((baseTotal * coupon.value) / 100) : coupon.value
      if (coupon.maxDiscount) couponDiscount = Math.min(couponDiscount, coupon.maxDiscount)
      couponDiscount = Math.min(couponDiscount, baseTotal)
      appliedCoupon = coupon

      await Coupon.findByIdAndUpdate(coupon._id, {
        $inc: { usedCount: 1 },
        ...(req.user?._id ? { $push: { usedBy: req.user._id } } : {}),
      })
    }

    const finalTotal = Math.max(0, baseTotal + shipping - couponDiscount)

    // Create order
    const order = await Order.create({
      user: req.user?._id || null,
      items: resolvedItems.map((item) => ({
        product: item.product._id,
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        color: item.color,
        size: item.size,
      })),
      shippingAddress: {
        fullName: shippingAddress.fullName,
        phone: shippingAddress.phone,
        address: shippingAddress.address,
        city: shippingAddress.city,
        postalCode: shippingAddress.postalCode || '00000',
        country: shippingAddress.country || 'Pakistan',
      },
      paymentMethod: PAYMENT_METHODS[paymentMethod] || 'cash_on_delivery',
      paymentId,
      couponCode: appliedCoupon?.code,
      couponDiscount,
      discount: couponDiscount,
      subTotal: baseTotal,
      shippingCharges: shipping,
      total: finalTotal,
      orderStatus: 'pending',
    })

    // Update product stock
    for (const item of resolvedItems) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity, numSold: item.quantity },
      })
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order,
    })
  } catch (error) {
    next(error)
  }
})

export const getOrderById = asyncHandler(async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .lean()

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      })
    }

    res.status(200).json({
      success: true,
      order,
    })
  } catch (error) {
    next(error)
  }
})

export const getUserOrders = asyncHandler(async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .lean()

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    })
  } catch (error) {
    next(error)
  }
})

export const cancelOrder = asyncHandler(async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      })
    }

    // Check if order can be cancelled (not delivered, not already cancelled)
    if (
      order.orderStatus === 'delivered' ||
      order.orderStatus === 'cancelled'
    ) {
      return res.status(400).json({
        success: false,
        message: 'This order cannot be cancelled',
      })
    }

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity, numSold: -item.quantity },
      })
    }

    order.orderStatus = 'cancelled'
    await order.save()

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      order,
    })
  } catch (error) {
    next(error)
  }
})

export const updateOrderStatus = asyncHandler(async (req, res, next) => {
  try {
    const { orderStatus } = req.body
    const validStatuses = [
      'pending',
      'confirmed',
      'processing',
      'shipped',
      'out_for_delivery',
      'delivered',
      'cancelled',
    ]

    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status',
      })
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true }
    )

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order,
    })
  } catch (error) {
    next(error)
  }
})

export const getAdminOrders = asyncHandler(async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      orderStatus,
      paymentStatus,
      search,
    } = req.query

    const filter = {}

    if (orderStatus) {
      filter.orderStatus = orderStatus
    }

    if (paymentStatus) {
      filter.paymentStatus = paymentStatus
    }

    if (search) {
      filter.$or = [
        { 'items.name': { $regex: search, $options: 'i' } },
        { 'shippingAddress.fullName': { $regex: search, $options: 'i' } },
      ]
    }

    const skip = (Number(page) - 1) * Number(limit)

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('user', 'name email')
      .lean()

    const total = await Order.countDocuments(filter)

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      orders,
    })
  } catch (error) {
    next(error)
  }
})