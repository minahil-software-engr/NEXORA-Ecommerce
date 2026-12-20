mongoose = require('mongoose');
mongoose.connect('mongodb+srv://engrminahilrani_db_user:2VrIVUyq9sdnj2q6@nexoracluster.wa8ku2w.mongodb.net/nexora?retryWrites=true&w=majority')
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