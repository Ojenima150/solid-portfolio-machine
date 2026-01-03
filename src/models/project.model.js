import pool from '../config/db.js';

const findById = async (id) => {
  const r = await pool.query('SELECT * FROM projects WHERE id=$1 LIMIT 1', [id]);
  return r.rows[0] || null;
};

const searchByName = async (q) => {
  const r = await pool.query(
    `SELECT id, project_name, hire_name FROM projects WHERE project_name ILIKE $1 OR hire_name ILIKE $1 LIMIT 20`,
    [`%${q}%`]
  );
  return r.rows;
};

const create = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT,
        email TEXT UNIQUE,
        password TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        project_name TEXT,
        hire_name TEXT,
        hire_email TEXT,
        files jsonb, -- store file list / metadata
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS certificates (
        id SERIAL PRIMARY KEY,
        name_school TEXT,
        title TEXT,
        type_of_certificate TEXT,
        end_date DATE,
        certificate_link TEXT,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS skills (
        id SERIAL PRIMARY KEY,
        category TEXT,
        items TEXT[],
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS experiences (
        id SERIAL PRIMARY KEY,
        title TEXT,
        company TEXT,
        start_date TEXT,
        end_date TEXT,
        description TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS ratings (
        id SERIAL PRIMARY KEY,
        name TEXT,
        rating INTEGER,
        reference TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS contacts (
        id SERIAL PRIMARY KEY,
        name TEXT,
        email TEXT,
        message TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('Tables created/verified.');
    process.exit(0);
  } catch (err) {
    console.error('Error creating tables', err);
    process.exit(1);
  }
};

export default { findById, searchByName };