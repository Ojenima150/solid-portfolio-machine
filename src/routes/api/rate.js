import express from 'express';
import pool from '../../config/db.js';

const router = express.Router();

/* Save or post rating */
router.post('/', async (req, res) => {
  const { name, rating, reference } = req.body;

  if (!name || !rating || !reference) {
    return res.status(400).json({ success: false });
  }

  try {
    await pool.query(
      'INSERT INTO ratings (name, rating, reference) VALUES ($1, $2, $3)',
      [name, rating, reference]
    );

    res.json({ success: true });
  } catch (err) {
    console.error('Rating save failed:', err);
    res.status(500).json({ success: false });
  }
});

/* Get ratings */
// router.get('/', async (req, res) => {
//   try {
//     const { rows } = await pool.query(
//       'SELECT name, rating, reference FROM ratings ORDER BY created_at DESC'
//     );
//     res.json(rows);
//   } catch (err) {
//     console.error('Rating fetch failed:', err);
//     res.status(500).json([]);
//   }
// });

router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, name, rating, reference FROM ratings ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error('Rating fetch failed:', err);
    res.status(500).json([]);
  }
});




export default router;
