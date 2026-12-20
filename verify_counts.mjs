import mongoose from 'mongoose';

async function verifyCounts() {
  try {
    await mongoose.connect('mongodb+srv://engrminahilrani_db_user:2VrIVUyq9sdnj2q6@nexoracluster.wa8ku2w.mongodb.net/nexora?retryWrites=true&w=majority');
    console.log('✅ Connected to MongoDB Atlas');
    
    // Get all collections
    const collections = await mongoose.connection.db.collections();
    
    console.log('\n📊 Current Collections Status:\n');
    
    for (const col of collections) {
      const count = await col.countDocuments();
      const name = col.collectionName;
      console.log(`{name: ${name}, documents: ${count}}`);
    }
    
    // Also check specific models
    console.log('\n📋 By Model Name:');
    const modelNames = ['users', 'products', 'categories', 'coupons', 'subscribers', 'orders'];
    for (const modelName of modelNames) {
      try {
        // Try to get the model
        let Model;
        switch(modelName) {
          case 'users': Model = mongoose.model('User'); break;
          case 'products': Model = mongoose.model('Product'); break;
          case 'categories': Model = mongoose.model('Category'); break;
          case 'coupons': Model = mongoose.model('Coupon'); break;
          case 'subscribers': Model = mongoose.model('Subscriber'); break;
          case 'orders': Model = mongoose.model('Order'); break;
          default: Model = null;
        }
        if (Model) {
          const count = await Model.countDocuments();
          console.log(`${modelName}: ${count} documents`);
        } else {
          console.log(`${modelName}: model not registered yet`);
        }
      } catch (e) {
        console.log(`${modelName}: error - ${e.message.substring(0, 30)}`);
      }
    }
    
    await mongoose.disconnect();
    console.log('\n✅ Verification complete');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

verifyCounts();