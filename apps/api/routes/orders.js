const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

const generateOrderId = () => {
  return '6875' + Date.now().toString(16).padStart(20, '0').slice(0, 20);
};

router.get('/', adminAuth, async (req, res) => {
  try {
    const orders = await Order.find().sort({ order_date: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.get('/:userId', auth, async (req, res) => {
  try {
    const orders = await Order.find({ 'customer.user_id': req.params.userId }).sort({ order_date: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { shipping_address } = req.body;

    const cart = await Cart.findOne({ user_id: req.user.user_id });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'ตะกร้าสินค้าว่างเปล่า' });
    }

    const items = [];
    let total_price = 0;

    for (const cartItem of cart.items) {
      const product = await Product.findOne({ product_id: cartItem.product_id });
      if (!product) continue;

      const subtotal = product.price * cartItem.quantity;
      total_price += subtotal;
      items.push({
        product: {
          product_id: product.product_id,
          name: product.name
        },
        quantity: cartItem.quantity,
        price: product.price,
        subtotal
      });
    }

    const order = new Order({
      orders_id: generateOrderId(),
      customer: {
        user_id: req.user.user_id,
        fullname: req.user.fullname,
        email: req.user.email,
        phone: req.user.phone
      },
      shipping_address,
      total_price,
      items
    });

    await order.save();

    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.put('/:orderId/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findOneAndUpdate(
      { orders_id: req.params.orderId },
      { status },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ message: 'ไม่พบคำสั่งซื้อ' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

module.exports = router;
