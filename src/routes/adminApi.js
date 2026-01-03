import express from 'express';
import pool from '../config/db.js';
import { upload } from '../config/multer.js';
import { uploadFolder } from '../middleware/uploadFolder.js';


const router = express.Router();

// protect admin routes
function isAdmin(req, res, next) {
  if (!req.session?.isAdmin) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

/* ===1.============== Work EXPERIENCE ================= */
router.post('/experience', isAdmin, async (req, res) => {
  const { title, company, start, end, desc } = req.body;
  await pool.query(
    `INSERT INTO experience (title, company, start_date, end_date, description)
     VALUES ($1,$2,$3,$4,$5)`,
    [title, company, start, end, desc]
  );
  res.json({ success: true });
});

/* ====2.============= ADD SKILL ================= */
router.post('/skill', async (req, res) => {
  const { name } = req.body;

  await pool.query(
    'INSERT INTO skills (name) VALUES ($1)',
    [name]
  );

  res.json({ success: true });
});

/* =====3.============ ADD CORE SKILL ================= */
router.post('/core-skills', async (req, res) => {
  const { category, items } = req.body;

  await pool.query(
    'INSERT INTO core_skills (category, items) VALUES ($1, $2)',
    [category, items]
  );

  res.json({ success: true });
});

/* =======4.========== CORE SKILL ================= */
router.post('/core-skills', async (req, res) => {
  const { category, items } = req.body;

  if (!category || !items) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  await pool.query(
    'INSERT INTO core_skills (category, items) VALUES ($1, $2)',
    [category, items]
  );

  res.json({ success: true });
});


/* ======5=========== PROJECT ================= */
router.post('/project', isAdmin, async (req, res) => {
  const { title, desc, github, live } = req.body;
  await pool.query(
    `INSERT INTO projects (title, description, github, live_link)
     VALUES ($1,$2,$3,$4)`,
    [title, desc, github, live]
  );
  res.json({ success: true });
});

/* ======6. =========== CERTIFICATE ================= */

router.post('/certificate', isAdmin, upload.single('image'), async (req, res) => {
  const { title, institution, type, end_date, link } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!title || !institution || !image) {
    return res.status(400).json({ error: 'Title, institution, and image are required' });
  }

  await pool.query(
    `INSERT INTO certificates (image, institution, title, type, end_date, link)
     VALUES ($1,$2,$3,$4,$5,$6)`,
    [image, institution, title, type, end_date, link]
  );

  res.json({ success: true });
});

// =====7. ============ downloadproject  of clicnt work ================= */

router.post('/downprjet', isAdmin, uploadFolder.array('files'), async (req, res) => {
  try {
    console.log('BODY:', req.body);
    console.log('FILES:', req.files?.length);

    const { projectName, hireName, hireEmail } = req.body;

    if (!projectName || !hireName || !hireEmail || !req.files?.length) {
      return res.status(400).json({ error: 'All fields required' });
    }

    // const folderPath = projectName.replace(/\s+/g, '_');
    const folderPath = `${Date.now()}_${projectName.replace(/\s+/g, '_')}`;


    await pool.query(
      `INSERT INTO downprjet (project_name, hire_name, hire_email, folder_path)
       VALUES ($1, $2, $3, $4)`,
      [projectName, hireName, hireEmail, folderPath]
    );

    res.json({ success: true, message: 'Project uploaded successfully' });

  } catch (err) {
    console.error('UPLOAD ERROR:', err);
    res.status(500).json({ error: 'Database error' });
  }
});


// ================image upload test

  router.post(
    '/hero-image',
    upload.single('heroImage'),
    async (req, res) => {

      console.log('HERO FILE:', req.file); // 👈 ADD THIS

      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const imageUrl = `/uploads/${req.file.filename}`;

      await pool.query(
        'UPDATE hero SET image_url=$1 WHERE id=1',
        [imageUrl]
      );

      res.json({ success: true, image_url: imageUrl });
    }
  );


// ==================== Home Hero text ====================// ============== UPDATE HERO TEXT
// router.post('/hero', async (req, res) => {

//     console.log('HERO BODY:', req.body); 

//     const { heading, subheading, description } = req.body;

//   await pool.query(
//     `UPDATE hero
//      SET heading=$1, subheading=$2, description=$3
//      WHERE id=1`,
//     [heading, subheading, description]
//   );

//   res.json({ success: true });
// });


router.post('/hero', isAdmin, async (req, res) => {
  const { heading, subheading, description } = req.body;

  await pool.query(
    `UPDATE hero
     SET heading=$1, subheading=$2, description=$3
     WHERE id=1`,
    [heading, subheading, description]
  );

  res.json({ success: true });
});





