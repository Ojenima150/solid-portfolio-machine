import express from 'express';
import { home, contact } from '../controllers/indexController.js';

let router = express.Router();

router.get('/', home);
router.get('/contact', contact);

export default router;