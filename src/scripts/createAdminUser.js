import dotenv from 'dotenv';
import pool from '../config/db.js';
import bcrypt from 'bcryptjs';
dotenv.config();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASS = process.env.ADMIN_PASS;

if (!ADMIN_EMAIL || !ADMIN_PASS) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASS in .env');
  process.exit(1);
}

const run = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT DEFAULT 'admin',
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    const hash = await bcrypt.hash(ADMIN_PASS, 10);

    const res = await pool.query(
      `INSERT INTO admin_users(email, password_hash)
       VALUES($1, $2)
       ON CONFLICT (email) DO UPDATE
         SET password_hash = EXCLUDED.password_hash
       RETURNING id`,
      [ADMIN_EMAIL, hash]
    );

    console.log('Admin user created/updated. id=', res.rows[0].id);
    process.exit(0);
  } catch (err) {
    console.error('Error creating admin user:', err);
    process.exit(1);
  }
};

run();