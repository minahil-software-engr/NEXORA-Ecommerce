import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from '../config/db.js'
import Product from '../models/Product.js'
import { allProducts } from '../../src/data/products.js'

const seedProducts = async () => {
  await connectDB()

  const documents = allProducts.map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    oldPrice: product.oldPrice ?? null,
    rating: product.rating ?? 0,
    reviews: product.reviews ?? 0,
    badge: product.badge ?? null,
    image: product.image,
    hoverImage: product.hoverImage ?? '',
    alt: product.alt ?? '',
  }))

  await Product.deleteMany({})
  await Product.insertMany(documents)
  console.log(`Seeded ${documents.length} products`)
}

seedProducts()
  .catch((error) => {
    console.error('Seed failed:', error.message)
    process.exitCode = 1
  })
  .finally(async () => {
    await mongoose.disconnect()
  })
