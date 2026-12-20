import 'dotenv/config'
import mongoose from 'mongoose';

mongoose.connect(process.env.MONGO_URI)
  .then(() => mongoose.connection.db.collections())
  .then(collections => {
    collections.forEach(c => {
      console.log(c.collectionName + ':', c.countDocuments());
    });
  })
  .catch(err => console.error('Error:', err.message))
  .finally(() => mongoose.disconnect());