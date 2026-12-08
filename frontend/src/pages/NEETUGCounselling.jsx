import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function NEETUGCounselling() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-6">NEET UG Counselling</h1>
          <p className="text-xl text-gray-300 mb-8">
            Complete guidance for MBBS, BDS, BAMS, and BHMS admission through NEET UG counselling.
          </p>
        </motion.div>

        {/* Sections Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {[
            { title: 'Counselling Overview', desc: 'Understanding NEET UG counselling process' },
            { title: 'MBBS Admission', desc: 'Step-by-step guide to MBBS admission' },
            { title: 'BDS Admission', desc: 'Complete information about BDS programs' },
            { title: 'All India Quota', desc: 'How AIQ seats allocation works' },
            { title: 'State Quota', desc: 'State-wise seat availability' },
            { title: 'Choice Filling', desc: 'Strategic approach to choice filling' },
          ].map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="card-glass p-8"
            >
              <h3 className="text-2xl font-bold mb-3">{section.title}</h3>
              <p className="text-gray-300 mb-4">{section.desc}</p>
              <button className="text-gold flex items-center gap-2 font-semibold hover:gap-3 transition">
                Learn More <ChevronRight size={20} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card-glass p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Need Personalized Guidance?</h2>
          <p className="text-gray-300 mb-8">Our counsellors will help you navigate the NEET UG counselling process.</p>
          <Link to="/counselling" className="btn-primary">
            Get NEET UG Counselling
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
