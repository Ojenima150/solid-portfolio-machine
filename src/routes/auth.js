import express from 'express';
import AuthController from '../controllers/authController.js';

const router = express.Router();

// Route for user registration
router.post('/register', (req, res, next) => AuthController.register(req, res, next));

// Route for user login
router.post('/login', (req, res, next) => AuthController.login(req, res, next));

// Route for user logout
router.post('/logout', (req, res, next) => AuthController.logout(req, res, next));

export default router;