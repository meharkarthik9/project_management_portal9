const db = require('../config/db');

const Task = {
  getAll: async () => {
    return await db.query('SELECT * FROM tasks ORDER BY created_at DESC');
  },
  
  getById: async (id) => {
    const results = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    return results.length > 0 ? results[0] : null;
  },

  create: async (taskData) => {
    const { title, description, status } = taskData;
    const result = await db.query(
      'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
      [title, description, status || 'Pending']
    );
    return { id: result.insertId, ...taskData, created_at: new Date() };
  },

  updateStatus: async (id, status) => {
    await db.query('UPDATE tasks SET status = ? WHERE id = ?', [status, id]);
    return { id, status };
  },

  delete: async (id) => {
    await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    return { id };
  }
};

module.exports = Task;
