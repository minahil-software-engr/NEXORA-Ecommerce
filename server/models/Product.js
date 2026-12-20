import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    brand: { type: String, trim: true, default: 'NEXORA' },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, min: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0, min: 0 },
    badge: { type: String, enum: ['New', 'Bestseller', 'Sale', 'Deal', null], default: null },
    label: { type: String, trim: true },
    sku: { type: String, unique: true, trim: true, lowercase: true },
    stock: { type: Number, default: 0, min: 0 },
    lowStockAlert: { type: Number, default: 5 },
    images: [{ type: String, required: true }],
    hoverImage: { type: String, default: '' },
    alt: { type: String, default: '' },
    description: { type: String, trim: true },
    specifications: { type: Map, of: String },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    numViews: { type: Number, default: 0 },
    numSold: { type: Number, default: 0 },
  },
  { timestamps: true }
)

productSchema.index({ id: 1 }, { unique: true })
productSchema.index({ slug: 1 }, { unique: true })
productSchema.index({ category: 1, isActive: 1 })
productSchema.index({ price: 1 })
productSchema.index({ rating: -1 })
productSchema.index({ isFeatured: 1, isActive: 1 })
productSchema.index({ isTrending: 1, isActive: 1 })

productSchema.virtual('discountPrice').get(function () {
  if (this.oldPrice && this.price < this.oldPrice) {
    return this.price
  }
  return null
})

productSchema.virtual('discountPercentage').get(function () {
  if (this.oldPrice && this.price < this.oldPrice) {
    const percent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100)
    return percent
  }
  return 0
})

productSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret._id
    delete ret.__v
    return ret
  },
})

export default mongoose.model('Product', productSchema)