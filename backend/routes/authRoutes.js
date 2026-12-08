import express from 'express';
import {
  login,
  createAdmin,
  getCurrentAdmin,
} from '../controllers/authController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.post('/create-admin', createAdmin); // Should be protected in production
router.get('/me', verifyToken, getCurrentAdmin);

export default router;
