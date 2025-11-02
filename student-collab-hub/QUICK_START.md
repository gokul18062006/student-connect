# 🚀 Quick Start Guide

## ✅ Project Successfully Combined!

Everything is now in one folder: **`student-collab-hub`**

```
student-collab-hub/
├── frontend/          # React + TypeScript frontend
├── backend/           # Node.js + Express backend
├── README.md          # Main documentation
├── SETUP_GUIDE.md     # Detailed setup instructions
├── package.json       # Root scripts
└── start.ps1          # Start both servers
```

---

## 🎯 Three Ways to Start

### Option 1: Auto-Start Both (Easiest)
```powershell
cd student-collab-hub
npm start
```
This opens 2 terminals - one for frontend, one for backend!

### Option 2: Manual Start Both
**Terminal 1 (Backend):**
```powershell
cd student-collab-hub
npm run backend
```

**Terminal 2 (Frontend):**
```powershell
cd student-collab-hub
npm run frontend
```

### Option 3: Start Individually
**Backend only:**
```powershell
cd student-collab-hub\backend
npm run dev
```

**Frontend only:**
```powershell
cd student-collab-hub\frontend
npm run dev
```

---

## ⚙️ Before First Run

### 1. Setup MongoDB
- **Recommended:** MongoDB Atlas (free cloud)
  - Go to https://www.mongodb.com/cloud/atlas
  - Create free account → Create cluster → Get connection string
  
- **Or:** Install MongoDB locally

### 2. Configure Backend
Edit `backend/.env`:
```env
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_random_secret_key_here
```

### 3. Install Dependencies (First Time Only)
```powershell
cd student-collab-hub
npm run install-all
```

### 4. Seed Database (Optional)
```powershell
cd student-collab-hub
npm run seed
```

---

## 📍 URLs After Starting

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

---

## 🧪 Test Accounts (After Seeding)

| Email | Password | Role |
|-------|----------|------|
| alice@example.com | password123 | Student |
| bob@example.com | password123 | Student |
| admin@example.com | admin123 | Admin |

---

## 📚 Documentation

- **Complete Setup:** `SETUP_GUIDE.md`
- **Project Info:** `README.md`
- **Backend API:** `backend/README.md`
- **MongoDB Setup:** `backend/MONGODB_SETUP.md`

---

## 🆘 Need Help?

1. Check `SETUP_GUIDE.md` for detailed instructions
2. Ensure MongoDB is connected
3. Check both terminals for errors
4. Verify `.env` file exists in backend folder

---

**You're all set! Start coding! 🎉**
