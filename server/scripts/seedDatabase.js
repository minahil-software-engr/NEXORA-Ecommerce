import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from '../config/db.js'
import Product from '../models/Product.js'
import User from '../models/User.js'
import Category from '../models/Category.js'
import Coupon from '../models/Coupon.js'
import Subscriber from '../models/Subscriber.js'
import bcrypt from 'bcryptjs'

const seedDatabase = async () => {
  await connectDB()

  // 1. Seed Users (with hashed passwords, idempotent)
  console.log('🌱 Seeding users...')
  const usersData = [
    {
      name: 'Admin User',
      email: 'admin@nexora.com',
      password: 'admin123',
      role: 'admin',
    },
    {
      name: 'Test Customer',
      email: 'customer@nexora.com',
      password: 'customer123',
      role: 'user',
    },
  ]

  for (const userData of usersData) {
    const existingUser = await User.findOne({ email: userData.email })
    if (existingUser) {
      console.log(`  ⏭️  User already exists: ${userData.email}`)
      continue
    }

    const user = await User.create({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: userData.role,
    })
    console.log(`  ✅ Created user: ${user.email} (${user.role})`)
  }

  // 2. Seed Categories first (to get ObjectIds for product referencing)
  console.log('\n🌱 Seeding categories...')
  const categoriesMap = {}
  const categoriesData = [
    { name: 'Fashion', slug: 'fashion' },
    { name: 'Electronics', slug: 'electronics' },
    { name: 'Beauty', slug: 'beauty' },
    { name: 'Lifestyle', slug: 'lifestyle' },
    { name: 'Accessories', slug: 'accessories' },
  ]

  for (const catData of categoriesData) {
    const existingCat = await Category.findOne({ slug: catData.slug })
    if (existingCat) {
      categoriesMap[catData.name] = existingCat._id
      console.log(`  ⏭️  Category already exists: ${catData.name}`)
      continue
    }
    const category = await Category.create({
      name: catData.name,
      slug: catData.slug,
    })
    categoriesMap[catData.name] = category._id
    console.log(`  ✅ Created category: ${category.name}`)
  }

  // 3. Seed Products (enhanced from existing script)
  console.log('\n🌱 Seeding products...')
  const allProducts = [
    // featuredProducts
    {
      id: 'f1',
      name: 'Classic Leather Handbag',
      category: categoriesMap['Fashion'],
      price: 12500,
      oldPrice: 15000,
      rating: 4.8,
      reviews: 124,
      badge: 'Bestseller',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&h=1125&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&h=1125&q=80',
      alt: 'Tan leather handbag on a neutral background',
    },
    {
      id: 'f2',
      name: 'Premium Wireless Headphones',
      category: categoriesMap['Electronics'],
      price: 18500,
      oldPrice: 22000,
      rating: 4.9,
      reviews: 98,
      badge: 'Sale',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&h=1125&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&h=1125&q=80',
      alt: 'Premium black wireless headphones on a neutral surface',
    },
    {
      id: 'f3',
      name: 'Luxury Skincare Collection',
      category: categoriesMap['Beauty'],
      price: 8500,
      oldPrice: null,
      rating: 4.7,
      reviews: 76,
      badge: 'New',
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&h=1125&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&h=1125&q=80',
      alt: 'Luxury skincare products arranged on a warm neutral surface',
    },
    {
      id: 'f4',
      name: 'Modern Home Decor Accent',
      category: categoriesMap['Lifestyle'],
      price: 6500,
      oldPrice: null,
      rating: 4.6,
      reviews: 52,
      badge: null,
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&h=1125&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&h=1125&q=80',
      alt: 'Modern decor accent in a warm minimalist interior',
    },
    // newArrivals
    {
      id: 'n1',
      name: 'Classic Designer Sunglasses',
      category: categoriesMap['Fashion'],
      price: 7500,
      oldPrice: 9000,
      rating: 4.8,
      reviews: 45,
      badge: 'New',
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&h=1125&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&h=1125&q=80',
      alt: 'Designer sunglasses on a neutral background',
    },
    {
      id: 'n2',
      name: 'Minimalist Wrist Watch',
      category: categoriesMap['Accessories'],
      price: 14500,
      oldPrice: null,
      rating: 4.9,
      reviews: 32,
      badge: 'New',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&h=1125&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&h=1125&q=80',
      alt: 'Minimalist wrist watch with a clean dial',
    },
    {
      id: 'n3',
      name: 'Minimal Leather Sneakers',
      category: categoriesMap['Fashion'],
      price: 11000,
      oldPrice: 13500,
      rating: 4.7,
      reviews: 61,
      badge: 'Sale',
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&h=1125&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&h=1125&q=80',
      alt: 'Minimal leather sneakers in warm lighting',
    },
    {
      id: 'n4',
      name: 'Elegant Perfume Collection',
      category: categoriesMap['Beauty'],
      price: 9500,
      oldPrice: null,
      rating: 4.8,
      reviews: 28,
      badge: 'New',
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&h=1125&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&h=1125&q=80',
      alt: 'Elegant perfume bottle with warm golden tones',
    },
    // dealProduct
    {
      id: 'deal-signature-tote',
      name: 'Signature Leather Tote',
      category: categoriesMap['Accessories'],
      price: 19500,
      oldPrice: 26000,
      rating: 4.8,
      reviews: 64,
      badge: 'Deal',
      image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&h=960&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&h=960&q=80',
      alt: 'Signature leather tote bag in warm studio light',
    },
  ]

  // Delete existing products and reseed (idempotent approach)
  await Product.deleteMany({})
  const productDocuments = allProducts.map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.id.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    category: product.category,
    price: product.price,
    oldPrice: product.oldPrice ?? null,
    rating: product.rating ?? 0,
    reviews: product.reviews ?? 0,
    badge: product.badge ?? null,
    label: product.label,
    sku: `NX-${product.id.toUpperCase()}`,
    image: product.image,
    hoverImage: product.hoverImage ?? '',
    alt: product.alt ?? '',
    isActive: true,
    stock: 50 + Math.floor(Math.random() * 200), // random stock 50-250
    numViews: 0,
    numSold: 0,
  }))
  await Product.insertMany(productDocuments)
  console.log(`  ✅ Seeded ${productDocuments.length} products`)

  // 3b. Categories already seeded above (no action needed)
  console.log('\n🌱 Categories already seeded - skipping')

  // 4. Seed Coupons
  console.log('\n🎫 Seeding coupons...')
  const couponsData = [
    {
      code: 'WELCOME10',
      title: 'Welcome 10%',
      type: 'percentage',
      value: 10,
      minPurchase: 5000,
      maxDiscount: 2000,
      expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
      usageLimit: 100,
    },
    {
      code: 'FIRST15',
      title: 'First Order 15%',
      type: 'percentage',
      value: 15,
      minPurchase: 8000,
      maxDiscount: 3000,
      expiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days
      usageLimit: 50,
    },
    {
      code: 'SAVE20',
      title: 'Save $20',
      type: 'fixed',
      value: 20,
      minPurchase: 10000,
      maxDiscount: 20,
      expiryDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000), // 120 days
      usageLimit: 200,
    },
  ]

  for (const couponData of couponsData) {
    const existingCoupon = await Coupon.findOne({ code: couponData.code })
    if (existingCoupon) {
      console.log(`  ⏭️  Coupon already exists: ${couponData.code}`)
      continue
    }
    const coupon = await Coupon.create(couponData)
    console.log(`  ✅ Created coupon: ${coupon.code}`)
  }

  // 5. Seed Subscribers
  console.log('\n📧 Seeding subscribers...')
  const subscribersData = [
    {
      email: 'newsletter@nexora.com',
      source: 'website',
      isActive: true,
      preferences: {
        receivePromotions: true,
        receiveNewArrivals: true,
        receiveWeeklyDeals: false,
      },
    },
    {
      email: 'sample@email.com',
      source: 'checkout',
      isActive: true,
      preferences: {
        receivePromotions: true,
        receiveNewArrivals: false,
        receiveWeeklyDeals: true,
      },
    },
  ]

  for (const subData of subscribersData) {
    const existingSub = await Subscriber.findOne({ email: subData.email })
    if (existingSub) {
      console.log(`  ⏭️  Subscriber already exists: ${subData.email}`)
      continue
    }
    const subscriber = await Subscriber.create(subData)
    console.log(`  ✅ Created subscriber: ${subscriber.email}`)
  }

  console.log('\n🎉 Database seeding complete!')
  console.log('\n📊 Summary:')
  const userCount = await User.countDocuments({})
  const productCount = await Product.countDocuments({})
  const categoryCount = await Category.countDocuments({})
  const couponCount = await Coupon.countDocuments({})
  const subscriberCount = await Subscriber.countDocuments({})
  console.log(`  👥 Users: ${userCount}`)
  console.log(`  🛍️  Products: ${productCount}`)
  console.log(`  📁 Categories: ${categoryCount}`)
  console.log(`  🎫 Coupons: ${couponCount}`)
  console.log(`  📧 Subscribers: ${subscriberCount}`)

  await mongoose.disconnect()
}

seedDatabase()
  .catch((error) => {
    console.error('❌ Seed failed:', error.message)
    process.exitCode = 1
  })
  .finally(async () => {
    await mongoose.disconnect()
  })