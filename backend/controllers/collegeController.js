import College from '../models/College.js';

// Get all colleges with filters
export const getColleges = async (req, res) => {
  try {
    const { state, city, course, collegeType, page = 1, limit = 12, search } = req.query;

    let filter = { status: 'Active' };
    if (state) filter.state = state;
    if (city) filter.city = city;
    if (collegeType) filter.collegeType = collegeType;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { state: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;
    const colleges = await College.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await College.countDocuments(filter);

    res.json({
      colleges,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single college
export const getCollege = async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }
    res.json(college);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create college (admin)
export const createCollege = async (req, res) => {
  try {
    const college = new College(req.body);
    await college.save();
    res.status(201).json({ message: 'College created', college });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update college (admin)
export const updateCollege = async (req, res) => {
  try {
    const college = await College.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );

    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }

    res.json({ message: 'College updated', college });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete college (admin)
export const deleteCollege = async (req, res) => {
  try {
    const college = await College.findByIdAndDelete(req.params.id);
    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }
    res.json({ message: 'College deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get colleges for comparison
export const compareColleges = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'Please provide college IDs' });
    }

    const colleges = await College.find({ _id: { $in: ids } });
    res.json({ colleges });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get fee statistics
export const getFeeStatistics = async (req, res) => {
  try {
    const stats = await College.aggregate([
      { $match: { status: 'Active' } },
      {
        $group: {
          _id: '$collegeType',
          avgTuition: { $avg: '$tuitionFees' },
          avgHostel: { $avg: '$hostelFees' },
          avgTotal: { $avg: '$totalEstimatedFees' },
          count: { $sum: 1 },
        }
      }
    ]);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
