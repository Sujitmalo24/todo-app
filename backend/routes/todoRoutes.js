const express = require('express');
const {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodoStats
} = require('../Controllers/todoController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All todo routes are protected - require authentication
router.use(authMiddleware);

// GET /api/todos - Get all todos for logged-in user
router.get('/', getAllTodos);

// POST /api/todos - Create new todo for logged-in user
router.post('/', createTodo);

// PUT /api/todos/:id - Update todo (only if it belongs to user)
router.put('/:id', updateTodo);

// DELETE /api/todos/:id - Delete todo (only if it belongs to user)
router.delete('/:id', deleteTodo);

// GET /api/todos/stats - Get todo statistics for user
router.get('/stats', getTodoStats);

module.exports = router;