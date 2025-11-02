# 🎓 Student Project Collaboration Hub

A full-stack web application that enables students to collaborate on project ideas, form teams, and build amazing projects together.

## 📁 Project Structure

```
student-collab-hub/
├── frontend/                    # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── App.tsx             # Main app component
│   │   ├── components/         # React components
│   │   ├── services/           # API services
│   │   ├── types.ts            # TypeScript types
│   │   └── constants.ts        # Constants and mock data
│   ├── package.json
│   ├── vite.config.ts
│   └── index.html
│
├── backend/                     # Node.js + Express + MongoDB backend
│   ├── models/                 # Mongoose models
│   ├── routes/                 # API routes
│   ├── middleware/             # Auth middleware
│   ├── server.js               # Main server file
│   ├── seed.js                 # Database seeding
│   ├── package.json
│   ├── .env                    # Environment variables
│   └── README.md               # Backend documentation
│
├── SETUP_GUIDE.md              # Complete setup instructions
└── README.md                   # This file
```

## 🚀 Features

### For Students
- 🔐 User authentication and profiles
- 💡 Create and share project ideas
- 🤝 Join existing projects
- 💬 Team collaboration and messaging
- 📊 Track project status
- 🎯 Skill-based matching

### For Mentors
- 👁️ View all student projects
- 💼 Provide guidance and feedback
- 🌟 Track student progress

### For Admins
- 👥 User management
- 📈 Platform analytics
- 🔧 System configuration

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling (via inline classes)

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## ⚡ Quick Start

### 1. Setup MongoDB

**Option A: MongoDB Atlas (Recommended)**
- Create free account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get connection string
- See `backend/MONGODB_SETUP.md` for detailed steps

**Option B: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service

### 2. Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env file with your MongoDB URI

# Seed database with sample data (optional)
npm run seed

# Start backend server
npm run dev
```

Backend runs on: **http://localhost:5000**

### 3. Setup Frontend

Open a new terminal:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

Frontend runs on: **http://localhost:3000**

## 📚 Documentation

- **Complete Setup Guide**: See `SETUP_GUIDE.md`
- **Backend API Documentation**: See `backend/README.md`
- **MongoDB Setup**: See `backend/MONGODB_SETUP.md`
- **API Collection**: Import `backend/postman_collection.json` into Postman

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Delete user (Admin only)

### Ideas
- `GET /api/ideas` - Get all ideas
- `POST /api/ideas` - Create new idea
- `PUT /api/ideas/:id` - Update idea
- `DELETE /api/ideas/:id` - Delete idea
- `POST /api/ideas/:id/messages` - Add message to idea

### Join Requests
- `GET /api/join-requests` - Get all join requests
- `POST /api/join-requests` - Create join request
- `PUT /api/join-requests/:id/approve` - Approve request
- `PUT /api/join-requests/:id/reject` - Reject request

See full API documentation in `backend/README.md`

## 🧪 Test Accounts (After Seeding)

| Email | Password | Role |
|-------|----------|------|
| alice@example.com | password123 | Student |
| bob@example.com | password123 | Student |
| charlie@example.com | password123 | Student |
| carter@example.com | password123 | Mentor |
| admin@example.com | admin123 | Admin |

## 🎯 Development Workflow

1. **Start Backend**: `cd backend && npm run dev`
2. **Start Frontend**: `cd frontend && npm run dev`
3. **Make Changes**: Edit files (auto-reload enabled)
4. **Test API**: Use Postman or Thunder Client
5. **View Database**: Use MongoDB Compass

## 🔧 Available Scripts

### Backend
```bash
npm start          # Start production server
npm run dev        # Start development server (auto-reload)
npm run seed       # Seed database with sample data
```

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## 🐛 Troubleshooting

### Backend won't start
- ✅ Check MongoDB is running/connected
- ✅ Verify `.env` file exists in backend folder
- ✅ Check all environment variables are set
- ✅ Run `npm install` again

### Frontend won't start
- ✅ Check Node.js version (v16+)
- ✅ Run `npm install` in frontend folder
- ✅ Check for port conflicts (3000)

### Cannot connect to API
- ✅ Ensure backend is running on port 5000
- ✅ Check CORS is enabled
- ✅ Verify API URLs in frontend code

## 📦 Deployment

### Backend
- Deploy to: Heroku, Railway, Render, or DigitalOcean
- Use MongoDB Atlas for database
- Set environment variables on hosting platform

### Frontend
- Deploy to: Vercel, Netlify, or GitHub Pages
- Update API URLs to production backend
- Build: `npm run build`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Built with ❤️ for students by students
- Powered by modern web technologies
- Community-driven development

## 📞 Support

For detailed setup instructions, see `SETUP_GUIDE.md`

For issues or questions, please open an issue on GitHub.

---

**Happy Coding! 🚀**
