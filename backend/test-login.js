const mongoose = require('mongoose');
const Admin = require('./models/Admin.model');
require('dotenv').config();

const testLogin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');

    // Find admin
    const admin = await Admin.findOne({ email: 'admin@janasena.com' }).select('+password');
    
    if (!admin) {
      console.log('❌ Admin not found');
      process.exit(1);
    }

    console.log('✅ Admin found:', {
      name: admin.name,
      email: admin.email,
      role: admin.role,
      isActive: admin.isActive,
      hasPassword: !!admin.password
    });

    // Test password
    const testPassword = 'Admin@123';
    const isMatch = await admin.comparePassword(testPassword);
    
    console.log('\n🔐 Password Test:');
    console.log('Testing password:', testPassword);
    console.log('Password match:', isMatch ? '✅ YES' : '❌ NO');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

testLogin();
