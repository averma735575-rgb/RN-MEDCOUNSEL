import express from 'express';
import {
  getColleges,
  getCollege,
  createCollege,
  updateCollege,
  deleteCollege,
  compareColleges,
  getFeeStatistics,
} from '../controllers/collegeController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getColleges);
router.get('/stats/fees', getFeeStatistics);
router.post('/compare', compareColleges);
router.get('/:id', getCollege);

// Admin routes (protected)
router.post('/', verifyToken, createCollege);
router.put('/:id', verifyToken, updateCollege);
router.delete('/:id', verifyToken, deleteCollege);

export default router;
