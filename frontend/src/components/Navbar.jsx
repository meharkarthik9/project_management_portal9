import React from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ currentView, onViewChange, theme, toggleTheme }) {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <div 
          className="navbar-brand" 
          onClick={() => onViewChange('dashboard')} 
          style={{ cursor: 'pointer' }}
        >
          <div className="navbar-logo-icon">P</div>
          <span>ProManage</span>
        </div>
        <nav className="navbar-nav">
          <button 
            className={`navbar-link ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => onViewChange('dashboard')}
            style={{ background: 'none', border: 'none', fontInherit: 'true' }}
          >
            Dashboard
          </button>
          <button 
            className={`navbar-link ${currentView === 'add-task' ? 'active' : ''}`}
            onClick={() => onViewChange('add-task')}
            style={{ background: 'none', border: 'none', fontInherit: 'true' }}
          >
            Add Task
          </button>
        </nav>
        <div className="navbar-actions">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </header>
  );
}
