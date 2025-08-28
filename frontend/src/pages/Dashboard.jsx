import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Check, 
  X, 
  Save, 
  LogOut, 
  User,
  CheckCircle,
  Circle,
  Loader2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/todos');
      setTodos(response.data.data || []);
    } catch (error) {
      console.error('Error fetching todos:', error);
      toast.error('Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      setActionLoading('adding');
      const response = await axios.post('/api/todos', {
        title: newTodo.trim()
      });
      setTodos(prev => [response.data.data, ...prev]);
      setNewTodo('');
      toast.success('Todo added successfully!');
    } catch (error) {
      console.error('Error adding todo:', error);
      toast.error('Failed to add todo');
    } finally {
      setActionLoading(null);
    }
  };

  const handleToggleComplete = async (id, completed) => {
    try {
      setActionLoading(id);
      const todo = todos.find(t => t._id === id);
      const response = await axios.put(`/api/todos/${id}`, {
        title: todo.title,
        completed: !completed
      });
      setTodos(prev => prev.map(t => 
        t._id === id ? response.data.data : t
      ));
      toast.success(`Todo marked as ${!completed ? 'completed' : 'pending'}`);
    } catch (error) {
      console.error('Error updating todo:', error);
      toast.error('Failed to update todo');
    } finally {
      setActionLoading(null);
    }
  };

  const handleStartEdit = (id, title) => {
    setEditingId(id);
    setEditingText(title);
  };

  const handleSaveEdit = async (id) => {
    if (!editingText.trim()) return;

    try {
      setActionLoading(id);
      const todo = todos.find(t => t._id === id);
      const response = await axios.put(`/api/todos/${id}`, {
        title: editingText.t