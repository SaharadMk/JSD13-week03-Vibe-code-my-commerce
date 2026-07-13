const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    product_id: { type: String, required: true },
    name: { type: String, required: true }
  },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  subtotal: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  orders_id: { type: String, required: true, unique: true },
  customer: {
    user_id: { type: String, required: true },
    fullname: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true }
  },
  shipping_address: {
    label: { type: String, default: 'บ้าน' },
    address_line: { type: String, required: true },
    street: { type: String, default: '' },
    district: { type: String, default: '' },
    province: { type: String, required: true },
    postal_code: { type: String, required: true }
  },
  order_date: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['รอชำระเงิน', 'ชำระเงินแล้ว', 'กำลังจัดส่ง', 'จัดส่งแล้ว', 'ยกเลิก'],
    default: 'รอชำระเงิน'
  },
  total_price: { type: Number, required: true },
  items: [orderItemSchema]
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
