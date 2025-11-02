# MongoDB Setup Guide

## You have two options to set up MongoDB:

---

## Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start) ☁️

### Step 1: Create a MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account
3. Verify your email

### Step 2: Create a Cluster
1. Click "Build a Database"
2. Choose the **FREE** tier (M0 Sandbox)
3. Select a cloud provider and region closest to you
4. Click "Create Cluster" (wait 3-5 minutes)

### Step 3: Create a Database User
1. In the left sidebar, click "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Set username and password (remember these!)
5. Set "Database User Privileges" to "Read and write to any database"
6. Click "Add User"

### Step 4: Whitelist Your IP Address
1. In the left sidebar, click "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0) for development
4. Click "Confirm"

### Step 5: Get Connection String
1. Go back to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Select "Connect your application"
4. Copy the connection string (looks like: `mongodb+srv://...`)
5. Replace `<password>` with your actual password

### Step 6: Update Your .env File
```env
MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/student-collab-hub?retryWrites=true&w=majority
```

---

## Option 2: Local MongoDB Installation 💻

### Windows Installation

1. **Download MongoDB**
   - Go to https://www.mongodb.com/try/download/community
   - Select your Windows version
   - Download the MSI installer

2. **Install MongoDB**
   - Run the downloaded MSI file
   - Choose "Complete" installation
   - Install as a Service (check the box)
   - Install MongoDB Compass (GUI tool)

3. **Verify Installation**
   ```powershell
   mongod --version
   ```

4. **Start MongoDB Service**
   ```powershell
   net start MongoDB
   ```

5. **Your .env should have:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/student-collab-hub
   ```

### macOS Installation

```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community@7.0

# Start MongoDB
brew services start mongodb-community@7.0

# Verify
mongod --version
```

### Linux (Ubuntu/Debian) Installation

```bash
# Import MongoDB GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update and install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify
mongod --version
```

---

## Quick Start After MongoDB Setup

1. **Make sure your .env file is configured** (in the backend folder)

2. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

3. **You should see:**
   ```
   ✅ MongoDB Connected Successfully
   🚀 Server is running on http://localhost:5000
   ```

---

## Testing Your Connection

### Health Check
Open your browser or use curl:
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "OK",
  "message": "Student Collaboration Hub API is running",
  "timestamp": "2024-..."
}
```

---

## Troubleshooting

### MongoDB Atlas Connection Issues
- ✅ Check username and password are correct
- ✅ Check IP whitelist includes your IP or 0.0.0.0/0
- ✅ Check connection string format is correct
- ✅ Password should be URL encoded (replace special characters)

### Local MongoDB Issues
- ✅ Check if MongoDB service is running: `net start MongoDB`
- ✅ Check if port 27017 is available
- ✅ Try restarting MongoDB service

### Backend Won't Start
- ✅ Check .env file exists in backend folder
- ✅ Check all environment variables are set
- ✅ Run `npm install` again
- ✅ Check Node.js version (should be v16+)

---

## Recommended: MongoDB Atlas (Free Tier) ⭐

For quick development and testing, I **highly recommend MongoDB Atlas**:
- ✅ No installation needed
- ✅ Free 512MB storage
- ✅ Accessible from anywhere
- ✅ Automatic backups
- ✅ Easy to set up (5 minutes)

---

## Next Steps

Once MongoDB is connected:
1. Start backend: `npm run dev` (in backend folder)
2. Start frontend: `npm run dev` (in root folder)
3. Test API endpoints with Postman or Thunder Client
4. Register a user via POST to `/api/auth/register`

---

Good luck! 🚀
