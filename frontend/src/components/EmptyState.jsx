import React from 'react';

export default function EmptyState({ message, actionText, onActionClick }) {
  return (
    <div className="empty-state">
      <svg 
        className="empty-state-illustration" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
      <h3>No Tasks Found</h3>
      <p>{message || "It looks like you don't have any tasks in this view."}</p>
      {actionText && (
        <button className="btn btn-primary" onClick={onActionClick}>
          {actionText}
        </button>
      )}
    </div>
  );
}
