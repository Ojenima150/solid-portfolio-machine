import express from 'express';
import pool from '../config/db.js';
import archiver from 'archiver';
import fs from 'fs';
import path from 'path';

const router = express.Router();

/* ====1.============= EXPERIENCE ================= */
router.get('/experience', async (_, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM experience ORDER BY id DESC'
  );
  res.json(rows);
});

/* ===2.============== SKILLS ================= */
router.get('/skill', async (_, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM skills ORDER BY id DESC'
  );
  res.json(rows);
});

/* ===3.============== CORE SKILLS ================= */
router.get('/core-skills', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM core_skills ORDER BY id DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load core skills' });
  }
});

/* =====4.============ PORTFOLIO add PROJECTS ================= */
router.get('/projects', async (_, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM projects ORDER BY id DESC'
  );
  res.json(rows);
});

/* =====5.============ CERTIFICATES ================= */

router.get('/certificates', async (_, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM certificates ORDER BY id DESC'
  );
  res.json(rows);
});






/* ======6. =========== downloadproject ================= */
/* ALL uploaded hire projects */

// SEARCH projects (MUST be before :id)
router.get('/downprjet/search', async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.json({ success: true, projects: [] });
  }

  const { rows } = await pool.query(
    `SELECT id, project_name
     FROM downprjet
     WHERE project_name ILIKE $1
     ORDER BY created_at DESC
     LIMIT 5`,
    [`%${q}%`]
  );

  res.json({ success: true, projects: rows });
});


// ALL projects
router.get('/downprjet', async (_, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM downprjet ORDER BY id DESC'
  );
  res.json({ success: true, projects: rows });
});


// SINGLE project
router.get('/downprjet/:id', async (req, res) => {
  const { id } = req.params;

  const q = await pool.query(
    'SELECT * FROM downprjet WHERE id = $1',
    [id]
  );

  if (!q.rows.length) {
    return res.status(404).json({ success: false });
  }

  res.json({ success: true, project: q.rows[0] });
});



// ======== ===DOWNLOAD project as ZIP (max 2 times)
router.get('/downprjet/:id/download', async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Get project
    const q = await pool.query(
      'SELECT folder_path, download_count FROM downprjet WHERE id = $1',
      [id]
    );

    if (!q.rows.length) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const { folder_path, download_count } = q.rows[0];

    // 2. Check download limit
    if (download_count >= 2) {
      return res.status(403).json({
        error: 'Download limit reached. Please contact support.'
      });
    }

    // const folderPath = path.join('uploads', 'workfolders', folder_path);

    const folderPath = path.join(
      process.cwd(),
      'uploads',
      'workfolders',
      folder_path
    );

     console.log('DOWNLOAD PATH:', folderPath);

    if (!fs.existsSync(folderPath)) {
      return res.status(404).json({ error: 'Project folder missing' });
    }

    // 3. Increment download count
    await pool.query(
      'UPDATE downprjet SET download_count = download_count + 1 WHERE id = $1',
      [id]
    );

    // 4. Send ZIP
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${folder_path}.zip`
    );
    res.setHeader('Content-Type', 'application/zip');

    const archive = archiver('zip', { zlib: { level: 9 } });
    archive.pipe(res);
    archive.directory(folderPath, false);
    archive.finalize();

  } catch (err) {
    console.error('DOWNLOAD ERROR:', err);
    res.status(500).json({ error: 'Server error' });
  }
});












// ============ home hero ====================

// =============== GET HERO
router.get('/hero', async (req, res) => {
  const q = await pool.query('SELECT * FROM hero LIMIT 1');
  res.json(q.rows[0]);
});





//==============  GET ABOUT
router.get('/about', async (req, res) => {
  const q = await pool.query('SELECT * FROM about LIMIT 1');
  res.json(q.rows[0]);
});

;

// ================= Contact Us Messages =================
// GET contact messages
router.get('/contact', async (req, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM contacts ORDER BY created_at DESC'
  );
  res.json(rows);
});

















export default router;





















// import express from 'express';

// const router = express.Router();

// router.get('/experience', async (_, res) => {
//   const { rows } = await pool.query('SELECT * FROM experience ORDER BY id DESC');
//   res.json(rows);
// });

// router.get('/skills', async (_, res) => {
//   const { rows } = await pool.query('SELECT * FROM skills');
//   res.json(rows);
// });

// router.get('/core-skills', async (_, res) => {
//   const { rows } = await pool.query('SELECT * FROM core_skills');
//   res.json(rows);
// });

// router.get('/projects', async (_, res) => {
//   const { rows } = await pool.query('SELECT * FROM projects');
//   res.json(rows);
// });

// router.get('/certificates', async (_, res) => {
//   const { rows } = await pool.query('SELECT * FROM certificates');
//   res.json(rows);
// });

// export default router;
