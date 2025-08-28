const Todo = require('../models/Todo');

// Get all todos for logged-in user
const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    console.error('Get todos error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// Create new todo for logged-in user
const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }

    const todo = await Todo.create({ 
      title,
      user: req.user._id
    });
    
    res.status(201).json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('Create todo error:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to create todo',
      error: error.message
    });
  }
};

// Update todo (only if it belongs to user)
const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    // Find todo and check ownership
    const todo = await Todo.findOne({ _id: id, user: req.user._id });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found or you do not have permission to update it'
      });
    }

    // Update the todo
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title, completed },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: updatedTodo
    });
  } catch (error) {
    console.error('Update todo error:', error);
    
    // Handle invalid ObjectId
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid todo ID'
      });
    }

    res.status(400).json({
      success: false,
      message: 'Failed to update todo',
      error: error.message
    });
  }
};

// Delete todo (only if it belongs to user)
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete todo only if it belongs to the user
    const todo = await Todo.findOneAndDelete({ _id: id, user: req.user._id });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found or you do not have permission to delete it'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    console.error('Delete todo error:', error);
    
    // Handle invalid ObjectId
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid todo ID'
      });
    }

    res.status(400).json({
      success: false,
      message: 'Failed to delete todo',
      error: error.message
    });
  }
};

// Get todo statistics for user
const getTodoStats = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const stats = await Todo.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          completed: { $sum: { $cond: ['$completed', 1, 0] } },
          pending: { $sum: { $cond: ['$completed', 0, 1] } }
        }
      }
    ]);

    const result = stats.length > 0 ? stats[0] : { total: 0, completed: 0, pending: 0 };
    delete result._id;

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get todo statistics',
      error: error.message
    });
  }
};

module.exports = {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodoStats
};