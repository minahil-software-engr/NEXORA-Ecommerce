mongoose = require('mongoose')
mongoose.connect('mongodb+srv://engrminahilrani_db_user:2VrIVUyq9sdnj2q6@nexoracluster.wa8ku2w.mongodb.net/nexora?retryWrites=true&w=majority')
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