const express = require('express');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', auth, async (req, res) => {
  try {
    res.json({
      user_id: req.user.user_id,
      fullname: req.user.fullname,
      email: req.user.email,
      phone: req.user.phone,
      role: req.user.role,
      addresses: req.user.addresses
    });
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

router.put('/profile', auth, async (req, res) => {
  try {
    const { fullname, phone, addresses } = req.body;
    const updateData = {};
    if (fullname) updateData.fullname = fullname;
    if (phone !== undefined) updateData.phone = phone;
    if (addresses) updateData.addresses = addresses;

    const user = await User.findOneAndUpdate(
      { user_id: req.user.user_id },
      updateData,
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
});

module.exports = router;
