import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

export default function CollegeExplorer() {
  const [colleges, setColleges] = useState([]);
  const [filters, setFilters] = useState({ state: '', collegeType: '', search: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchColleges();
  }, [filters]);

  const fetchColleges = async () => {
    try {
      const response = await axios.get(`${API_URL}/colleges`, { params: filters });
      setColleges(response.data.colleges);
    } catch (error) {
      console.error('Error fetching colleges:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl font-bold mb-12">College Explorer</h1>

        {/* Filters */}
        <div className="card-glass p-8 mb-12">
          <div className="grid md:grid-cols-3 gap-6">
            <input
              type="text"
              placeholder="Search colleges..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3"
            />
            <select
              value={filters.state}
              onChange={(e) => setFilters({ ...filters, state: e.target.value })}
              className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3"
            >
              <option value="">All States</option>
              <option value="Delhi">Delhi</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Karnataka">Karnataka</option>
            </select>
            <select
              value={filters.collegeType}
              onChange={(e) => setFilters({ ...filters, collegeType: e.target.value })}
              className="bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3"
            >
              <option value="">All Types</option>
              <option value="Government">Government</option>
              <option value="Private">Private</option>
              <option value="Deemed University">Deemed University</option>
            </select>
          </div>
        </div>

        {/* Colleges Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {colleges.map((college, idx) => (
            <motion.div
              key={college._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="card-glass p-6"
            >
              <h3 className="text-xl font-bold mb-2">{college.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{college.city}, {college.state}</p>
              <div className="space-y-2 text-sm mb-6">
                <p><span className="text-gold">Type:</span> {college.collegeType}</p>
                <p><span className="text-gold">Fees:</span> ₹{college.totalEstimatedFees?.toLocaleString() || 'N/A'}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-primary text-sm flex-1">Details</button>
                <button className="btn-secondary text-sm flex-1">Enquire</button>
              </div>
            </motion.div>
          ))}
        </div>

        {colleges.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-400">No colleges found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
