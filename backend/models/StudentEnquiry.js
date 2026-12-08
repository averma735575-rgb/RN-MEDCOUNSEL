import mongoose from 'mongoose';

const studentEnquirySchema = new mongoose.Schema({
  // Step 1: Student Details
  name: { type: String, required: true },
  phone: { type: String, required: true },
  whatsapp: { type: String, required: true },
  email: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },

  // Step 2: NEET Information
  neetYear: { type: String, required: true },
  examType: { type: String, enum: ['NEET UG', 'NEET PG'], required: true },
  score: { type: Number, required: true },
  airRank: { type: Number, required: true },
  stateRank: { type: Number },
  category: {
    type: String,
    enum: ['General', 'EWS', 'OBC', 'SC', 'ST', 'Other'],
    required: true
  },
  domicile: { type: String, required: true },

  // Step 3: Course & College Preferences
  course: {
    type: String,
    enum: ['MBBS', 'BDS', 'BAMS', 'BHMS', 'BUMS', 'BSMS', 'MD', 'MS', 'DNB', 'Other'],
    required: true
  },
  collegeType: {
    type: [String],
    enum: ['Government', 'Private', 'Deemed University', 'Any'],
  },
  preferredStates: [String],

  // Step 4: Budget
  budget: {
    type: String,
    enum: [
      'Under 5L',
      '5L-10L',
      '10L-20L',
      '20L-30L',
      '30L-50L',
      '50L-1Cr',
      'Above 1Cr',
      'Need guidance'
    ]
  },
  customBudget: { type: String },

  // Step 5: Additional Information
  preferredCollege: { type: String },
  questions: { type: String },
  documents: [String],

  // Admin related
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Follow-up', 'Counselling in Progress', 'Converted', 'Not Interested'],
    default: 'New'
  },
  adminNotes: { type: String },
  followUpDate: { type: Date },
  source: { type: String, default: 'Website' },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model('StudentEnquiry', studentEnquirySchema);
