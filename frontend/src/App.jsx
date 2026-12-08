import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import Home from './pages/Home';
import NEETUGCounselling from './pages/NEETUGCounselling';
import NEETPGCounselling from './pages/NEETPGCounselling';
import CollegeExplorer from './pages/CollegeExplorer';
import CollegePredictor from './pages/CollegePredictor';
import CollegeFeeComparison from './pages/CollegeFeeComparison';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import CounsellingForm from './pages/CounsellingForm';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import Disclaimer from './pages/Disclaimer';

function App() {
  const isAdmin = !!localStorage.getItem('adminToken');

  return (
    <Router>
      <div className="bg-navy min-h-screen flex flex-col text-white">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/neet-ug" element={<NEETUGCounselling />} />
            <Route path="/neet-pg" element={<NEETPGCounselling />} />
            <Route path="/colleges" element={<CollegeExplorer />} />
            <Route path="/predictor" element={<CollegePredictor />} />
            <Route path="/compare" element={<CollegeFeeComparison />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/counselling" element={<CounsellingForm />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/admin/login" element={isAdmin ? <Navigate to="/admin/dashboard" /> : <AdminLogin />} />
            <Route path="/admin/dashboard" element={isAdmin ? <AdminDashboard /> : <Navigate to="/admin/login" />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;
