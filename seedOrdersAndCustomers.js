require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Order = require('./models/Order');
const bcrypt = require('bcryptjs');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📦 Connected to MongoDB');

    // Clear existing orders and non-admin users
    await Order.deleteMany({});
    await User.deleteMany({ role: 'customer' });
    console.log('🗑️  Cleared existing data');

    // Create sample customers (hash passwords first to avoid pre-save hook issues)
    const customerData = [
      { name: 'Alice Johnson', email: 'alice@example.com', password: await bcrypt.hash('Alice123!', 12), role: 'customer' },
      { name: 'Bob Smith', email: 'bob@example.com', password: await bcrypt.hash('Bob123!', 12), role: 'customer' },
      { name: 'Carol Davis', email: 'carol@example.com', password: await bcrypt.hash('Carol123!', 12), role: 'customer' }
    ];
    
    const customers = await User.collection.insertMany(customerData);
    const customerDocs = await User.find({ email: { $in: ['alice@example.com', 'bob@example.com', 'carol@example.com'] } });
    console.log(`✅ Created ${customerDocs.length} customers`);
    console.log('Customer IDs:', customerDocs.map(c => ({ name: c.name, id: c._id })));

    // Create sample orders spanning Dec 2025 & Jan 2026
    const orders = await Order.create([
      { amount: 250, status: 'completed', userId: customerDocs[0]._id, product: 'Laptop', createdAt: new Date('2025-12-10T10:00:00Z') },
      { amount: 120, status: 'completed', userId: customerDocs[1]._id, product: 'Mouse', createdAt: new Date('2025-12-12T11:00:00Z') },
      { amount: 500, status: 'completed', userId: customerDocs[0]._id, product: 'Monitor', createdAt: new Date('2026-01-02T09:00:00Z') },
      { amount: 75, status: 'pending', userId: customerDocs[2]._id, product: 'Keyboard', createdAt: new Date('2026-01-03T14:00:00Z') },
      { amount: 320, status: 'completed', userId: customerDocs[1]._id, product: 'Headphones', createdAt: new Date('2026-01-04T16:00:00Z') },
      { amount: 410, status: 'completed', userId: customerDocs[0]._id, product: 'Desk Lamp', createdAt: new Date('2026-01-05T18:00:00Z') },
      { amount: 150, status: 'completed', userId: customerDocs[2]._id, product: 'USB Cable', createdAt: new Date('2026-01-05T19:00:00Z') }
    ]);
    console.log(`✅ Created ${orders.length} orders`);

    // Verify analytics
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    console.log('\n📊 Total Revenue (completed only):', totalRevenue[0]?.total || 0);

    const monthlyData = await Order.aggregate([
      { $match: { status: 'completed' } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          total: { $sum: '$amount' }
        }
      }
    ]);
    console.log('📅 Monthly Data:', monthlyData);

    const topCustomers = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: '$userId', total: { $sum: '$amount' } } },
      { $sort: { total: -1 } },
      { $limit: 5 }
    ]);
    console.log('🏆 Top Customers:', topCustomers);

    console.log('\n✅ Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err.message);
    process.exit(1);
  }
};

seedData();
