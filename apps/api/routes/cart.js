const express = require('express');
const Cart = require('../models/Cart');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/:userId', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user_id: req.params.userId });
    res.json(cart || { user_id: req.params.userId, items: [] });
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { product_id, quantity } = req.body;
    const userId = req.user.user_id;

    let cart = await Cart.findOne({ user_id: userId });

    if (!cart) {
      cart = new Cart({
        user_id: userId,
        items: [{ product_id, quantity: quantity || 1 }]
      });
    } else {
      const existingItem = cart.items.find(item => item.product_id === product_id);
      if (existingItem) {
        existingItem.quantity += quantity || 1;
      } else {
        cart.items.push({ product_id, quantity: quantity || 1 });
      }
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.put('/:cartId', auth, async (req, res) => {
  try {
    const { product_id, quantity } = req.body;
    const cart = await Cart.findOne({ user_id: req.user.user_id });

    if (!cart) {
      return res.status(404).json({ message: 'ไม่พบตะกร้าสินค้า' });
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter(item => item.product_id !== product_id);
    } else {
      const item = cart.items.find(item => item.product_id === product_id);
      if (item) {
        item.quantity = quantity;
      }
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.delete('/:cartId/:productId', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user_id: req.user.user_id });

    if (!cart) {
      return res.status(404).json({ message: 'ไม่พบตะกร้าสินค้า' });
    }

    cart.items = cart.items.filter(item => item.product_id !== req.params.productId);
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

module.exports = router;
