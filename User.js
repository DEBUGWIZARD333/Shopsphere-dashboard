const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'customer'], default: 'customer' }
}, { timestamps: true });

userSchema.pre('save', async function() {
  try {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 12);
  } catch (err) {
    console.error('Error in User pre-save hook:', err);
    throw err; // rethrow so mongoose surfaces the error
  }
});

userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
