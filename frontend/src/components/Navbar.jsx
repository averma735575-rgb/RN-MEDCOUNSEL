import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'NEET UG', href: '/neet-ug' },
    { label: 'NEET PG', href: '/neet-pg' },
    { label: 'Colleges', href: '/colleges' },
    { label: 'Predictor', href: '/predictor' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-dark-navy border-b border-gold border-opacity-20 py-2">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <a href="tel:9508968186" className="flex items-center gap-2 hover:text-gold transition">
              <Phone size={16} /> 9508968186
            </a>
            <a href="https://wa.me/919508968186" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition">
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
          <a href="mailto:rnmedcounsel@gmail.com" className="hover:text-gold transition">rnmedcounsel@gmail.com</a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-dark-navy border-b border-gold border-opacity-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold">
              <span className="text-blue">RN</span>
              <span className="text-gold">Med</span>
              <span className="text-blue">Counsel</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="hover:text-gold transition duration-300 text-gray-300 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex gap-4">
            <Link to="/counselling" className="btn-primary">
              Get Counselling
            </Link>
            <Link to="/admin/login" className="btn-secondary text-xs px-4 py-2">
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gold"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-navy border-t border-gold border-opacity-20 p-4"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-gray-300 hover:text-gold transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/counselling" className="btn-primary w-full text-center">
                Get Counselling
              </Link>
            </div>
          </motion.div>
        )}
      </nav>
    </>
  );
}
