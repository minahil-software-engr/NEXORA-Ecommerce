import Product from '../models/Product.js'
import Category from '../models/Category.js'
import asyncHandler from 'express-async-handler'
import mongoose from 'mongoose'

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const getProducts = asyncHandler(async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      category,
      brand,
      minPrice,
      maxPrice,
      minRating,
      sortBy = 'latest',
      search,
    } = req.query

    const filter = { isActive: true }

    // Category filter
    if (category) {
      const isValidObjectId = mongoose.Types.ObjectId.isValid(category)
      if (isValidObjectId) {
        filter.category = new mongoose.Types.ObjectId(category)
      } else {
        filter.category = category
      }
    }

    // Brand filter
    if (brand) {
      filter.brand = brand
    }

    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = Number(minPrice)
      if (maxPrice) filter.price.$lte = Number(maxPrice)
    }

    // Rating filter
    if (minRating) {
      filter.rating = { $gte: Number(minRating) }
    }

    // Search filter
    if (search) {
      const term = escapeRegex(search.trim())
      filter.$or = [
        { name: { $regex: term, $options: 'i' } },
        { category: { $regex: term, $options: 'i' } },
        { brand: { $regex: term, $options: 'i' } },
      ]
    }

    // Sort logic
    let sort = {}
    switch (sortBy) {
      case 'price_asc':
        sort.price = 1
        break
      case 'price_desc':
        sort.price = -1
        break
      case 'rating':
        sort.rating = -1
        break
      case 'newest':
      default:
        sort.createdAt = -1
    }

    const skip = (Number(page) - 1) * Number(limit)

    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .populate('category', 'name slug')

    const total = await Product.countDocuments(filter)

    res.json({
      success: true,
      count: products.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      products,
    })
  } catch (error) {
    next(error)
  }
})

export const getProductById = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name slug')
      .lean()

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    // Increment view count
    await Product.findByIdAndUpdate(req.params.id, { $inc: { numViews: 1 } }, { new: true })

    // Get related products (same category, different product)
    const relatedProducts = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
      isActive: true,
    })
      .limit(4)
      .sort({ isFeatured: -1, numSold: -1 })

    res.json({
      success: true,
      product,
      relatedProducts,
    })
  } catch (error) {
    next(error)
  }
})

export const getNewArrivals = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(8)

    res.json({
      success: true,
      count: products.length,
      products,
    })
  } catch (error) {
    next(error)
  }
})

export const getFeaturedProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({ isActive: true, isFeatured: true })
      .sort({ createdAt: -1 })
      .limit(8)

    res.json({
      success: true,
      count: products.length,
      products,
    })
  } catch (error) {
    next(error)
  }
})

export const getProductsByCategory = asyncHandler(async (req, res) => {
  try {
    const { category } = req.params

    const isValidObjectId = mongoose.Types.ObjectId.isValid(category)
    const filter = isValidObjectId
      ? { category: new mongoose.Types.ObjectId(category), isActive: true }
      : { category: category, isActive: true }

    const products = await Product.find(filter)
      .sort({ isFeatured: -1, numSold: -1 })
      .lean()

    const categoryName = isValidObjectId
      ? await Category.findById(category).select('name')
      : await Category.findOne({ name: category }).select('name')

    res.json({
      success: true,
      category: categoryName ? categoryName.name : category,
      products,
    })
  } catch (error) {
    next(error)
  }
})

export const getCategories = asyncHandler(async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true })
      .sort({ sortOrder: 1, name: 1 })

    res.json({
      success: true,
      categories,
    })
  } catch (error) {
    next(error)
  }
})

export const createProductReview = asyncHandler(async (req, res) => {
  try {
    const { productId, rating, title, comment } = req.body

    if (!productId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide productId, rating, and comment',
      })
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5',
      })
    }

    res.json({
      success: true,
      message: 'Review submitted successfully',
    })
  } catch (error) {
    next(error)
  }
})