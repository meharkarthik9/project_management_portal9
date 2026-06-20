import React, { useState } from 'react';

export default function AddTask({ onSubmit, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Task Title is required.';
    }
    if (description.trim().length < 20) {
      newErrors.description = `Description must be at least 20 characters (current: ${description.trim().length}).`;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (isSubmitted) {
      if (e.target.value.trim()) {
        setErrors(prev => ({ ...prev, title: null }));
      } else {
        setErrors(prev => ({ ...prev, title: 'Task Title is required.' }));
      }
    }
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
    if (isSubmitted) {
      if (e.target.value.trim().length >= 20) {
        setErrors(prev => ({ ...prev, description: null }));
      } else {
        setErrors(prev => ({ ...prev, description: `Description must be at least 20 characters (current: ${e.target.value.trim().length}).` }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    if (validate()) {
      onSubmit({
        title: title.trim(),
        description: description.trim(),
        status
      });
    }
  };

  const descLength = description.trim().length;

  return (
    <div className="add-task-page">
      <div className="page-header" style={{ maxWidth: '600px', margin: '0 auto 1.5rem auto' }}>
        <div className="page-title">
          <h1>Add New Task</h1>
          <p>Create a task to assign and track its progress.</p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="task-title">Task Title</label>
            <input
              type="text"
              id="task-title"
              className={`form-control ${errors.title ? 'invalid' : ''}`}
              placeholder="e.g. Build Login Page"
              value={title}
              onChange={handleTitleChange}
            />
            {errors.title && (
              <span className="error-message">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="14" 
                  height="14" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {errors.title}
              </span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-desc">Description</label>
            <textarea
              id="task-desc"
              rows="5"
              className={`form-control ${errors.description ? 'invalid' : ''}`}
              placeholder="Provide a detailed description of what needs to be done..."
              value={description}
              onChange={handleDescriptionChange}
            ></textarea>
            
            <div className="form-hint">
              <span className="error-message" style={{ margin: 0 }}>
                {errors.description && (
                  <>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      style={{ marginRight: '4px' }}
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {errors.description}
                  </>
                )}
              </span>
              <span style={{ color: descLength >= 20 ? 'var(--completed-text)' : 'var(--text-muted)', fontWeight: 500 }}>
                {descLength} / 20 characters minimum
              </span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-status">Status</label>
            <select
              id="task-status"
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
            </select>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn"
              onClick={onCancel}
              style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
