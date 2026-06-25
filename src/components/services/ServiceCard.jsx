import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
    >
      {/* Hover Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-royal/5 to-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Top Border Highlight */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-royal to-emerald transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-blue-50 text-royal flex items-center justify-center mb-6 group-hover:bg-royal group-hover:text-white transition-colors duration-300 shadow-sm">
          <Icon className="w-7 h-7" />
        </div>
        
        <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-royal transition-colors duration-300">
          {service.title}
        </h3>
        
        <p className="text-gray-600 mb-6 leading-relaxed">
          {service.description}
        </p>
        
        <Link to="/services" className="inline-flex items-center text-sm font-semibold text-royal hover:text-emerald transition-colors duration-300 group/link">
          Learn More 
          <ArrowRight className="ml-2 w-4 h-4 transform group-hover/link:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
