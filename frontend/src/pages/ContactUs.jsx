import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ContactUs() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 mb-12">Get in touch with our counselling team</p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="card-glass p-8 text-center">
              <Phone className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <a href="tel:9508968186" className="text-gray-300 hover:text-gold transition">
                9508968186
              </a>
            </div>

            <div className="card-glass p-8 text-center">
              <MessageCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
              <a href="https://wa.me/919508968186" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400 transition">
                Message Now
              </a>
            </div>

            <div className="card-glass p-8 text-center">
              <Mail className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <a href="mailto:rnmedcounsel@gmail.com" className="text-gray-300 hover:text-gold transition">
                rnmedcounsel@gmail.com
              </a>
            </div>
          </div>

          <div className="card-glass p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6">📍 Visit Us</h2>
            <div className="text-left space-y-3 text-gray-300">
              <p className="text-lg"><strong>Sindhu Nagar, 2st main road</strong></p>
              <p className="text-lg">Sindhu Nagar seeneerkuppam</p>
              <p className="text-lg">Chennai, 600077</p>
              <p className="text-sm text-gold mt-4">📌 Landmark: ACS medical college</p>
            </div>
          </div>

          <div className="card-glass p-8">
            <h2 className="text-3xl font-bold mb-6">Or Submit Your Details</h2>
            <p className="text-gray-300 mb-8">Our counsellor will reach out to you within 24 hours.</p>
            <Link to="/counselling" className="btn-primary">
              Fill Enquiry Form
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
