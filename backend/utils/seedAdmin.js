const mongoose = require('mongoose');
const Admin = require('../models/Admin.model');
require('dotenv').config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB connected');

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ 
      email: process.env.ADMIN_EMAIL || 'admin@janasena.com' 
    });

    if (existingAdmin) {
      console.log('Admin already exists!');
      process.exit(0);
    }

    // Create admin
    const admin = await Admin.create({
      name: process.env.ADMIN_NAME || 'JanaSena Admin',
      email: process.env.ADMIN_EMAIL || 'admin@janasena.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'superadmin'
    });

    console.log('✅ Admin created successfully!');
    console.log('Email:', admin.email);
    console.log('Password:', process.env.ADMIN_PASSWORD || 'Admin@123');
    console.log('\n⚠️  Please change the password after first login!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
