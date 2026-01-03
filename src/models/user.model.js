import pool from '../config/db.js';
import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

const findByEmail = async (email) => {
  const res = await pool.query('SELECT * FROM users WHERE email = $1 LIMIT 1', [email]);
  return res.rows[0] || null;
};

const findByUsername = async (username) => {
  const res = await pool.query('SELECT * FROM users WHERE username = $1 LIMIT 1', [username]);
  return res.rows[0] || null;
};

const createUser = async ({ username, email, password }) => {
  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const res = await pool.query(
    `INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *`,
    [username, email, hashed]
  );
  return res.rows[0];
};

const comparePassword = async (plain, hash) => {
  return bcrypt.compare(plain, hash);
};

export default {
  findByEmail,
  findByUsername,
  createUser,
  comparePassword
};