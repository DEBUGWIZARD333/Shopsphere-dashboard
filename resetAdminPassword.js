require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const user = await User.findOne({ email: 'admin@shopsphere.com' });
    if (!user) {
      console.log('No admin user found');
      process.exit(1);
    }
    user.password = 'Admin@123';
    await user.save();
    console.log('Admin password reset to Admin@123');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
