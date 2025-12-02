# Backend Developer Assessment Project

This is a full-stack application with a Node.js/Express backend and React/Vite frontend.

## Features
- User Registration & Login (JWT Auth)
- Role-Based Access Control (User vs Admin)
- Task Management (CRUD)
- Secure Password Hashing
- Responsive UI

## Setup

### Backend
1. Navigate to `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file (already created):
   ```
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/primetrade_assessment
   JWT_SECRET=secret_key_123
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   (Or `node server.js` if nodemon is not installed)

### Frontend
1. Navigate to `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## API Documentation
Import `postman_collection.json` into Postman to test the APIs.

## Tech Stack
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, Bcrypt
- **Frontend**: React, Vite, Axios, React Router

## Author: Rutuj Raut
