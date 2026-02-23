const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const AlumniDetails = require('./models/AlumniDetails');
const Job = require('./models/Job');
const Event = require('./models/Event');
const connectDB = require('./config/db');

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();

        console.log('Clearing existing data...');
        await User.deleteMany();
        await AlumniDetails.deleteMany();
        await Job.deleteMany();
        await Event.deleteMany();

        // 1. Create Admin
        console.log('Creating Admin user...');
        const admin = await User.create({
            name: 'System Admin',
            email: 'admin@example.com',
            password: 'password123',
            role: 'Admin',
            isVerified: true
        });

        // 2. Create Alumni
        console.log('Creating Alumni users...');
        const alumniData = [
            {
                name: 'Alice Johnson',
                email: 'alice@example.com',
                password: 'password123',
                department: 'Computer Science',
                graduationYear: 2020
            },
            {
                name: 'Bob Smith',
                email: 'bob@example.com',
                password: 'password123',
                department: 'Mechanical',
                graduationYear: 2021
            },
            {
                name: 'Charlie Brown',
                email: 'charlie@example.com',
                password: 'password123',
                department: 'Electrical',
                graduationYear: 2019
            },
            {
                name: 'Diana Prince',
                email: 'diana@example.com',
                password: 'password123',
                department: 'Civil',
                graduationYear: 2022
            },
            {
                name: 'Ethan Hunt',
                email: 'ethan@example.com',
                password: 'password123',
                department: 'Computer Science',
                graduationYear: 2023
            }
        ];

        const seededAlumni = [];
        for (const data of alumniData) {
            const user = await User.create({
                name: data.name,
                email: data.email,
                password: data.password,
                role: 'Alumni',
                isVerified: true
            });

            await AlumniDetails.create({
                user: user._id,
                department: data.department,
                graduationYear: data.graduationYear,
                skills: ['JavaScript', 'Node.js', 'React'],
                linkedin: `https://linkedin.com/in/${data.name.toLowerCase().replace(' ', '')}`
            });
            seededAlumni.push(user);
        }

        // 3. Create Jobs
        console.log('Creating sample Jobs...');
        const jobs = [
            {
                title: 'Senior Frontend Developer',
                company: 'Tech Innovators',
                location: 'San Francisco, CA',
                type: 'Full-time',
                salaryRange: '$120k - $160k',
                description: 'We are looking for an experienced frontend developer to join our core team. You will be building cutting-edge web applications using React and Node.js.',
                postedBy: seededAlumni[0]._id
            },
            {
                title: 'Software Engineer Intern',
                company: 'Global Solutions',
                location: 'Austin, TX',
                type: 'Internship',
                salaryRange: '$30/hr',
                description: 'Great opportunity for students to gain hands-on experience in full-stack development. Mentorship provided by senior architects.',
                postedBy: seededAlumni[1]._id
            },
            {
                title: 'Backend Systems Engineer',
                company: 'Future Systems',
                location: 'Remote',
                type: 'Full-time',
                salaryRange: '$130k - $170k',
                description: 'Join our backend team to scale high-performance APIs. Experience with Go or Node.js required.',
                postedBy: seededAlumni[2]._id
            }
        ];
        await Job.insertMany(jobs);

        // 4. Create Events
        console.log('Creating sample Events...');
        const events = [
            {
                title: 'Global Alumni Reunion 2024',
                description: 'The biggest networking event of the year! Join us for a weekend of celebration and connection.',
                date: new Date('2024-12-20T18:00:00'),
                venue: 'Main Campus Auditorium',
                type: 'Alumni Meet',
                createdBy: admin._id
            },
            {
                title: 'AI in 2025: Workshop',
                description: 'A deep dive into the future of Artificial Intelligence and its impact on the industry. Hosted by industry veterans.',
                date: new Date('2024-11-15T14:00:00'),
                venue: 'Virtual - Zoom Link Provided',
                type: 'Workshop',
                createdBy: admin._id
            },
            {
                title: 'Entrepreneurship Seminar',
                description: 'Learn from successful entrepreneurs about how to start and scale your own startup. Open Q&A session.',
                date: new Date('2024-10-05T10:00:00'),
                venue: 'Conference Hall B',
                type: 'Seminar',
                createdBy: seededAlumni[0]._id
            }
        ];
        await Event.insertMany(events);

        console.log('Seeding completed successfully! 🚀');
        process.exit();
    } catch (err) {
        console.error('Error seeding data:', err);
        process.exit(1);
    }
};

seedData();
