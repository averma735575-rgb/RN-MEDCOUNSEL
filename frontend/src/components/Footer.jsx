import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-navy border-t border-gold border-opacity-20 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-blue">RN</span>
              <span className="text-gold">MedCounsel</span>
            </h3>
            <p className="text-gold text-xs font-semibold mb-3">Right Guidance. Right College. Right Future.</p>
            <p className="text-gray-400 text-sm">
              Your trusted partner for personalized NEET counselling and medical college admission guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/neet-ug" className="hover:text-gold transition">NEET UG</Link></li>
              <li><Link to="/neet-pg" className="hover:text-gold transition">NEET PG</Link></li>
              <li><Link to="/colleges" className="hover:text-gold transition">Colleges</Link></li>
              <li><Link to="/predictor" className="hover:text-gold transition">Predictor</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/about" className="hover:text-gold transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-gold transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-gold transition">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-gold" />
                <a href="tel:9508968186" className="hover:text-gold transition">9508968186</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-gold" />
                <a href="mailto:rnmedcounsel@gmail.com" className="hover:text-gold transition">rnmedcounsel@gmail.com</a>
              </div>
              <div className="text-gray-400 text-xs mt-2">
                <p className="font-semibold text-gold">Address:</p>
                <p>Sindhu Nagar, 2st main road</p>
                <p>Sindhu Nagar seeneerkuppam</p>
                <p>Chennai, 600077</p>
                <p className="text-gray-500 text-xs mt-1">Landmark: ACS medical college</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2024 NEET COUNSELLING. All rights reserved.</p>
          <p className="mt-2">Helping students find their perfect medical college.</p>
        </div>
      </div>
    </footer>
  );
}
