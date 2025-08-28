import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Edit2, Trash2, Save, X, Loader2 } from 'lucide-react';

const TodoItem = ({ todo, onUpdateTodo, onDeleteTodo, loading }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleToggleComplete = async () => {
    await onUpdateTodo(todo._id, { ...todo, completed: !todo.completed });
  };

  const handleSaveEdit = async () => {
    if (editTitle.trim() && editTitle !== todo.title) {
      await onUpdateTodo(todo._id, { ...todo, title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      await onDeleteTodo(todo._id);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="card p-3 sm:p-4 mb-2 sm:mb-3 hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-start sm:items-center gap-3 sm:gap-4">
        {/* Checkbox */}
        <motion.button
          onClick={handleToggleComplete}
          disabled={loading}
          className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 flex-shrink-0 mt-0.5 sm:mt-0 ${
            todo.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 dark:border-gray-600 hover:border-green-500'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {todo.completed && <Check className="w-3 h-3 sm:w-4 sm:h-4" />}
        </motion.button>

        {/* Todo Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit()}
              className="input-field py-2 text-sm sm:text-base"
              autoFocus
            />
          ) : (
            <div>
              <span
                className={`text-sm sm:text-lg transition-colors duration-200 break-words ${
                  todo.completed
                    ? 'line-through text-gray-500 dark:text-gray-400'
                    : 'text-gray-800 dark:text-gray-200'
                }`}
              >
                {todo.title}
              </span>
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                  <span>Created: {new Date(todo.createdAt).toLocaleDateString()}</span>
                  {todo.updatedAt !== todo.createdAt && (
                    <span className="sm:ml-2">
                      <span className="hidden sm:inline">•</span> Updated: {new Date(todo.updatedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          {loading ? (
            <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin text-gray-400" />
          ) : isEditing ? (
            <>
              <motion.button
                onClick={handleSaveEdit}
                className="p-1.5 sm:p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Save className="w-3 h-3 sm:w-4 sm:h-4" />
              </motion.button>
              <motion.button
                onClick={handleCancelEdit}
                className="p-1.5 sm:p-2 text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-3 h-3 sm:w-4 sm:h-4" />
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                onClick={() => setIsEditing(true)}
                className="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
              </motion.button>
              <motion.button
                onClick={handleDelete}
                className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
              </motion.button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TodoItem;