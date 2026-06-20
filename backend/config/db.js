const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
};

let pool;

async function initializeDatabase() {
  try {
    const dbName = process.env.DB_NAME || 'project_management';
    
    const connection = await mysql.createConnection(dbConfig);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
    await connection.end();

    pool = mysql.createPool({
      ...dbConfig,
      database: dbName,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS \`tasks\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`title\` VARCHAR(255) NOT NULL,
        \`description\` TEXT NOT NULL,
        \`status\` VARCHAR(50) NOT NULL DEFAULT 'Pending',
        \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `;
    await pool.query(createTableQuery);
    console.log(`[Database] Database '${dbName}' and 'tasks' table verified/created successfully.`);
  } catch (error) {
    console.error('[Database Error] Failed to initialize database:', error.message);
    console.error('[Database Info] Please check your MySQL server status and credentials in backend/.env');
    throw error;
  }
}

module.exports = {
  initializeDatabase,
  query: async (sql, params) => {
    if (!pool) {
      throw new Error('Database pool has not been initialized. Call initializeDatabase first.');
    }
    const [results] = await pool.query(sql, params);
    return results;
  }
};
