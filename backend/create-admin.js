const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/hostelops')
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => {
        console.log('❌ MongoDB Error:', err);
        process.exit(1);
    });

// User Schema
const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    roomNumber: String,
    createdAt: Date
});

const User = mongoose.model('User', UserSchema);

const createAdmin = async () => {
    try {
        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: 'admin@hostel.com' });
        
        if (existingAdmin) {
            console.log('\n⚠️ Admin already exists!');
            console.log('📧 Email: admin@hostel.com');
            console.log('🔑 Password: Admin@123');
            console.log('👤 Role: Admin\n');
            mongoose.disconnect();
            return;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('Admin@123', salt);

        // Create admin user
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@hostel.com',
            password: hashedPassword,
            role: 'admin',
            roomNumber: 'ADMIN-001',
            createdAt: new Date()
        });

        console.log('\n✅ Admin created successfully!');
        console.log('📧 Email: admin@hostel.com');
        console.log('🔑 Password: Admin@123');
        console.log('👤 Role: Admin\n');
        
    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        mongoose.disconnect();
        console.log('👋 Disconnected from MongoDB');
    }
};

createAdmin();