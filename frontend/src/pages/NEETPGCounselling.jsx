import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NEETPGCounselling() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-5xl font-bold mb-6">NEET PG Counselling</h1>
          <p className="text-xl text-gray-300 mb-12">
            Expert guidance for MD, MS, and DNB postgraduate medical admissions.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {['MD Programs', 'MS Programs', 'DNB Admission', 'Rank Strategy', 'College Selection', 'Fee Analysis'].map((item, i) => (
              <div key={i} className="card-glass p-6">
                <h3 className="text-xl font-bold mb-2">{item}</h3>
                <p className="text-gray-400">Comprehensive information and guidance</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/counselling" className="btn-primary">Get NEET PG Counselling</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
