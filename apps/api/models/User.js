const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  label: { type: String, default: 'บ้าน' },
  address_line: { type: String, required: true },
  street: { type: String, default: '' },
  district: { type: String, default: '' },
  province: { type: String, required: true },
  postal_code: { type: String, required: true },
  is_default: { type: Boolean, default: false }
});

const userSchema = new mongoose.Schema({
  user_id: { type: String, required: true, unique: true },
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, default: '' },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  addresses: [addressSchema]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
