import express from 'express';
import UserController from '../controllers/userController.js';

const router = express.Router();

// Route to get user profile
router.get('/:id', (req, res, next) => UserController.getUserProfile(req, res, next));

// Route to update user profile
router.put('/:id', (req, res, next) => UserController.updateUserProfile(req, res, next));

// Route to delete user
router.delete('/:id', (req, res, next) => UserController.deleteUser(req, res, next));

export default router;
