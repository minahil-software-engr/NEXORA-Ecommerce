require('dotenv/config')
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected');
    const collections = ['users', 'products', 'categories', 'coupons', 'subscribers', 'orders'];
    collections.forEach(c => {
      setTimeout(() => {
        try {
          const count = mongoose.model(c).countDocuments();
          console.log(c + ':', count);
        } catch(e) {
          console.log(c + ': error - ' + e.message.substring(0, 50));
        }
      }, 500);
    });
  })
  .catch(err => console.error('Connection error:', err.message));