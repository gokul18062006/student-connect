# 🚀 Complete Setup Guide - Student Project Collaboration Hub

## 📋 Project Structure

```
student-collab-hub/
├── frontend/                    # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── App.tsx
│   │   ├── components/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── ...
└── backend/                     # Node.js + Express + MongoDB backend
    ├── models/
    ├── routes/
    ├── middleware/
    ├── server.js
    ├── package.json
    └── .env
```

---

## ⚙️ Complete Setup Steps

### Step 1: Setup MongoDB 🗄️

**Option A: MongoDB Atlas (Recommended - No Installation)**
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create free account and cluster (M0 Free tier)
3. Create database user with password
4. Whitelist IP (0.0.0.0/0 for development)
5. Get connection string
6. Update backend/.env with your connection string

**Option B: Install MongoDB Locally**
- See `backend/MONGODB_SETUP.md` for detailed instructions

### Step 2: Setup Backend 🔧

```powershell
# Navigate to backend folder
cd backend

# Install dependencies (already done)
npm install

# Create/Update .env file with your MongoDB URI
# Edit backend/.env file:
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_secret_key_here
NODE_ENV=development

# Seed database with sample data (optional)
npm run seed

# Start backend server
npm run dev
```

Backend should now be running on **http://localhost:5000**

### Step 3: Start Frontend 🎨

Open a **NEW** terminal:

```powershell
# Navigate to frontend folder
cd "c:\Users\gokulp\Desktop\full stack\student-collab-hub\frontend"

# Frontend dependencies are already installed
# Start frontend
npm run dev
```

Frontend should be running on **http://localhost:3000**

---

## ✅ Verify Everything Works

### 1. Check Backend Health
Open browser: http://localhost:5000/api/health

Should see:
```json
{
  "status": "OK",
  "message": "Student Collaboration Hub API is running"
}
```

### 2. Check Frontend
Open browser: http://localhost:3000

You should see the Student Project Collaboration Hub interface!

---

## 🧪 Testing the API

### Test Login (if you seeded the database)

**Using PowerShell:**
```powershell
$body = @{
    email = "alice@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "http://localhost:5000/api/auth/login" -Body $body -ContentType "application/json"
```

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"password123"}'
```

**Or use Postman/Thunder Client**

---

## 📝 Sample Test Accounts (After Seeding)

| Email | Password | Role |
|-------|----------|------|
| alice@example.com | password123 | Student |
| bob@example.com | password123 | Student |
| charlie@example.com | password123 | Student |
| carter@example.com | password123 | Mentor |
| admin@example.com | admin123 | Admin |

---

## 🔧 Common Commands

### Backend Commands
```powershell
cd backend
npm run dev          # Start development server with auto-reload
npm start            # Start production server
npm run seed         # Seed database with sample data
```

### Frontend Commands
```powershell
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

---

## 🐛 Troubleshooting

### Backend won't start
1. ✅ Check MongoDB is running/connected
2. ✅ Check `.env` file exists in backend folder
3. ✅ Check all environment variables are set
4. ✅ Run `npm install` again

### MongoDB connection error
1. ✅ Check MONGODB_URI in .env is correct
2. ✅ For Atlas: Check IP whitelist and user credentials
3. ✅ For Local: Check MongoDB service is running

### Frontend won't connect to backend
1. ✅ Make sure backend is running on port 5000
2. ✅ Check CORS is enabled (already configured)
3. ✅ Update frontend API URLs if needed

### Port already in use
```powershell
# Change PORT in backend/.env to different port (e.g., 5001)
PORT=5001
```

---

## 🔗 API Endpoints Reference

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Users
- GET `/api/users` - Get all users
- GET `/api/users/:id` - Get user by ID
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user (Admin)

### Ideas
- GET `/api/ideas` - Get all ideas
- GET `/api/ideas/:id` - Get idea by ID
- POST `/api/ideas` - Create idea
- PUT `/api/ideas/:id` - Update idea
- DELETE `/api/ideas/:id` - Delete idea
- POST `/api/ideas/:id/messages` - Add message
- POST `/api/ideas/:id/team/:userId` - Add team member
- DELETE `/api/ideas/:id/team/:userId` - Remove team member

### Join Requests
- GET `/api/join-requests` - Get all requests
- GET `/api/join-requests/my-ideas` - Get requests for my ideas
- POST `/api/join-requests` - Create request
- PUT `/api/join-requests/:id/approve` - Approve request
- PUT `/api/join-requests/:id/reject` - Reject request
- DELETE `/api/join-requests/:id` - Delete request

---

## 📚 Additional Resources

- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Express.js Docs: https://expressjs.com/
- React Docs: https://react.dev/
- Vite Docs: https://vitejs.dev/

---

## 🎯 Next Steps

1. ✅ Setup MongoDB (Atlas recommended)
2. ✅ Configure backend/.env
3. ✅ Start backend server
4. ✅ Start frontend server
5. ✅ Test registration and login
6. ✅ Create ideas and test collaboration features!

---

## 💡 Development Tips

- Keep both terminals open (frontend and backend)
- Use `npm run dev` for auto-reload during development
- Check browser console for frontend errors
- Check terminal for backend errors
- Use MongoDB Compass to view/edit database directly

---

**Happy Coding! 🚀**
