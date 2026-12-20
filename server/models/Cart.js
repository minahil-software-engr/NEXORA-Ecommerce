import mongoose from 'mongoose'

const cartSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        productId: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1, default: 1 },
        color: { type: String },
        size: { type: String },
        image: { type: String, required: true },
      },
    ],
  },
  { timestamps: true }
)

cartSchema.index({ user: 1 })

cartSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret._id
    delete ret.__v
    return ret
  },
})

export default mongoose.model('Cart', cartSchema)