import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

export default function CounsellingForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');

  const [formData, setFormData] = useState({
    // Step 1
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    state: '',
    city: '',
    // Step 2
    neetYear: '',
    examType: '',
    score: '',
    airRank: '',
    stateRank: '',
    category: '',
    domicile: '',
    // Step 3
    course: '',
    collegeType: [],
    preferredStates: [],
    // Step 4
    budget: '',
    // Step 5
    preferredCollege: '',
    questions: '',
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked
          ? [...(prev[name] || []), value]
          : (prev[name] || []).filter(item => item !== value)
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (step < 5) {
      setStep(step + 1);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/enquiries`, formData);
      setReferenceNumber(response.data.referenceNumber);
      setSubmitted(true);
      toast.success('Enquiry submitted successfully!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error submitting enquiry');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card-glass p-12 max-w-md text-center"
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
          <p className="text-gray-300 mb-6">Your counselling enquiry has been submitted successfully.</p>
          <div className="bg-blue bg-opacity-10 border border-blue rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-400">Reference Number</p>
            <p className="text-2xl font-bold text-gold">{referenceNumber}</p>
          </div>
          <p className="text-gray-300 mb-8">Our counsellor will contact you within 24 hours. Meanwhile, you can reach us on WhatsApp or call.</p>
          <div className="flex gap-4 justify-center">
            <a
              href={`https://wa.me/919508968186?text=My reference number is ${referenceNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Message on WhatsApp
            </a>
            <a href="tel:9508968186" className="btn-secondary">
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 md:py-20">
      <div className="max-w-2xl mx-auto px-4 md:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Get Free NEET Counselling</h1>
          <p className="text-gray-300">Step {step} of 5</p>

          {/* Progress Bar */}
          <div className="mt-6 flex gap-2">
            {[1, 2, 3, 4, 5].map(s => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full transition-all ${
                  s <= step ? 'bg-gold' : 'bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Student Details */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card-glass p-8 space-y-6"
            >
              <h2 className="text-2xl font-bold">Student Details</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="whatsapp"
                  placeholder="WhatsApp Number"
                  value={formData.whatsapp}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
              </div>
            </motion.div>
          )}

          {/* Step 2: NEET Information */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-glass p-8 space-y-6"
            >
              <h2 className="text-2xl font-bold">NEET Information</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <select
                  name="neetYear"
                  value={formData.neetYear}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                >
                  <option value="">Select NEET Year</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                </select>

                <select
                  name="examType"
                  value={formData.examType}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                >
                  <option value="">Select Exam Type</option>
                  <option value="NEET UG">NEET UG</option>
                  <option value="NEET PG">NEET PG</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="number"
                  name="score"
                  placeholder="NEET Score"
                  value={formData.score}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
                <input
                  type="number"
                  name="airRank"
                  placeholder="All India Rank (AIR)"
                  value={formData.airRank}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="number"
                  name="stateRank"
                  placeholder="State Rank (Optional)"
                  value={formData.stateRank}
                  onChange={handleInputChange}
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                />
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                >
                  <option value="">Select Category</option>
                  <option value="General">General</option>
                  <option value="EWS">EWS</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <input
                type="text"
                name="domicile"
                placeholder="Domicile State"
                value={formData.domicile}
                onChange={handleInputChange}
                required
                className="w-full bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
              />
            </motion.div>
          )}

          {/* Step 3: Course & Preferences */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-glass p-8 space-y-6"
            >
              <h2 className="text-2xl font-bold">Course & College Preferences</h2>

              <div>
                <label className="block mb-3 font-semibold">Preferred Course</label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
                >
                  <option value="">Select Course</option>
                  <option value="MBBS">MBBS</option>
                  <option value="BDS">BDS</option>
                  <option value="BAMS">BAMS</option>
                  <option value="BHMS">BHMS</option>
                  <option value="BUMS">BUMS</option>
                  <option value="MD">MD</option>
                  <option value="MS">MS</option>
                  <option value="DNB">DNB</option>
                </select>
              </div>

              <div>
                <label className="block mb-3 font-semibold">College Type (Select all that apply)</label>
                <div className="space-y-2">
                  {['Government', 'Private', 'Deemed University', 'Any'].map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="collegeType"
                        value={type}
                        checked={formData.collegeType.includes(type)}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Budget */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-glass p-8 space-y-6"
            >
              <h2 className="text-2xl font-bold">Budget</h2>
              <p className="text-gray-300">What is your total budget for medical education?</p>

              <div className="space-y-3">
                {[
                  'Under ₹5 Lakhs',
                  '₹5–10 Lakhs',
                  '₹10–20 Lakhs',
                  '₹20–30 Lakhs',
                  '₹30–50 Lakhs',
                  '₹50 Lakhs–₹1 Crore',
                  'Above ₹1 Crore',
                  'Need financial guidance'
                ].map(budget => (
                  <label key={budget} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-gold hover:bg-opacity-10 transition">
                    <input
                      type="radio"
                      name="budget"
                      value={budget}
                      checked={formData.budget === budget}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                      required
                    />
                    <span>{budget}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 5: Additional Info */}
          {step === 5 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-glass p-8 space-y-6"
            >
              <h2 className="text-2xl font-bold">Additional Information</h2>

              <input
                type="text"
                name="preferredCollege"
                placeholder="Preferred College (Optional)"
                value={formData.preferredCollege}
                onChange={handleInputChange}
                className="w-full bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
              />

              <textarea
                name="questions"
                placeholder="Any questions or requirements?"
                value={formData.questions}
                onChange={handleInputChange}
                rows="5"
                className="w-full bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3 focus:outline-none focus:border-gold"
              />

              <div className="bg-red-accent bg-opacity-10 border border-red-accent border-opacity-30 rounded-lg p-4">
                <p className="text-sm text-gray-300">
                  <span className="font-semibold text-gold">Disclaimer:</span> College predictions are indicative estimates based on available information. Actual admission depends on official counselling rules and seat availability.
                </p>
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 justify-between">
            <button
              type="button"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <ChevronLeft size={20} /> Previous
            </button>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {step === 5 ? (loading ? 'Submitting...' : 'Submit Counselling Request') : 'Next'}
              {step < 5 && <ChevronRight size={20} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
