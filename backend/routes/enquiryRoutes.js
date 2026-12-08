import express from 'express';
import {
  createEnquiry,
  getAllEnquiries,
  getEnquiry,
  updateEnquiry,
  getStatistics,
  exportEnquiries,
} from '../controllers/enquiryController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Public route
router.post('/', createEnquiry);

// Admin routes (protected)
router.get('/', verifyToken, getAllEnquiries);
router.get('/stats', verifyToken, getStatistics);
router.get('/export', verifyToken, exportEnquiries);
router.get('/:id', verifyToken, getEnquiry);
router.put('/:id', verifyToken, updateEnquiry);

export default router;
