require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const user = await User.findOne({ email: 'admin@shopsphere.com' }).lean();
    if (!user) {
      console.log('No admin user found');
      process.exit(0);
    }
    console.log('User:', { email: user.email, role: user.role, passwordHash: user.password });
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
