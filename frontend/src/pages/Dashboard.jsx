import React, { useState } from 'react';
import TaskCard from '../components/TaskCard';
import TaskFilter from '../components/TaskFilter';
import Spinner from '../components/Spinner';
import EmptyState from '../components/EmptyState';

export default function Dashboard({ tasks, loading, error, onComplete, onDelete, onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'all') return true;
    return task.status === activeFilter;
  });

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div className="page-title">
          <h1>Tasks Dashboard</h1>
          <p>Review, organize, and manage your project goals.</p>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate('add-task')}>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            style={{ marginRight: '6px' }}
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Task
        </button>
      </div>

      {error && (
        <div className="alert-banner error">
          <span>{error}</span>
        </div>
      )}

      <TaskFilter 
        activeFilter={activeFilter} 
        onFilterChange={setActiveFilter} 
        tasks={tasks} 
      />

      {loading ? (
        <Spinner />
      ) : filteredTasks.length === 0 ? (
        <EmptyState 
          message={
            activeFilter === 'all' 
              ? "You don't have any tasks right now. Create a new task to get started!"
              : `There are no tasks with status "${activeFilter}".`
          }
          actionText={activeFilter === 'all' ? "Create a Task" : null}
          onActionClick={() => onNavigate('add-task')}
        />
      ) : (
        <div className="task-grid">
          {filteredTasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onComplete={onComplete} 
              onDelete={onDelete} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
