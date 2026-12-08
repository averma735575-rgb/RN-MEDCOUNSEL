import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { LogOut, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = 'http://localhost:5000/api';

export default function AdminDashboard() {
  const [tab, setTab] = useState('dashboard');
  const [stats, setStats] = useState({});
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const adminName = localStorage.getItem('adminName');
  const token = localStorage.getItem('adminToken');

  useEffect(() => {
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchDashboardData();
  }, [token, navigate]);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/dashboard`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data.stats);
      setEnquiries(response.data.recentEnquiries);
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminName');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin">⏳</div>
      </div>
    );
  }

  const StatCard = ({ icon: Icon, label, value }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-glass p-6"
    >
      <div className="flex items-center gap-4">
        <Icon className="w-12 h-12 text-gold" />
        <div>
          <p className="text-gray-400 text-sm">{label}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-400">Welcome, {adminName}! 👋</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary flex items-center gap-2"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'enquiries', label: 'Enquiries' },
            { id: 'colleges', label: 'Colleges' },
            { id: 'settings', label: 'Settings' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                tab === t.id
                  ? 'btn-primary'
                  : 'border border-gold border-opacity-30 text-gold hover:border-opacity-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {tab === 'dashboard' && (
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid md:grid-cols-4 gap-6">
              <StatCard icon={Users} label="Total Enquiries" value={stats.totalEnquiries || 0} />
              <StatCard icon={TrendingUp} label="New Enquiries" value={stats.newEnquiries || 0} />
              <StatCard icon={CheckCircle} label="Contacted" value={stats.contacted || 0} />
              <StatCard icon={TrendingUp} label="Converted" value={stats.converted || 0} />
            </div>

            {/* Additional Metrics */}
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-glass p-8"
              >
                <h3 className="text-2xl font-bold mb-6">Enquiry Distribution</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>NEET UG</span>
                    <span className="text-2xl font-bold text-gold">{stats.ugEnquiries || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>NEET PG</span>
                    <span className="text-2xl font-bold text-red-accent">{stats.pgEnquiries || 0}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-glass p-8"
              >
                <h3 className="text-2xl font-bold mb-6">Status Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>New</span>
                    <span className="text-2xl font-bold text-blue">{stats.newEnquiries || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Follow-up Required</span>
                    <span className="text-2xl font-bold text-purple">{stats.followUp || 0}</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Recent Enquiries */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-glass p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Recent Enquiries</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gold border-opacity-20">
                      <th className="text-left py-3 px-4">Name</th>
                      <th className="text-left py-3 px-4">Phone</th>
                      <th className="text-left py-3 px-4">Course</th>
                      <th className="text-left py-3 px-4">Rank</th>
                      <th className="text-left py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((e) => (
                      <tr key={e._id} className="border-b border-gray-700">
                        <td className="py-3 px-4">{e.name}</td>
                        <td className="py-3 px-4">{e.phone}</td>
                        <td className="py-3 px-4">{e.course}</td>
                        <td className="py-3 px-4">{e.airRank}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            e.status === 'Converted' ? 'bg-green-500 bg-opacity-20 text-green-400' :
                            e.status === 'New' ? 'bg-blue bg-opacity-20 text-blue' :
                            'bg-gold bg-opacity-20 text-gold'
                          }`}>
                            {e.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}

        {/* Enquiries Tab */}
        {tab === 'enquiries' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-glass p-8"
          >
            <h3 className="text-2xl font-bold mb-6">Enquiry Management</h3>
            <p className="text-gray-400">Enquiry management interface - Detailed view, filters, and actions available here.</p>
            <p className="text-sm text-gray-500 mt-4">Full enquiry management features would include search, filters, notes, follow-up scheduling, and status updates.</p>
          </motion.div>
        )}

        {/* Colleges Tab */}
        {tab === 'colleges' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-glass p-8"
          >
            <h3 className="text-2xl font-bold mb-6">College Management</h3>
            <p className="text-gray-400">Add, edit, or delete medical colleges and their information.</p>
            <p className="text-sm text-gray-500 mt-4">College management features include adding verified college data, fees, cutoffs, courses, and seat information.</p>
          </motion.div>
        )}

        {/* Settings Tab */}
        {tab === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-glass p-8"
          >
            <h3 className="text-2xl font-bold mb-6">Website Settings</h3>
            <div className="space-y-6">
              <div>
                <label className="block font-semibold mb-2">Brand Name</label>
                <input
                  type="text"
                  defaultValue="NEET COUNSELLING"
                  className="w-full bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Contact Phone</label>
                <input
                  type="tel"
                  defaultValue="9508968186"
                  className="w-full bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  defaultValue="info@neetcounselling.com"
                  className="w-full bg-white bg-opacity-10 border border-gold border-opacity-20 rounded-lg px-4 py-3"
                />
              </div>
              <button className="btn-primary">Save Settings</button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
