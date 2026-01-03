import express from 'express';
import pool from '../config/db.js';
import { upload } from '../config/multer.js';

import { isAdmin } from './middlewares.js';

const router = express.Router();

router.post('/', isAdmin, upload.single('image'), async (req, res) => {
  const { title, institution, type, end_date, link } = req.body;
  const image = req.file?.filename;

  if (!title || !institution || !image) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  await pool.query(
    `INSERT INTO certificates (image, institution, title, type, end_date, link)
     VALUES ($1,$2,$3,$4,$5,$6)`,
    [image, institution, title, type, end_date, link]
  );

  res.json({ success: true });
});

export default router;
