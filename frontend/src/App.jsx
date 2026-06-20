import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import { api } from './services/api';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getTasks();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Could not retrieve tasks. Please verify that the backend server is running and MySQL is active.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const showToast = (message) => {
    setSuccessMessage(message);
    const timer = setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
    return () => clearTimeout(timer);
  };

  const handleCreateTask = async (taskData) => {
    setError(null);
    try {
      const newTask = await api.createTask(taskData);
      setTasks((prev) => [newTask, ...prev]);
      setCurrentView('dashboard');
      showToast('Task created successfully!');
    } catch (err) {
      console.error('Error creating task:', err);
      setError('Failed to create the task. Please verify backend server state.');
    }
  };

  const handleCompleteTask = async (id) => {
    setError(null);
    try {
      await api.updateTaskStatus(id, 'Completed');
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: 'Completed' } : t))
      );
      showToast('Task marked as completed!');
    } catch (err) {
      console.error('Error updating task status:', err);
      setError('Failed to mark task as completed.');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    setError(null);
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      showToast('Task deleted successfully!');
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete the task.');
    }
  };

  return (
    <div className="app-container">
      <Navbar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />

      <main className="main-content">
        {successMessage && (
          <div className="alert-banner success">
            <span>{successMessage}</span>
            <button 
              onClick={() => setSuccessMessage(null)}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'inherit', 
                cursor: 'pointer', 
                fontSize: '1.2rem',
                lineHeight: 1
              }}
            >
              &times;
            </button>
          </div>
        )}

        {currentView === 'dashboard' ? (
          <Dashboard 
            tasks={tasks}
            loading={loading}
            error={error}
            onComplete={handleCompleteTask}
            onDelete={handleDeleteTask}
            onNavigate={setCurrentView}
          />
        ) : (
          <AddTask 
            onSubmit={handleCreateTask}
            onCancel={() => setCurrentView('dashboard')}
          />
        )}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} ProManage Dashboard. All rights reserved.</p>
      </footer>
    </div>
  );
}
