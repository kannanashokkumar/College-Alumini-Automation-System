const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const AlumniDetails = require('./models/AlumniDetails');
const connectDB = require('./config/db');

dotenv.config();

const alumniPool = [
    { name: 'John Doe', department: 'Computer Science', graduationYear: 2020 },
    { name: 'Jane Smith', department: 'Mechanical', graduationYear: 2021 },
    { name: 'Michael Brown', department: 'Electrical', graduationYear: 2019 },
    { name: 'Emily Davis', department: 'Civil', graduationYear: 2022 },
    { name: 'Chris Wilson', department: 'Computer Science', graduationYear: 2023 },
    { name: 'Sarah Miller', department: 'Information Technology', graduationYear: 2020 },
    { name: 'David Garcia', department: 'Electronics', graduationYear: 2021 },
    { name: 'Jessica Rodriguez', department: 'Computer Science', graduationYear: 2018 },
    { name: 'Daniel Martinez', department: 'Mechanical', graduationYear: 2019 },
    { name: 'Laura Hernandez', department: 'Electrical', graduationYear: 2022 },
    { name: 'James Lopez', department: 'Civil', graduationYear: 2020 },
    { name: 'Maria Gonzalez', department: 'Information Technology', graduationYear: 2021 },
    { name: 'Robert Wilson', department: 'Electronics', graduationYear: 2017 },
    { name: 'Linda Anderson', department: 'Computer Science', graduationYear: 2022 },
    { name: 'William Thomas', department: 'Mechanical', graduationYear: 2020 },
    { name: 'Elizabeth Taylor', department: 'Electrical', graduationYear: 2021 },
    { name: 'Richard Moore', department: 'Civil', graduationYear: 2018 },
    { name: 'Barbara Jackson', department: 'Information Technology', graduationYear: 2023 },
    { name: 'Joseph Martin', department: 'Electronics', graduationYear: 2019 },
    { name: 'Susan Lee', department: 'Computer Science', graduationYear: 2021 },
    { name: 'Charles Perez', department: 'Mechanical', graduationYear: 2022 },
    { name: 'Margaret Thompson', department: 'Electrical', graduationYear: 2020 },
    { name: 'Thomas White', department: 'Civil', graduationYear: 2021 },
    { name: 'Patricia Harris', department: 'Information Technology', graduationYear: 2018 },
    { name: 'Christopher Clark', department: 'Electronics', graduationYear: 2022 },
    { name: 'Dorothy Lewis', department: 'Computer Science', graduationYear: 2020 },
    { name: 'Matthew Robinson', department: 'Mechanical', graduationYear: 2019 },
    { name: 'Karen Walker', department: 'Electrical', graduationYear: 2023 },
    { name: 'Anthony Young', department: 'Civil', graduationYear: 2020 },
    { name: 'Nancy Allen', department: 'Information Technology', graduationYear: 2021 },
    { name: 'Mark King', department: 'Electronics', graduationYear: 2018 },
    { name: 'Betty Wright', department: 'Computer Science', graduationYear: 2022 },
    { name: 'Donald Scott', department: 'Mechanical', graduationYear: 2020 },
    { name: 'Sandra Green', department: 'Electrical', graduationYear: 2021 },
    { name: 'Paul Adams', department: 'Civil', graduationYear: 2019 }
];

const skillsPool = ['JavaScript', 'Node.js', 'React', 'MongoDB', 'Python', 'Java', 'C++', 'SQL', 'AWS', 'Docker', 'Kubernetes', 'Project Management', 'Agile', 'UI/UX Design'];

const seedBulkAlumni = async () => {
    try {
        await connectDB();

        console.log('Bulk seeding starting...');

        for (const data of alumniPool) {
            const email = data.name.toLowerCase().replace(' ', '.') + Math.floor(Math.random() * 1000) + '@example.com';

            // Check if user already exists
            const existingUser = await User.findOne({ email });
            if (existingUser) continue;

            const user = await User.create({
                name: data.name,
                email: email,
                password: 'password123',
                role: 'Alumni',
                isVerified: true
            });

            // Randomly select 3-5 skills
            const skills = [];
            const numSkills = Math.floor(Math.random() * 3) + 3;
            for (let i = 0; i < numSkills; i++) {
                const randomSkill = skillsPool[Math.floor(Math.random() * skillsPool.length)];
                if (!skills.includes(randomSkill)) {
                    skills.push(randomSkill);
                }
            }

            await AlumniDetails.create({
                user: user._id,
                department: data.department,
                graduationYear: data.graduationYear,
                skills: skills,
                linkedin: `https://linkedin.com/in/${data.name.toLowerCase().replace(' ', '')}`,
                github: `https://github.com/${data.name.toLowerCase().replace(' ', '')}`
            });

            console.log(`Seeded: ${data.name} (${data.department}, ${data.graduationYear})`);
        }

        console.log('Bulk seeding completed successfully! 🚀');
        process.exit();
    } catch (err) {
        console.error('Error seeding bulk data:', err);
        process.exit(1);
    }
};

seedBulkAlumni();
