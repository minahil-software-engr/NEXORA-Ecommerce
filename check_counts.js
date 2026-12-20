require('dotenv/config')
const mongoose = require('mongoose')

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected');
    const collections = ['users', 'products', 'categories', 'coupons', 'subscribers', 'orders'];
    collections.forEach(async (col) => {
      setTimeout(() => {
        const count = mongoose.models[col] ? mongoose.models[col].countDocuments() : 0;
        console.log(col + ':', count);
      }, 500);
    });
  })