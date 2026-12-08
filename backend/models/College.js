import mongoose from 'mongoose';

const collegeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, unique: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  collegeType: {
    type: String,
    enum: ['Government', 'Private', 'Deemed University'],
    required: true
  },
  courses: [{
    name: { type: String },
    seats: { type: Number },
  }],

  // Fees
  tuitionFees: { type: Number },
  hostelFees: { type: Number },
  otherFees: { type: Number },
  totalEstimatedFees: { type: Number },
  feeYear: { type: String },

  // Cutoff & Ranks
  cutoffData: [{
    year: { type: String },
    category: { type: String },
    closingRank: { type: Number },
    cutoffScore: { type: Number },
  }],

  // Counselling
  counsellingAuthority: {
    type: String,
    enum: ['DGME', 'State Counselling', 'NBE', 'MCC', 'Other'],
  },

  // Additional Info
  verifiedYear: { type: String },
  description: { type: String },
  image: { type: String },
  logo: { type: String },

  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Closed'],
    default: 'Active'
  },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Auto-generate slug
collegeSchema.pre('save', function(next) {
  if (this.name) {
    this.slug = this.name.toLowerCase().replace(/\s+/g, '-');
  }
  next();
});

export default mongoose.model('College', collegeSchema);
