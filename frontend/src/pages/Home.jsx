import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

import TodoInput from '../components/TodoInput';
import TodoList from '../components/TodoList';
import FilterBar from '../components/FilterBar';
import { todoAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Home = ({ darkMode, toggleDarkMode, onStatsUpdate }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingTodoId, setLoadingTodoId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const { user } = useAuth();

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await todoAPI.get('/todos');
      setTodos(response.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch todos');
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (title) => {
    try {
      setLoadingTodoId('adding');
      const response = await todoAPI.post('/todos', { title });
      setTodos(prev => [response.data.data, ...prev]);
      toast.success('Todo added successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add todo');
      console.error('Error adding todo:', error);
    } finally {
      setLoadingTodoId(null);
    }
  };

  const handleUpdateTodo = async (id, updatedTodo) => {
    try {
      setLoadingTodoId(id);
      const response = await todoAPI.put(`/todos/${id}`, updatedTodo);
      setTodos(prev => 
        prev.map(todo => 
          todo._id === id ? response.data.data : todo
        )
      );
      toast.success('Todo updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update todo');
      console.error('Error updating todo:', error);
    } finally {
      setLoadingTodoId(null);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      setLoadingTodoId(id);
      await todoAPI.delete(`/todos/${id}`);
      setTodos(prev => prev.filter(todo => todo._id !== id));
      toast.success('Todo deleted successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete todo');
      console.error('Error deleting todo:', error);
    } finally {
      setLoadingTodoId(null);
    }
  };

  // Filter and search todos
  const filteredTodos = useMemo(() => {
    let filtered = todos;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(todo =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    switch (filter) {
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      case 'pending':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      default:
        break;
    }

    return filtered;
  }, [todos, searchTerm, filter]);

  // Calculate stats
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    
    return { total, completed, pending };
  }, [todos]);

  // Update parent component stats for navbar
  useEffect(() => {
    if (onStatsUpdate) {
      onStatsUpdate(stats);
    }
  }, [stats, onStatsUpdate]);

  return (
    <div className="min-h-screen py-4 sm:py-8 px-3 sm:px-4">
      <div className="max-w-4xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 sm:mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-4">
            Manage your tasks efficiently and stay productive
          </p>
        </motion.div>

        {/* Stats Summary */}
        {!loading && todos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card p-4 sm:p-6 mb-6 sm:mb-8"
          >
            <div className="grid grid-cols-3 sm:grid-cols-3 gap-3 sm:gap-6">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">
                  {stats.total}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Tasks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">
                  {stats.completed}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-orange-600 mb-1">
                  {stats.pending}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Pending</div>
              </div>
            </div>
            {stats.total > 0 && (
              <div className="mt-4 sm:mt-6">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 sm:h-3">
                  <motion.div
                    className="bg-gradient-to-r from-green-500 to-green-600 h-2 sm:h-3 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(stats.completed / stats.total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <div className="text-center mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {Math.round((stats.completed / stats.total) * 100)}% Complete
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Todo Input */}
        <TodoInput 
          onAddTodo={handleAddTodo} 
          loading={loadingTodoId === 'adding'} 
        />

        {/* Filter Bar */}
        <FilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filter={filter}
          setFilter={setFilter}
          stats={stats}
        />

        {/* Todo List */}
        <TodoList
          todos={filteredTodos}
          onUpdateTodo={handleUpdateTodo}
          onDeleteTodo={handleDeleteTodo}
          loading={loading}
          loadingTodoId={loadingTodoId}
        />
      </div>
    </div>
  );
};

export default Home;