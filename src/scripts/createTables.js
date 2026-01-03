import pool from '../config/db.js';

const run = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        project_name TEXT,
        hire_name TEXT,
        hire_email TEXT,
        files JSONB,
        created_at TIMESTAMP DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS contacts (
        id SERIAL PRIMARY KEY,
        name TEXT,
        email TEXT,
        message TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
      -- other tables omitted but add if needed
    `);
    console.log('Tables created');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();