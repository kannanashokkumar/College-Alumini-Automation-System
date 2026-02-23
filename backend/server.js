const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();

// Routes
const userRoutes = require('./routes/userRoutes');
const alumniRoutes = require('./routes/alumniRoutes');
const messageRoutes = require('./routes/messageRoutes');
const eventRoutes = require('./routes/eventRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mounting Routes
app.use('/api/users', userRoutes);
app.use('/api/alumni', alumniRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to College Alumni Automation System API' });
});

app.get('/test-ping', (req, res) => {
    res.send('PONG');
});

// MongoDB Connection
console.log('Attempting to connect to MongoDB...');
connectDB().then(() => {
    console.log('Database connection process completed');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server is finally listening on port ${PORT}`);
    });
}).catch(err => {
    console.error('CRITICAL ERROR DURING STARTUP:', err);
    process.exit(1);
});

// Global Error Handlers
process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION! 💥 Shutting down...');
    console.error(err.name, err.message);
    process.exit(1);
});

process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    console.error(err.name, err.message);
    process.exit(1);
});
