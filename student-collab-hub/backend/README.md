# Student Project Collaboration Hub - Backend API

Backend API for the Student Project Collaboration Hub built with Node.js, Express, and MongoDB.

## Features

- 🔐 User Authentication (JWT-based)
- 👥 User Management (Students, Mentors, Admins)
- 💡 Project Ideas Management
- 🤝 Team Collaboration
- 📨 Join Requests System
- 💬 Real-time Messaging
- 🔒 Role-based Access Control

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-collab-hub
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

5. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### User Routes (`/api/users`)

- `GET /api/users` - Get all users (Protected)
- `GET /api/users/:id` - Get user by ID (Protected)
- `PUT /api/users/:id` - Update user profile (Protected)
- `DELETE /api/users/:id` - Delete user (Admin only)

### Idea Routes (`/api/ideas`)

- `GET /api/ideas` - Get all ideas
- `GET /api/ideas/:id` - Get idea by ID
- `POST /api/ideas` - Create new idea (Protected)
- `PUT /api/ideas/:id` - Update idea (Owner only)
- `DELETE /api/ideas/:id` - Delete idea (Owner only)
- `POST /api/ideas/:id/messages` - Add message to idea (Team members only)
- `POST /api/ideas/:id/team/:userId` - Add user to team (Owner only)
- `DELETE /api/ideas/:id/team/:userId` - Remove user from team (Owner only)

### Join Request Routes (`/api/join-requests`)

- `GET /api/join-requests` - Get all join requests (Protected)
- `GET /api/join-requests/my-ideas` - Get join requests for user's ideas (Protected)
- `GET /api/join-requests/:id` - Get join request by ID (Protected)
- `POST /api/join-requests` - Create join request (Protected)
- `PUT /api/join-requests/:id/approve` - Approve join request (Owner only)
- `PUT /api/join-requests/:id/reject` - Reject join request (Owner only)
- `DELETE /api/join-requests/:id` - Delete join request (Protected)

## Request Examples

### Register a User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "college": "State University",
  "skills": ["React", "Node.js"],
  "interests": ["Web Development", "AI"],
  "role": "student"
}
```

### Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create an Idea (Protected)
```bash
POST http://localhost:5000/api/ideas
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "AI-Powered Study Assistant",
  "description": "An app that helps students study more effectively using AI",
  "domain": "AI",
  "requiredSkills": ["Python", "Machine Learning", "React"],
  "status": "open"
}
```

### Request to Join an Idea
```bash
POST http://localhost:5000/api/join-requests
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "ideaId": "IDEA_ID_HERE"
}
```

## Database Models

### User Model
- name
- email (unique)
- password (hashed)
- college
- skills (array)
- interests (array)
- role (student/mentor/admin)

### Idea Model
- title
- description
- domain
- requiredSkills (array)
- status (draft/open/in-progress/completed)
- ownerId (ref: User)
- team (array of User refs)
- messages (embedded array)
- githubUrl
- demoUrl

### JoinRequest Model
- ideaId (ref: Idea)
- userId (ref: User)
- status (pending/approved/rejected)

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. After logging in or registering, include the token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Role-based access control
- Input validation with express-validator
- Protected routes middleware

## Development

To run in development mode with auto-reload:
```bash
npm run dev
```

## MongoDB Setup Options

### Option 1: Local MongoDB
Install MongoDB locally and use:
```
MONGODB_URI=mongodb://localhost:27017/student-collab-hub
```

### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string
4. Update `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student-collab-hub
```

## Testing the API

You can test the API using:
- Postman
- Thunder Client (VS Code extension)
- curl
- Or any HTTP client

## License

ISC
