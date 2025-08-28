# Professional Todo App

A full-stack Todo application built with Node.js, Express, MongoDB, React.js, and Tailwind CSS.

## 🚀 Features

### Backend Features
- ✅ RESTful API with Express.js
- ✅ MongoDB with Mongoose ODM
- ✅ Full CRUD operations
- ✅ Error handling and validation
- ✅ CORS enabled
- ✅ Environment variables with dotenv

### Frontend Features
- ✅ Modern React.js with hooks
- ✅ Tailwind CSS for styling
- ✅ Dark/Light mode toggle
- ✅ Mobile-responsive design
- ✅ Search and filter functionality
- ✅ Smooth animations with Framer Motion
- ✅ Toast notifications
- ✅ Progress tracking
- ✅ Real-time updates

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── Todo.js
│   ├── Controllers/
│   │   └── todoController.js
│   ├── routes/
│   │   └── todoRoutes.js
│   ├── .env
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterBar.jsx
│   │   │   ├── TodoInput.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   └── TodoList.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Update `backend/.env` with your MongoDB connection string:
   ```env
   PORT=3001
   MONGODB_URI=your_mongodb_connection_string
   NODE_ENV=development
   ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:3001`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the frontend server:**
   ```bash
   npm start
   ```
   App will run on `http://localhost:3000`

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

## 📱 Mobile Features

- **Responsive Design**: Optimized for all screen sizes
- **Touch-Friendly**: Large touch targets for mobile devices
- **Adaptive Layout**: Components adjust based on screen size
- **Mobile Navigation**: Simplified navigation for small screens
- **Optimized Typography**: Readable text on all devices

## 🎨 UI/UX Features

- **Dark/Light Mode**: Toggle between themes
- **Smooth Animations**: Framer Motion animations
- **Progress Tracking**: Visual completion progress
- **Search & Filter**: Find todos quickly
- **Toast Notifications**: Real-time feedback
- **Loading States**: Visual feedback for all actions

## 🚀 Deployment

### Backend Deployment
- Deploy to platforms like Heroku, Railway, or Vercel
- Set environment variables in your deployment platform
- Ensure MongoDB connection string is configured

### Frontend Deployment
- Build the app: `npm run build`
- Deploy to platforms like Netlify, Vercel, or GitHub Pages
- Update API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.