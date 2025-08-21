Project Overview

This is the backend API for the Angular login + dashboard app.
It handles authentication (basic check with seeded users) and provides APIs to fetch records.

🔧 Tech Stack

Node.js

Express.js

MongoDB + Mongoose

▶️ Getting Started
1. Install dependencies
npm install

2. Setup environment variables

Create a .env file with:
MONGO_URI=mongodb://localhost:27017/mploychek
JWT_SECRET=blackdog
API_DELAY_MS=2000

3. Run server
node index.js

Server will run on:
👉 http://localhost:3000

API Endpoints
🔑 Auth

POST /api/users/login → Login with userId, password, role

📋 Records
GET /api/records → Fetch records for logged-in user (Admin = all, User = only their own)


Seed Users

The database seeds one admin and one general user for testing:

Admin

User ID: admin1

Password: admin123

Role: Admin

General User

User ID: user1

Password: user123

Role: General User