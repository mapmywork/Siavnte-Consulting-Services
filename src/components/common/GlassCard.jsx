import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hoverEffect = true }) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={`bg-white/80 backdrop-blur-lg border border-white shadow-xl rounded-2xl ${
        hoverEffect ? 'hover:shadow-2xl hover:border-blue-100' : ''
      } transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
