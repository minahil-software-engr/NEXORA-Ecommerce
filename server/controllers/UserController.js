import User from '../models/User.js'
import Cart from '../models/Cart.js'
import Wishlist from '../models/Wishlist.js'
import jwt from 'jsonwebtoken'
import asyncHandler from 'express-async-handler'

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Please fill in all fields' })
  }

  const existingUser = await User.findOne({ email })

  if (existingUser) {
    return res.status(400).json({ success: false, message: 'User already exists' })
  }

  const user = await User.create({ name, email, password, role: 'user' })

  await Cart.create({ user: user._id })
  await Wishlist.create({ user: user._id })

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide email and password' })
  }

  const user = await User.findOne({ email }).select('+password')

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' })
  }

  const isMatch = await user.comparePassword(password)

  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' })
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

  res.status(200).json({
    success: true,
    message: 'Logged in successfully',
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password')
  res.status(200).json({ success: true, user })
})
