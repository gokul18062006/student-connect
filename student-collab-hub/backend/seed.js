import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Idea from './models/Idea.js';

dotenv.config();

const users = [
  {
    name: 'Alice Johnson',
    email: 'alice@example.com',
    password: 'password123',
    college: 'State University',
    skills: ['React', 'Node.js', 'UI/UX Design'],
    interests: ['Web Development', 'AI'],
    role: 'student'
  },
  {
    name: 'Bob Williams',
    email: 'bob@example.com',
    password: 'password123',
    college: 'Tech Institute',
    skills: ['Python', 'Data Science', 'Machine Learning'],
    interests: ['AI', 'Data Visualization'],
    role: 'student'
  },
  {
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    password: 'password123',
    college: 'Community College',
    skills: ['HTML', 'CSS', 'JavaScript'],
    interests: ['Frontend Development', 'Game Design'],
    role: 'student'
  },
  {
    name: 'Dr. Emily Carter',
    email: 'carter@example.com',
    password: 'password123',
    college: 'State University',
    skills: ['Project Management', 'System Architecture', 'Java'],
    interests: ['Mentoring', 'Software Engineering'],
    role: 'mentor'
  },
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    college: 'Administration',
    skills: ['Management', 'System Administration'],
    interests: ['Platform Governance'],
    role: 'admin'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Idea.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create users
    const createdUsers = await User.create(users);
    console.log(`✅ Created ${createdUsers.length} users`);

    // Create sample ideas
    const ideas = [
      {
        title: 'AI-Powered Personal Finance Advisor',
        description: 'A web app that uses machine learning to analyze spending habits and provide personalized financial advice. It will connect to bank accounts (using a sandbox API like Plaid) and offer budgeting tools, investment suggestions, and savings goals.',
        domain: 'AI',
        requiredSkills: ['React', 'Python', 'Machine Learning', 'Data Visualization'],
        status: 'open',
        ownerId: createdUsers[1]._id,
        team: [createdUsers[1]._id],
        messages: [
          {
            text: 'Just posted this idea, looking for frontend devs!',
            senderId: createdUsers[1]._id,
            timestamp: new Date()
          }
        ]
      },
      {
        title: 'Campus Event Discovery Platform',
        description: 'A mobile-friendly web app for students to find and share campus events, from club meetings to sports games. Features will include event filtering, a calendar view, and user-submitted event forms.',
        domain: 'Web',
        requiredSkills: ['React', 'Node.js', 'Firebase', 'CSS'],
        status: 'in-progress',
        ownerId: createdUsers[0]._id,
        team: [createdUsers[0]._id, createdUsers[2]._id],
        messages: [],
        githubUrl: 'https://github.com/example/campus-events'
      },
      {
        title: 'Gamified Language Learning App',
        description: 'An interactive app that makes learning a new language fun through games, quizzes, and leaderboards. It will focus on vocabulary building and conversational practice.',
        domain: 'Mobile',
        requiredSkills: ['React Native', 'Gamification', 'UI/UX Design'],
        status: 'completed',
        ownerId: createdUsers[2]._id,
        team: [createdUsers[2]._id, createdUsers[0]._id],
        messages: [],
        githubUrl: 'https://github.com/example/lang-game',
        demoUrl: 'https://example.com/lang-game-demo'
      },
      {
        title: 'Collaborative Real-time Whiteboard',
        description: 'A web application that allows multiple users to draw and brainstorm on a shared digital whiteboard in real-time. Features should include basic drawing tools, text notes, and the ability to save boards.',
        domain: 'Web',
        requiredSkills: ['React', 'WebSocket', 'Canvas API'],
        status: 'open',
        ownerId: createdUsers[0]._id,
        team: [createdUsers[0]._id],
        messages: []
      }
    ];

    const createdIdeas = await Idea.create(ideas);
    console.log(`✅ Created ${createdIdeas.length} ideas`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Test Accounts:');
    console.log('Student: alice@example.com / password123');
    console.log('Student: bob@example.com / password123');
    console.log('Student: charlie@example.com / password123');
    console.log('Mentor: carter@example.com / password123');
    console.log('Admin: admin@example.com / admin123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
