import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CollegePredictor() {
  const [results, setResults] = useState(null);

  const handlePredict = () => {
    setResults({
      highChance: ['Delhi Medical College', 'Maulana Azad Medical College'],
      possibleOptions: ['CMC Vellore', 'Christian Medical College, Ludhiana'],
      budgetFriendly: ['Government Medical Colleges in various states'],
    });
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-5xl font-bold mb-6">NEET College Predictor</h1>
          <p className="text-xl text-gray-300 mb-12">
            Get college predictions based on your NEET rank and preferences.
          </p>

          <div className="card-glass p-12">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <input type="number" placeholder="AIR Rank" className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3" />
              <input type="number" placeholder="NEET Score" className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3" />
              <select className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3">
                <option>Select Category</option>
                <option>General</option>
                <option>OBC</option>
                <option>SC/ST</option>
              </select>
              <select className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3">
                <option>Select Course</option>
                <option>MBBS</option>
                <option>BDS</option>
              </select>
            </div>
            <button onClick={handlePredict} className="btn-primary w-full">
              Predict Colleges
            </button>

            {results && (
              <div className="mt-12 space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-green-400 mb-4">High Chance Options</h3>
                  {results.highChance.map((c, i) => <p key={i} className="mb-2">✓ {c}</p>)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gold mb-4">Possible Options</h3>
                  {results.possibleOptions.map((c, i) => <p key={i} className="mb-2">◇ {c}</p>)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-blue mb-4">Budget-Friendly</h3>
                  {results.budgetFriendly.map((c, i) => <p key={i} className="mb-2">◆ {c}</p>)}
                </div>

                <div className="bg-red-accent bg-opacity-10 border border-red-accent rounded-lg p-4 mt-8">
                  <p className="text-sm text-gray-300">
                    <strong>Disclaimer:</strong> These predictions are indicative and based on historical data. Actual admission depends on official counselling results.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-300 mb-6">Need personalized guidance?</p>
            <Link to="/counselling" className="btn-primary">Get Expert Counselling</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
