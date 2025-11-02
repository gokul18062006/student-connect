# 🔧 MongoDB Atlas Setup Instructions

## Your backend is running but not connected to MongoDB Atlas!

### Quick Fix:

1. **Get your MongoDB Atlas connection string:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Log in to your account
   - Click on your cluster
   - Click "Connect" button
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/...`)

2. **Update your backend/.env file:**

Open: `backend/.env`

Replace this line:
```
MONGODB_URI=mongodb://localhost:27017/student-collab-hub
```

With your Atlas connection string:
```
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/student-collab-hub?retryWrites=true&w=majority
```

**Important:** Replace:
- `YOUR_USERNAME` with your MongoDB username
- `YOUR_PASSWORD` with your MongoDB password
- `YOUR_CLUSTER` with your cluster name

3. **Also update the JWT_SECRET:**
```
JWT_SECRET=my_super_secret_jwt_key_change_this_123456
```

4. **Save the file and restart the backend:**

The backend will automatically restart (nodemon is watching for changes).

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server is running on http://localhost:5000
```

---

## Example .env file:

```env
PORT=5000
MONGODB_URI=mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/student-collab-hub?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_jwt_key_change_this_123456
NODE_ENV=development
```

---

## Frontend is running on:
http://localhost:3001 (Check this URL in your browser!)

## Backend will be on:
http://localhost:5000

---

**After updating .env, your app should work! 🚀**
