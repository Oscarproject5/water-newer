'use client';

import { motion } from 'framer-motion';
import { FaPhone } from 'react-icons/fa';

export default function FloatingPhone() {
  const phoneNumber = '9561234567';

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-40"
    >
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleCall}
        className="relative group"
        aria-label="Call us"
      >
        {/* Pulsing ring effect */}
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></div>

        {/* Main button */}
        <div className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-lg hover:shadow-2xl transition-shadow">
          <FaPhone className="w-6 h-6 md:w-7 md:h-7 text-white" />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
          <div className="bg-gray-900 text-white text-sm px-3 py-1 rounded-lg whitespace-nowrap">
            Call (956) 123-4567
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}