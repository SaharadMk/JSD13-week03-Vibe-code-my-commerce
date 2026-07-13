const express = require('express');
const Product = require('../models/Product');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

const generateId = () => {
  return '686d' + Date.now().toString(16).padStart(20, '0').slice(0, 20);
};

router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    let filter = {};

    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }
    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ product_id: req.params.id });
    if (!product) {
      return res.status(404).json({ message: 'ไม่พบสินค้า' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, description, price, stock, image, category } = req.body;
    const product = new Product({
      product_id: generateId(),
      name,
      description: description || '',
      price,
      stock: stock || 0,
      image: image || '',
      category: category || 'ทั่วไป'
    });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.put('/:id', adminAuth, async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { product_id: req.params.id },
      req.body,
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ message: 'ไม่พบสินค้า' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ product_id: req.params.id });
    if (!product) {
      return res.status(404).json({ message: 'ไม่พบสินค้า' });
    }
    res.json({ message: 'ลบสินค้าเรียบร้อย' });
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

module.exports = router;
