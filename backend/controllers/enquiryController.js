import StudentEnquiry from '../models/StudentEnquiry.js';

// Create enquiry
export const createEnquiry = async (req, res) => {
  try {
    const enquiry = new StudentEnquiry(req.body);
    await enquiry.save();

    res.status(201).json({
      message: 'Enquiry submitted successfully',
      enquiryId: enquiry._id,
      referenceNumber: enquiry._id.toString().slice(-8).toUpperCase(),
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get all enquiries (admin)
export const getAllEnquiries = async (req, res) => {
  try {
    const { status, course, category, state, budget, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (status) filter.status = status;
    if (course) filter.course = course;
    if (category) filter.category = category;
    if (state) filter.state = state;
    if (budget) filter.budget = budget;

    const skip = (page - 1) * limit;
    const enquiries = await StudentEnquiry.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await StudentEnquiry.countDocuments(filter);

    res.json({
      enquiries,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single enquiry
export const getEnquiry = async (req, res) => {
  try {
    const enquiry = await StudentEnquiry.findById(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    res.json(enquiry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update enquiry status and notes
export const updateEnquiry = async (req, res) => {
  try {
    const { status, adminNotes, followUpDate } = req.body;

    const enquiry = await StudentEnquiry.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes, followUpDate, updatedAt: Date.now() },
      { new: true }
    );

    if (!enquiry) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }

    res.json({ message: 'Enquiry updated', enquiry });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get statistics
export const getStatistics = async (req, res) => {
  try {
    const totalEnquiries = await StudentEnquiry.countDocuments();
    const newEnquiries = await StudentEnquiry.countDocuments({ status: 'New' });
    const contacted = await StudentEnquiry.countDocuments({ status: 'Contacted' });
    const converted = await StudentEnquiry.countDocuments({ status: 'Converted' });

    const ugEnquiries = await StudentEnquiry.countDocuments({ examType: 'NEET UG' });
    const pgEnquiries = await StudentEnquiry.countDocuments({ examType: 'NEET PG' });

    res.json({
      totalEnquiries,
      newEnquiries,
      contacted,
      converted,
      ugEnquiries,
      pgEnquiries,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Export enquiries
export const exportEnquiries = async (req, res) => {
  try {
    const enquiries = await StudentEnquiry.find({}).lean();

    // Convert to CSV
    const headers = Object.keys(enquiries[0] || {});
    const csv = [
      headers.join(','),
      ...enquiries.map(e => headers.map(h => JSON.stringify(e[h] ?? '')).join(','))
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=enquiries.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
