require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const Order = require('./models/Order');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding...');

    await User.deleteMany({});
    await Product.deleteMany({});
    await Cart.deleteMany({});
    await Order.deleteMany({});

    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('password123', 10);

    const users = await User.insertMany([
      {
        user_id: '1',
        fullname: 'สมชาย ใจดี',
        email: 'somchai@email.com',
        password: userPassword,
        phone: '0812345678',
        addresses: [{
          label: 'บ้าน',
          address_line: '99/12',
          street: 'ถนนสุขุมวิท',
          district: 'คลองเตย',
          province: 'กรุงเทพมหานคร',
          postal_code: '10110',
          is_default: true
        }]
      },
      {
        user_id: '2',
        fullname: 'สมหญิง สุขใจ',
        email: 'somying@email.com',
        password: userPassword,
        phone: '0823456789',
        addresses: [{
          label: 'บ้าน',
          address_line: '45/7',
          street: 'ถนนนิมมานเหมินท์',
          district: 'เมืองเชียงใหม่',
          province: 'เชียงใหม่',
          postal_code: '50200',
          is_default: true
        }]
      },
      {
        user_id: 'admin',
        fullname: 'Admin',
        email: 'admin@flowershop.com',
        password: adminPassword,
        phone: '0800000000',
        role: 'admin',
        addresses: []
      }
    ]);
    console.log(`Seeded ${users.length} users`);

    const products = await Product.insertMany([
      {
        product_id: '686d00000000000000000001',
        name: 'กุหลาบแดง',
        description: 'ช่อกุหลาบ 10 ดอก',
        price: 599.00,
        stock: 20,
        image: 'rose.jpg',
        category: 'กุหลาบ'
      },
      {
        product_id: '686d00000000000000000002',
        name: 'ทานตะวัน',
        description: 'ช่อทานตะวัน 5 ดอก',
        price: 450.00,
        stock: 15,
        image: 'sunflower.jpg',
        category: 'ทานตะวัน'
      },
      {
        product_id: '686d00000000000000000003',
        name: 'ลิลลี่ขาว',
        description: 'ช่อลิลลี่',
        price: 690.00,
        stock: 12,
        image: 'lily.jpg',
        category: 'ลิลลี่'
      },
      {
        product_id: '686d00000000000000000004',
        name: 'ทิวลิป',
        description: 'ช่อทิวลิป 8 ดอก',
        price: 850.00,
        stock: 10,
        image: 'tulip.jpg',
        category: 'ทิวลิป'
      },
      {
        product_id: '686d00000000000000000005',
        name: 'เดซี่',
        description: 'ช่อเดซี่สีขาว',
        price: 350.00,
        stock: 25,
        image: 'daisy.jpg',
        category: 'เดซี่'
      }
    ]);
    console.log(`Seeded ${products.length} products`);

    console.log('\n--- Seed Complete ---');
    console.log('Admin login: admin@flowershop.com / admin123');
    console.log('User login:  somchai@email.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seed();