// ============== UPDATE ABOUT
router.post('/about', async (req, res) => {
  const { content } = req.body;

  await pool.query(
    `UPDATE about SET content=$1 WHERE id=1`,
    [content]
  );

  res.json({ success: true });
});










                     // ========= HANDLE DELETE AND UPDATE ROUTES ========== // 


// =========== here handle delete and update routes for admin api as needed ================

// ============ skill====================
router.delete('/skill/:id', isAdmin, async (req, res) => {
  await pool.query('DELETE FROM skills WHERE id=$1', [req.params.id]);
  res.json({ success: true });
});

// ======= core skills
router.delete('/core-skills/:id', isAdmin, async (req, res) => {
  await pool.query('DELETE FROM core_skills WHERE id=$1', [req.params.id]);
  res.json({ success: true });
});

// ===== UPDATE CORE SKILL
router.put('/core-skills/:id', isAdmin, async (req, res) => {
  const { category, items } = req.body;

  await pool.query(
    `UPDATE core_skills
     SET category=$1, items=$2
     WHERE id=$3`,
    [category, items, req.params.id]
  );

  res.json({ success: true });
});

// ===== experience
  router.delete('/experience/:id', isAdmin, async (req, res) => {
    await pool.query('DELETE FROM experience WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  });

// ===== UPDATE EXPERIENCE
router.put('/experience/:id', isAdmin, async (req, res) => {
  const { title, company, start_date, end_date, description } = req.body;

  await pool.query(
    `UPDATE experience
     SET title=$1,
         company=$2,
         start_date=$3,
         end_date=$4,
         description=$5
     WHERE id=$6`,
    [title, company, start_date, end_date, description, req.params.id]
  );

  res.json({ success: true });
});

// ======= project
router.delete('/project/:id', isAdmin, async (req, res) => {
  await pool.query('DELETE FROM projects WHERE id=$1', [req.params.id]);
  res.json({ success: true });
});


// ===== UPDATE PROJECT
router.put('/project/:id', isAdmin, async (req, res) => {
  const { title, description, github, live_link } = req.body;

  await pool.query(
    `UPDATE projects
     SET title=$1,
         description=$2,
         github=$3,
         live_link=$4
     WHERE id=$5`,
    [title, description, github, live_link, req.params.id]
  );

  res.json({ success: true });
});


// ================== start certificates crud of all
// ===== DELETE CERTIFICATE
router.delete('/certificates/:id', isAdmin, async (req, res) => {
  await pool.query(
    'DELETE FROM certificates WHERE id=$1',
    [req.params.id]
  );
  res.json({ success: true });
});


// ===== UPDATE CERTIFICATE (text fields only)
router.put('/certificates/:id', isAdmin, async (req, res) => {
  const { title, institution, type, end_date, link } = req.body;

  await pool.query(
    `UPDATE certificates
     SET title=$1,
         institution=$2,
         type=$3,
         end_date=$4,
         link=$5
     WHERE id=$6`,
    [title, institution, type, end_date, link, req.params.id]
  );

  res.json({ success: true });
});

// ================== end certificates crud of all

// ========== ratings delete of all

router.delete('/ratings/:id', isAdmin, async (req, res) => {
  const id = Number(req.params.id);

  if (!id) {
    return res.status(400).json({ error: 'Invalid rating ID' });
  }

  await pool.query('DELETE FROM ratings WHERE id=$1', [id]);
  res.json({ success: true });
});


// ============= ============== download project
// DELETE download project (ADMIN ONLY)
router.delete('/downprjet/:id', isAdmin, async (req, res) => {
  const id = Number(req.params.id);

  if (!id) {
    return res.status(400).json({ error: 'Invalid project ID' });
  }

  await pool.query(
    'DELETE FROM downprjet WHERE id=$1',
    [id]
  );

  res.json({ success: true });
});



// contect us messages delete route

// ================== DELETE CONTACT MESSAGE (ADMIN ONLY)
router.delete('/contact/:id', isAdmin, async (req, res) => {
  const id = Number(req.params.id);

  if (!id) {
    return res.status(400).json({ error: 'Invalid contact ID' });
  }

  await pool.query(
    'DELETE FROM contacts WHERE id = $1',
    [id]
  );

  res.json({ success: true });
});




















// =========== ADD UPDATE ROUTES =================

// skill
router.put('/skill/:id', isAdmin, async (req, res) => {
  await pool.query(
    'UPDATE skills SET name=$1 WHERE id=$2',
    [req.body.name, req.params.id]
  );
  res.json({ success: true });
});
// experience
router.put('/experience/:id', isAdmin, async (req, res) => {
  const { title, company, start, end, desc } = req.body;

  await pool.query(
    `UPDATE experience
     SET title=$1, company=$2, start_date=$3, end_date=$4, description=$5
     WHERE id=$6`,
    [title, company, start, end, desc, req.params.id]
  );

  res.json({ success: true });
});



export default router;
