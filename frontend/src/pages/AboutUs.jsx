import React from 'react';
import { motion } from 'framer-motion';

export default function AboutUs() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-5xl font-bold mb-6">About NEET Counselling</h1>
          <p className="text-xl text-gray-300 mb-12">
            Helping NEET aspirants find their perfect medical college
          </p>

          <div className="card-glass p-8 space-y-6 mb-12">
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-gray-300">
              We are dedicated to providing personalized counselling and guidance to NEET UG and NEET PG students to help them make informed decisions about their medical education.
            </p>
          </div>

          <div className="card-glass p-8 space-y-6 mb-12">
            <h2 className="text-3xl font-bold">What We Offer</h2>
            <ul className="space-y-3 text-gray-300">
              <li>✓ Personalized college recommendations based on rank and budget</li>
              <li>✓ Fee comparison and analysis</li>
              <li>✓ Admission process guidance</li>
              <li>✓ Direct counsellor support</li>
              <li>✓ College predictor tool</li>
              <li>✓ Choice filling assistance</li>
            </ul>
          </div>

          <div className="card-glass p-8 space-y-6">
            <h2 className="text-3xl font-bold">Our Commitment</h2>
            <p className="text-gray-300">
              We are committed to providing accurate, verified information and genuine counselling services without guaranteeing admission or making unverified claims.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
