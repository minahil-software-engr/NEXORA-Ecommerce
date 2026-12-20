
import 'dotenv/config'
import mongoose from 'mongoose'

async function verifyCounts() {
  try {
    const mongoURI = process.env.MONGO_URI

    if (!mongoURI) {
      throw new Error('MONGO_URI is missing from .env file')
    }

    await mongoose.connect(mongoURI)

    console.log('Connected to MongoDB Atlas')

    // Get all collections
    const collections = await mongoose.connection.db.collections()

    console.log('\nCurrent Collections Status:\n')

    for (const col of collections) {
      const count = await col.countDocuments()
      const name = col.collectionName

      console.log(`Name: ${name}, Documents: ${count}`)
    }

    // Check specific models
    console.log('\nBy Model Name:')

    const modelNames = [
      'users',
      'products',
      'categories',
      'coupons',
      'subscribers',
      'orders'
    ]

    for (const modelName of modelNames) {
      try {
        let Model

        switch (modelName) {
          case 'users':
            Model = mongoose.model('User')
            break
          case 'products':
            Model = mongoose.model('Product')
            break
          case 'categories':
            Model = mongoose.model('Category')
            break
          case 'coupons':
            Model = mongoose.model('Coupon')
            break
          case 'subscribers':
            Model = mongoose.model('Subscriber')
            break
          case 'orders':
            Model = mongoose.model('Order')
            break
          default:
            Model = null
        }

        if (Model) {
          const count = await Model.countDocuments()
          console.log(`${modelName}: ${count} documents`)
        } else {
          console.log(`${modelName}: model not registered yet`)
        }

      } catch (error) {
        console.log(`${modelName}: ${error.message.substring(0, 30)}`)
      }
    }

    await mongoose.disconnect()

    console.log('\nVerification complete')

  } catch (error) {
    console.error('Error:', error.message)

    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect()
    }

    process.exitCode = 1
  }
}

verifyCounts()
