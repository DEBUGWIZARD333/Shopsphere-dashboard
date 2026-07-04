require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const plain = 'Admin@123';
    const hash = await bcrypt.hash(plain, 12);
    const res = await User.updateOne({ email: 'admin@shopsphere.com' }, { $set: { password: hash } });
    console.log('Update result:', res);
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.stack || err.message);
    process.exit(1);
  }
})();
