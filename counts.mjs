import mongoose from 'mongoose';

mongoose.connect('mongodb+srv://engrminahilrani_db_user:2VrIVUyq9sdnj2q6@nexoracluster.wa8ku2w.mongodb.net/nexora?retryWrites=true&w=majority')
  .then(() => mongoose.connection.db.collections())
  .then(collections => {
    collections.forEach(c => {
      console.log(c.collectionName + ':', c.countDocuments());
    });
  })
  .catch(err => console.error('Error:', err.message))
  .finally(() => mongoose.disconnect());