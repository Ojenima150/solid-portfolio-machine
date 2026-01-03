import express from 'express';
import Project from '../../models/project.model.js';
const router = express.Router();

router.get('/search', async (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) return res.json({ success: true, results: [] });
  try {
    const results = await Project.searchByName(q);
    res.json({ success: true, results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false });
    res.json({ success: true, project });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

export default router;