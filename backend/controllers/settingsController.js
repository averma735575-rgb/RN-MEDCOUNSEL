import WebsiteSettings from '../models/WebsiteSettings.js';

// Get website settings
export const getSettings = async (req, res) => {
  try {
    let settings = await WebsiteSettings.findOne();

    if (!settings) {
      settings = new WebsiteSettings();
      await settings.save();
    }

    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update website settings (admin)
export const updateSettings = async (req, res) => {
  try {
    let settings = await WebsiteSettings.findOne();

    if (!settings) {
      settings = new WebsiteSettings();
    }

    Object.assign(settings, req.body);
    await settings.save();

    res.json({ message: 'Settings updated', settings });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add testimonial (admin - only verified)
export const addTestimonial = async (req, res) => {
  try {
    const { name, college, course, text, rating, verified } = req.body;

    if (!verified) {
      return res.status(400).json({ error: 'Only verified testimonials are accepted' });
    }

    let settings = await WebsiteSettings.findOne();
    if (!settings) {
      settings = new WebsiteSettings();
    }

    settings.testimonials.push({ name, college, course, text, rating, verified: true });
    await settings.save();

    res.json({ message: 'Testimonial added', settings });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
