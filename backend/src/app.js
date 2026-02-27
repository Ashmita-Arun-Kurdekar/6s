const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const complaintRoutes = require('./routes/complaints');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Request logging with nature emojis
app.use((req, res, next) => {
    console.log(`🌿 ${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: '🌳 Healthy',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
        database: mongoose.connection.readyState === 1 ? '🍃 Connected' : '🌱 Disconnected'
    });
});

// Root route
app.get('/', (req, res) => {
    res.json({
        message: '🌲 HostelOps Nature API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            complaints: '/api/complaints',
            health: '/health'
        }
    });
});

// Database connection function
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hostelops';
        
        console.log(`📡 Connecting to MongoDB...`);
        console.log(`📍 URI: ${mongoURI}`);
        
        await mongoose.connect(mongoURI, {
            serverSelectionTimeoutMS: 5000,
            family: 4 // Force IPv4
        });
        
        console.log('✅🍃 MongoDB Connected Successfully!');
        console.log(`📊 Database: ${mongoose.connection.name}`);
        console.log(`📍 Host: ${mongoose.connection.host}`);
        
    } catch (err) {
        console.error('❌🌱 MongoDB Connection Error!');
        console.error('Error:', err.message);
        
        // Retry after 5 seconds
        console.log('🔄 Retrying in 5 seconds...');
        setTimeout(connectDB, 5000);
    }
};

// Handle MongoDB events
mongoose.connection.on('disconnected', () => {
    console.log('⚠️🍂 MongoDB Disconnected');
});

mongoose.connection.on('connected', () => {
    console.log('✅🍃 MongoDB Connected');
});

mongoose.connection.on('error', (err) => {
    console.error('⚠️ MongoDB Error:', err);
});

// CALL THE CONNECTION FUNCTION
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n🌳 Server running on port ${PORT}`);
    console.log(`🍃 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health\n`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('🍂 SIGTERM received, closing gracefully');
    mongoose.connection.close(false, () => {
        console.log('🍂 MongoDB connection closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('🍂 SIGINT received, closing gracefully');
    mongoose.connection.close(false, () => {
        console.log('🍂 MongoDB connection closed');
        process.exit(0);
    });
});

module.exports = app;