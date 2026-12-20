import asyncHandler from 'express-async-handler'
import User from '../models/User.js'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import Category from '../models/Category.js'
import Coupon from '../models/Coupon.js'
import Subscriber from '../models/Subscriber.js'

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/dashboard/stats
// @access  Private/Admin
export const getAdminDashboardStats = asyncHandler(async (req, res, next) => {
  try {
    // Total metrics
    const totalRevenue = await Order.aggregate([
      {
        $match: { paymentStatus: 'paid', orderStatus: { $ne: 'cancelled' } },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$total' },
          totalOrders: { $sum: 1 },
        },
      },
    ])

    const totalOrders = await Order.countDocuments()
    const totalCustomers = await User.countDocuments({ role: 'user' })
    const totalProducts = await Product.countDocuments({ isActive: true })
    const totalSubscribers = await Subscriber.countDocuments({ isActive: true })

    // Order status metrics
    const orderStatusStats = await Order.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 },
          revenue: {
            $sum: {
              $cond: [{ $eq: ['$paymentStatus', 'paid'] }, '$total', 0],
            },
          },
        },
      },
      { $sort: { count: -1 } },
    ])

    // Delivery status metrics
    const deliveryStats = await Order.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: 1 } },
    ])

    // Low stock products
    const lowStockProducts = await Product.find({
      isActive: true,
      stock: { $lte: 5 },
    })
      .sort({ stock: 1 })
      .limit(10)

    // Best-selling products
    const bestSellingProducts = await Product.find({
      isActive: true,
    })
      .sort({ numSold: -1 })
      .limit(10)

    // Recent orders
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name email')
      .lean()

    // Revenue this month
    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    const monthlyRevenue = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startOfMonth },
          paymentStatus: 'paid',
        },
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          total: { $sum: '$total' },
        },
      },
      { $sort: { _id: 1 } },
    ])

    // Category sales
    const categorySales = await Order.aggregate([
      {
        $unwind: '$items',
      },
      {
        $lookup: {
          from: 'products',
          localField: 'items.product',
          foreignField: '_id',
          as: 'productDetails',
        },
      },
      {
        $unwind: '$productDetails',
      },
      {
        $group: {
          _id: '$productDetails.category',
          totalSales: { $sum: '$items.price * $items.quantity' },
          totalOrders: { $addToSet: '$_id' },
        },
      },
      { $sort: { totalSales: -1 } },
    ])

    res.status(200).json({
      success: true,
      stats: {
        totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
        totalOrders,
        totalCustomers,
        totalProducts,
        totalSubscribers,
        orderStatusStats,
        deliveryStats,
        lowStockProducts: lowStockProducts.length,
        bestSellingProducts: bestSellingProducts.length,
        recentOrders,
        monthlyRevenue,
        categorySales,
      },
    })
  } catch (error) {
    next(error)
  }
})