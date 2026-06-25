import React from 'react';
import { motion } from 'framer-motion';

const IndustryCard = ({ industry, index }) => {
  const Icon = industry.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative h-40 rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* Base Layer */}
      <div className="absolute inset-0 bg-white border border-gray-200 rounded-2xl flex flex-col items-center justify-center p-6 transition-all duration-300 group-hover:border-transparent group-hover:shadow-lg">
        <Icon className="w-10 h-10 text-gray-400 group-hover:text-white transition-colors duration-300 z-20" />
        <h3 className="mt-4 font-semibold text-navy text-center group-hover:text-white transition-colors duration-300 z-20">
          {industry.name}
        </h3>
      </div>
      
      {/* Hover Overlay Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-royal to-emerald opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
    </motion.div>
  );
};

export default IndustryCard;
