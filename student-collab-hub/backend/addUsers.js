import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const newUsers = [
  {
    name: 'Gokul P',
    email: 'gokulp@karunya.edu.in',
    password: '6382253529gokul',
    college: 'Karunya Institute of Technology and Sciences',
    skills: ['JavaScript', 'React', 'Node.js'],
    interests: ['Web Development', 'Full Stack'],
    role: 'student'
  },
  {
    name: 'Karol',
    email: 'karol@karunya.edu.in',
    password: '6382253529karol',
    college: 'Karunya Institute of Technology and Sciences',
    skills: ['Python', 'Java', 'Web Development'],
    interests: ['Software Engineering', 'AI'],
    role: 'student'
  }
];

const addUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Add each user
    for (const userData of newUsers) {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email });
      
      if (existingUser) {
        console.log(`⚠️  User ${userData.email} already exists, skipping...`);
      } else {
        const user = await User.create(userData);
        console.log(`✅ Created user: ${user.email}`);
      }
    }

    console.log('\n🎉 Users added successfully!');
    console.log('\n📝 Your Accounts:');
    console.log('1. gokulp@karunya.edu.in / 6382253529gokul');
    console.log('2. karol@karunya.edu.in / 6382253529karol');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding users:', error);
    process.exit(1);
  }
};

addUsers();
