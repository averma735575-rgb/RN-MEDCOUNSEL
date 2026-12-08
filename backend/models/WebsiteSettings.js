import mongoose from 'mongoose';

const websiteSettingsSchema = new mongoose.Schema({
  // Branding
  brandName: { type: String, default: 'NEET COUNSELLING' },
  logo: { type: String },
  favicon: { type: String },

  // Contact Information
  phone: { type: String, default: '9508968186' },
  whatsapp: { type: String, default: '919508968186' },
  email: { type: String },
  address: { type: String },

  // Social Links
  socialLinks: {
    facebook: String,
    twitter: String,
    instagram: String,
    linkedin: String,
    youtube: String,
  },

  // Hero Section
  heroHeadline: {
    type: String,
    default: 'Turn Your NEET Dreams Into Medical College Reality'
  },
  heroSubtitle: {
    type: String,
    default: 'Personalized NEET counselling to help you choose the right medical college based on your rank, score, category, preferences, and budget.'
  },
  heroImage: { type: String },

  // Website Content
  aboutUs: { type: String },
  services: [{
    title: String,
    description: String,
    icon: String,
  }],

  // FAQs
  faqs: [{
    question: String,
    answer: String,
  }],

  // Testimonials (only genuine)
  testimonials: [{
    name: String,
    college: String,
    course: String,
    text: String,
    rating: Number,
    verified: Boolean,
  }],

  // SEO
  metaTitle: { type: String },
  metaDescription: { type: String },
  metaKeywords: [String],

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model('WebsiteSettings', websiteSettingsSchema);
