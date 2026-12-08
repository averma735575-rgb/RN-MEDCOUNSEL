import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingButtons() {
  const whatsappMessage = "Hello, I need NEET counselling guidance. Please help me with college selection based on my NEET score, rank, category and budget.";
  const whatsappUrl = `https://wa.me/919508968186?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed bottom-8 right-8 flex gap-4 z-40">
      {/* WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        <MessageCircle size={28} />
      </motion.a>

      {/* Call Button */}
      <motion.a
        href="tel:9508968186"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 bg-gold text-navy rounded-full shadow-lg hover:shadow-xl font-bold transition-all"
      >
        <Phone size={28} />
      </motion.a>
    </div>
  );
}
