const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Event = require('./models/Event');
const connectDB = require('./config/db');

dotenv.config();

const addEvent = async () => {
    try {
        await connectDB();

        const admin = await User.findOne({ role: 'Admin' });
        if (!admin) {
            console.error('No Admin user found. Please run seedData.js first.');
            process.exit(1);
        }

        const newEvent = {
            title: 'Grand Alumni Meet 2026',
            description: 'The biennial grand reunion for all batches. Join us for a night of networking, dinner, and nostalgia!',
            date: new Date('2026-05-20T17:00:00'),
            venue: 'College Main Stadium',
            type: 'Alumni Meet',
            createdBy: admin._id
        };

        const event = await Event.create(newEvent);
        console.log('Event created successfully:', event.title);
        process.exit(0);
    } catch (err) {
        console.error('Error adding event:', err);
        process.exit(1);
    }
};

addEvent();
