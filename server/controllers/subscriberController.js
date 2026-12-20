import Subscriber from '../models/Subscriber.js'
import asyncHandler from 'express-async-handler'

export const subscribe = asyncHandler(async (req, res) => {
  const { email } = req.body
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address' })
  }

  const existing = await Subscriber.findOne({ email: email.toLowerCase().trim() })

  if (existing) {
    if (!existing.isActive) {
      existing.isActive = true
      await existing.save()
    }
    return res.status(200).json({ success: true, message: 'You are already subscribed' })
  }

  const subscriber = await Subscriber.create({ email })

  res.status(201).json({
    success: true,
    message: 'Subscribed successfully',
    subscriber: { email: subscriber.email, subscribedAt: subscriber.subscribedAt },
  })
})

export const getSubscribers = asyncHandler(async (req, res) => {
  const subscribers = await Subscriber.find().sort({ createdAt: -1 }).lean()
  res.status(200).json({ success: true, count: subscribers.length, subscribers })
})
