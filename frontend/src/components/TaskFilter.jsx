import React from 'react';

export default function TaskFilter({ activeFilter, onFilterChange, tasks = [] }) {
  const getCount = (filterValue) => {
    if (filterValue === 'all') return tasks.length;
    return tasks.filter(task => task.status === filterValue).length;
  };

  const filters = [
    { id: 'all', label: 'All Tasks', value: 'all' },
    { id: 'pending', label: 'Pending', value: 'Pending' },
    { id: 'inprogress', label: 'In Progress', value: 'In Progress' },
    { id: 'completed', label: 'Completed', value: 'Completed' },
  ];

  return (
    <div className="filter-container">
      {filters.map((f) => {
        const count = getCount(f.value);
        return (
          <button
            key={f.id}
            className={`filter-btn ${activeFilter === f.value ? 'active' : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            <span>{f.label}</span>
            <span className="filter-count">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
