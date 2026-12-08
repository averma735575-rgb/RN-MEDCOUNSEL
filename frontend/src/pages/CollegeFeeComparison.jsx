import React from 'react';
import { motion } from 'framer-motion';

export default function CollegeFeeComparison() {
  const comparisonData = [
    { category: 'College Type', college1: 'Government', college2: 'Government', college3: 'Private' },
    { category: 'Tuition Fees', college1: '₹2-5L', college2: '₹2-5L', college3: '₹20-30L' },
    { category: 'Hostel Fees', college1: '₹1L/year', college2: '₹1L/year', college3: '₹5-10L' },
    { category: 'Total 5 Years', college1: '₹7-10L', college2: '₹7-10L', college3: '₹100-150L' },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-5xl font-bold mb-6">College Fee Comparison</h1>
          <p className="text-xl text-gray-300 mb-12">Compare fees across multiple colleges</p>

          <div className="card-glass p-8 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gold">
                  <th className="text-left py-3 px-4">Criteria</th>
                  <th className="text-left py-3 px-4">College A</th>
                  <th className="text-left py-3 px-4">College B</th>
                  <th className="text-left py-3 px-4">College C</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr key={i} className="border-b border-gray-700">
                    <td className="py-3 px-4 font-semibold">{row.category}</td>
                    <td className="py-3 px-4">{row.college1}</td>
                    <td className="py-3 px-4">{row.college2}</td>
                    <td className="py-3 px-4">{row.college3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-300 mb-6">Need help choosing the right college for your budget?</p>
            <button className="btn-primary">Talk to Our Counsellor</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
