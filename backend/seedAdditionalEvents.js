const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Event = require('./models/Event');
const connectDB = require('./config/db');

dotenv.config();

const seedEvents = async () => {
    try {
        await connectDB();

        const admin = await User.findOne({ role: 'Admin' });
        if (!admin) {
            console.error('No Admin user found. Please run seedData.js first.');
            process.exit(1);
        }

        const events = [
            {
                title: 'Cybersecurity Trends 2026',
                description: 'Join industry experts as we discuss the evolving landscape of cybersecurity and how to stay ahead of threats.',
                date: new Date('2026-06-15T18:00:00'),
                venue: 'Virtual - Zoom Link Provided',
                type: 'Webinar',
                createdBy: admin._id
            },
            {
                title: 'Annual Sports Meet: Alumni vs Students',
                description: 'A day of friendly competition! Basketball, Football, and Cricket matches between our alumni and current students.',
                date: new Date('2026-07-10T09:00:00'),
                venue: 'College Main Ground',
                type: 'Alumni Meet',
                createdBy: admin._id
            },
            {
                title: 'Startup Pitch Deck Workshop',
                description: 'Learn how to craft a winning pitch deck. Get feedback from experienced entrepreneurs and investors.',
                date: new Date('2026-08-05T14:00:00'),
                venue: 'InnoHub Conference Room',
                type: 'Workshop',
                createdBy: admin._id
            },
            {
                title: 'Regional Chapter Mixer: Bangalore',
                description: 'Networking dinner for alumni residing in the Bangalore region. Reconnect with old friends and expand your network.',
                date: new Date('2026-09-12T19:30:00'),
                venue: 'The Grand Ballroom, MG Road',
                type: 'Alumni Meet',
                createdBy: admin._id
            },
            {
                title: 'Career Transition: From Engineering to Product',
                description: 'A panel discussion with alumni who successfully transitioned into Product Management roles.',
                date: new Date('2026-10-20T11:00:00'),
                venue: 'Seminar Hall A',
                type: 'Seminar',
                createdBy: admin._id
            }
        ];

        console.log('Seeding additional events...');
        for (const e of events) {
            const createdEvent = await Event.create(e);
            console.log(` - Created: ${createdEvent.title}`);
        }

        console.log('Additional seeding completed! 🚀');
        process.exit(0);
    } catch (err) {
        console.error('Error seeding events:', err);
        process.exit(1);
    }
};

seedEvents();
