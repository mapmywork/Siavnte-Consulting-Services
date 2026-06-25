import React, { useState, useEffect } from 'react';
import { Mail, MessageCircle, ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const FloatingButtons = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed z-50 pointer-events-none inset-0">
      {/* Bottom Left - Email */}
      <div className="absolute bottom-6 left-6 pointer-events-auto">
        <a 
          href="mailto:myhr@siavnteconsulting.services"
          className="group flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-lg border border-gray-100 text-navy hover:text-white hover:bg-navy transition-all duration-300 relative"
        >
          <Mail className="w-6 h-6" />
          
          {/* Tooltip */}
          <span className="absolute left-full ml-4 px-3 py-1.5 bg-navy text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            Email Us
            {/* Arrow */}
            <span className="absolute right-full top-1/2 -mt-1.5 border-4 border-transparent border-r-navy"></span>
          </span>
        </a>
      </div>

      {/* Bottom Right - Contact & Scroll To Top */}
      <div className="absolute bottom-6 right-6 flex flex-col items-center space-y-4 pointer-events-auto">
        <AnimatePresence>
          {showTopBtn && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              onClick={scrollToTop}
              className="flex items-center justify-center w-12 h-12 bg-gray-100 text-gray-600 rounded-full shadow-md hover:bg-gray-200 hover:text-navy transition-colors focus:outline-none"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        <a 
          href="tel:+910000000000" // Placeholder phone
          className="group flex items-center justify-center w-14 h-14 bg-emerald text-white rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 relative"
        >
          <MessageCircle className="w-6 h-6" />
          
          {/* Tooltip */}
          <span className="absolute right-full mr-4 px-3 py-1.5 bg-emerald text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            Contact Us
            {/* Arrow */}
            <span className="absolute left-full top-1/2 -mt-1.5 border-4 border-transparent border-l-emerald"></span>
          </span>
        </a>
      </div>
    </div>
  );
};

export default FloatingButtons;
