# Todo App API Documentation

## Overview
A complete RESTful API for a Todo application with JWT authentication, built with Node.js, Express, and MongoDB.

## Base URL
```
http://localhost:3001/api
```

## Authentication
This API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 2. Login User
**POST** `/auth/login`

Authenticate user and get JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 3. Get User Profile
**GET** `/auth/profile`

Get current user's profile information.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## 📝 Todo Endpoints (Protected)

All todo endpoints require authentication. Include JWT token in Authorization header.

### 1. Get All Todos
**GET** `/todos`

Get all todos for the authenticated user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
      "title": "Complete project documentation",
      "completed": false,
      "user": "64f8a1b2c3d4e5f6a7b8c9d0",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
      "title": "Review code changes",
      "completed": true,
      "user": "64f8a1b2c3d4e5f6a7b8c9d0",
      "createdAt": "2024-01-15T09:15:00.000Z",
      "updatedAt": "2024-01-15T11:45:00.000Z"
    }
  ]
}
```

### 2. Create Todo
**POST** `/todos`

Create a new todo for the authenticated user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "Learn React Native"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d3",
    "title": "Learn React Native",
    "completed": false,
    "user": "64f8a1b2c3d4e5f6a7b8c9d0",
    "createdAt": "2024-01-15T12:00:00.000Z",
    "updatedAt": "2024-01-15T12:00:00.000Z"
  }
}
```

### 3. Update Todo
**PUT** `/todos/:id`

Update a specific todo (only if it belongs to the authenticated user).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "Learn React Native - Updated",
  "completed": true
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d3",
    "title": "Learn React Native - Updated",
    "completed": true,
    "user": "64f8a1b2c3d4e5f6a7b8c9d0",
    "createdAt": "2024-01-15T12:00:00.000Z",
    "updatedAt": "2024-01-15T12:30:00.000Z"
  }
}
```

### 4. Delete Todo
**DELETE** `/todos/:id`

Delete a specific todo (only if it belongs to the authenticated user).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

### 5. Get Todo Statistics
**GET** `/todos/stats`

Get statistics for the authenticated user's todos.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "total": 5,
    "completed": 3,
    "pending": 2
  }
}
```

---

## 🚨 Error Responses

### Authentication Errors

**401 Unauthorized:**
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

**401 Invalid Token:**
```json
{
  "success": false,
  "message": "Invalid token"
}
```

### Validation Errors

**400 Bad Request:**
```json
{
  "success": false,
  "message": "Please provide name, email, and password"
}
```

**400 User Exists:**
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

### Resource Errors

**404 Not Found:**
```json
{
  "success": false,
  "message": "Todo not found or you do not have permission to access it"
}
```

**500 Server Error:**
```json
{
  "success": false,
  "message": "Server error"
}
```

---

## 🔧 Testing with cURL

### Register User
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Todo (with token)
```bash
curl -X POST http://localhost:3001/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Learn Node.js"
  }'
```

### Get All Todos
```bash
curl -X GET http://localhost:3001/api/todos \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🛡️ Security Features

- **Password Hashing**: Passwords are hashed using bcryptjs with salt rounds of 12
- **JWT Authentication**: Secure token-based authentication
- **User Isolation**: Users can only access their own todos
- **Input Validation**: Comprehensive validation for all inputs
- **Error Handling**: Secure error messages that don't leak sensitive information
- **CORS Configuration**: Properly configured CORS for frontend integration

---

## 📊 Database Schema

### User Model
```javascript
{
  name: String (required, max 50 chars),
  email: String (required, unique, valid email),
  password: String (required, min 6 chars, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Todo Model
```javascript
{
  title: String (required, max 200 chars),
  completed: Boolean (default: false),
  user: ObjectId (required, ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3001
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure_2024
JWT_EXPIRE=7d
```

---

## 📝 Notes

- JWT tokens expire in 7 days by default
- All timestamps are in ISO 8601 format
- User passwords are never returned in API responses
- Todo operations are restricted to the authenticated user's own todos
- The API supports CORS for frontend integration