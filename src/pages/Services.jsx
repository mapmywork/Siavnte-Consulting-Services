import React from 'react';
import { motion } from 'framer-motion';
import ServicesGrid from '../components/services/ServicesGrid';
import ProcessTimeline from '../components/process/ProcessTimeline';

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      {/* Page Header */}
      <div className="bg-navy py-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive hiring solutions designed to scale your business.
          </p>
        </div>
      </div>

      <ServicesGrid />
      <ProcessTimeline />
    </motion.div>
  );
};

export default Services;
