import express from 'express';
import pool from '../config/db.js';
import bcrypt from 'bcryptjs';
const router = express.Router();

router.get('/login', (req, res) => {
  res.render('pages/Admin/loginadmin', { error: null });
});

router.post('/login', async (req, res) => {
  const body = req.body || {};
  const email = String(body.email || '').trim();
  const password = String(body.password || '');

  if (!email || !password) {
    return res.status(400).render('pages/Admin/loginadmin', { error: 'Email and password are required' });
  }

  // 1) Environment credentials (permanent)
  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASS) {
    req.session.isAdmin = true;
    req.session.adminEmail = email;
    return res.redirect('/admin');
  }

  // 2) Fallback: admin_users table (if you seeded it)
  try {
    const q = await pool.query('SELECT password_hash FROM admin_users WHERE email = $1 LIMIT 1', [email]);
    if (q.rows[0]) {
      const ok = await bcrypt.compare(password, q.rows[0].password_hash);
      if (ok) {
        req.session.isAdmin = true;
        req.session.adminEmail = email;
        return res.redirect('/admin');
      }
    }
  } catch (err) {
    console.error('Admin login DB check failed', err);
  }

  return res.status(401).render('pages/Admin/loginadmin', { error: 'Invalid credentials' });
});

router.get('/', (req, res) => {
  if (!req.session?.isAdmin) return res.redirect('/admin/login');
  res.render('pages/Admin/admin', { adminEmail: req.session.adminEmail });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

// quick GET logout so anchor links can work (calls same destroy logic)
router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});












export default router;