import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import StudentEnquiry from '../models/StudentEnquiry.js';

const router = express.Router();

// Dashboard stats
router.get('/dashboard', verifyToken, async (req, res) => {
  try {
    const totalEnquiries = await StudentEnquiry.countDocuments();
    const newEnquiries = await StudentEnquiry.countDocuments({ status: 'New' });
    const contacted = await StudentEnquiry.countDocuments({ status: 'Contacted' });
    const followUp = await StudentEnquiry.countDocuments({ status: 'Follow-up' });
    const converted = await StudentEnquiry.countDocuments({ status: 'Converted' });
    const ugEnquiries = await StudentEnquiry.countDocuments({ examType: 'NEET UG' });
    const pgEnquiries = await StudentEnquiry.countDocuments({ examType: 'NEET PG' });

    // Recent enquiries
    const recentEnquiries = await StudentEnquiry.find({})
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      stats: {
        totalEnquiries,
        newEnquiries,
        contacted,
        followUp,
        converted,
        ugEnquiries,
        pgEnquiries,
      },
      recentEnquiries,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
