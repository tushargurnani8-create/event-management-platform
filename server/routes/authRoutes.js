
import express from 'express';

import {
  signup,
  login,
  getMe,
} from '../controllers/authController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// Organization signup
router.post('/signup', signup);

// Organization login
router.post('/login', login);

// Get logged-in organization
router.get('/me', protect, getMe);

export default router;
