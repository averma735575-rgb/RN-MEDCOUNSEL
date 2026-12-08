import express from 'express';
import {
  getSettings,
  updateSettings,
  addTestimonial,
} from '../controllers/settingsController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Public route
router.get('/', getSettings);

// Admin routes (protected)
router.put('/', verifyToken, updateSettings);
router.post('/testimonial', verifyToken, addTestimonial);

export default router;
