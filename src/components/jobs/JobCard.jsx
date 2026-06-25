import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const JobCard = ({ job, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
    >
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-4">
          <span className="px-3 py-1 bg-blue-50 text-royal text-xs font-semibold rounded-full uppercase tracking-wide">
            {job.department}
          </span>
          <span className="text-xs text-gray-500 font-medium">
            {job.postedAt}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-royal transition-colors">
          {job.role}
        </h3>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center text-gray-600 text-sm">
            <Briefcase className="w-4 h-4 mr-2 text-emerald" />
            {job.experience}
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <MapPin className="w-4 h-4 mr-2 text-emerald" />
            {job.location}
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <Clock className="w-4 h-4 mr-2 text-emerald" />
            {job.type}
          </div>
        </div>
      </div>

      <Link 
        to="/contact" 
        className="w-full inline-flex items-center justify-center px-4 py-2 border border-royal text-royal rounded-lg hover:bg-royal hover:text-white transition-colors duration-300 font-medium group/btn"
      >
        Apply Now
        <ArrowRight className="ml-2 w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
};

export default JobCard;
