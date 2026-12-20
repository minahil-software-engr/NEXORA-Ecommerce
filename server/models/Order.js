import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        productId: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, default: 1 },
        color: { type: String },
        size: { type: String },
      },
    ],
    shippingAddress: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
    },
    paymentId: { type: String },
    paymentMethod: { type: String, enum: ['cash_on_delivery', 'stripe', 'jazz_cash', 'easypaisa'], default: 'cash_on_delivery' },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
    subTotal: { type: Number, required: true, default: 0 },
    discount: { type: Number, default: 0 },
    shippingCharges: { type: Number, default: 0 },
    total: { type: Number, required: true, default: 0 },
    orderStatus: {
      type: String,
      enum: [
        'pending',
        'confirmed',
        'processing',
        'shipped',
        'out_for_delivery',
        'delivered',
        'cancelled',
      ],
      default: 'pending',
    },
    deliveredAt: { type: Date },
    couponCode: { type: String },
    couponDiscount: { type: Number, default: 0 },
    notes: { type: String },
    ipAddress: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true }
)

orderSchema.index({ user: 1, createdAt: -1 })
orderSchema.index({ orderStatus: 1 })
orderSchema.index({ paymentStatus: 1 })
orderSchema.index({ paymentId: 1 })

orderSchema.virtual('orderId').get(function () {
  return this.id.slice(-6).toUpperCase()
})

export default mongoose.model('Order', orderSchema)