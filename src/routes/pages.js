import express from 'express';
import pool from '../config/db.js';   // 🔴 THIS LINE WAS MISSING



const router = express.Router();

// router.get('/', (req, res) => res.render('pages/home'));

// router.get('/', async (req, res) => {
//   try {
//     const heroQ = await pool.query('SELECT * FROM hero LIMIT 1');
//     const aboutQ = await pool.query('SELECT * FROM about LIMIT 1');

//     res.render('pages/home', {
//       hero: heroQ.rows[0] || {},
//       about: aboutQ.rows[0] || {}
//     });
//   } catch (err) {
//     console.error('Home load error:', err);
//     res.render('pages/home', {
//       hero: {},
//       about: {}
//     });
//   }
// });



router.get('/', async (req, res) => {
  try {
    const heroQ = await pool.query('SELECT * FROM hero LIMIT 1');
    const aboutQ = await pool.query('SELECT * FROM about LIMIT 1');

    res.render('pages/home', {
      hero: heroQ.rows[0] || {},
      about: aboutQ.rows[0] || {}
    });
  } catch (err) {
    console.error('Home load error:', err);
    res.render('pages/home', {
      hero: {},
      about: {}
    });
  }
});



router.get('/contact', (req, res) => res.render('pages/contact'));
router.get('/projects', (req, res) => res.render('pages/lives/projects'));
router.get('/certificate', (req, res) => res.render('pages/lives/certificate'));
router.get('/experience', (req, res) => res.render('pages/lives/Experience'));
router.get('/rate', (req, res) => res.render('pages/lives/rate'));
router.get('/skill', (req, res) => res.render('pages/lives/skill'));
router.get('/success', (req, res) => res.render('pages/success'));

// Correct route (preferred)
router.get('/downloadproject', (req, res) => res.render('pages/lives/downloadproject'));
// Alias for backward-compatibility (old misspelling)
router.get('/downloadprojct', (req, res) => res.render('pages/lives/downloadproject'));

// If you want an /ads page, add it and create the view file
// router.get('/ads', (req, res) => res.render('pages/lives/ads'));

// data entering and data science page
router.get('/dataScience', (req, res) =>  res.render('pages/lives/dataScience'));

// refer page for project downloads
router.get('/downprjet/:id/refer', (req, res) => {
  res.render('pages/lives/refer', {
    projectId: req.params.id
  });
});


export default router;