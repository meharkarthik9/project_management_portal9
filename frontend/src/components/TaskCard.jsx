import React from 'react';

export default function TaskCard({ task, onComplete, onDelete }) {
  const { id, title, description, status, created_at } = task;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const statusKey = status ? status.toLowerCase().replace(' ', '-') : 'pending';
  const cardClass = `task-card ${statusKey}`;
  const badgeClass = `status-badge ${statusKey}`;

  return (
    <article className={cardClass}>
      <div>
        <div className="task-card-header">
          <h3 className="task-card-title">{title}</h3>
          <span className={badgeClass}>{status}</span>
        </div>
        <p className="task-card-description">{description}</p>
      </div>

      <div className="task-card-footer">
        <div className="task-date">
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
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>{formatDate(created_at)}</span>
        </div>
        
        <div className="task-actions">
          {status !== 'Completed' && (
            <button 
              className="btn btn-success"
              onClick={() => onComplete(id)}
              title="Mark as Completed"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="14" 
                height="14" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Complete</span>
            </button>
          )}
          <button 
            className="btn btn-danger"
            onClick={() => onDelete(id)}
            title="Delete Task"
          >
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
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            <span>Delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}
