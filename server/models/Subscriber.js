import mongoose from 'mongoose'

const subscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    source: { type: String, enum: ['website', 'checkout', 'product_page'], default: 'website' },
    isActive: { type: Boolean, default: true },
    subscribedAt: { type: Date, default: Date.now },
    preferences: {
      receivePromotions: { type: Boolean, default: true },
      receiveNewArrivals: { type: Boolean, default: true },
      receiveWeeklyDeals: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
)

subscriberSchema.index({ email: 1 }, { unique: true })

subscriberSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret._id
    delete ret.__v
    return ret
  },
})

export default mongoose.model('Subscriber', subscriberSchema)