import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { faqData } from '../../data/faq';

const FAQAccordion = () => {
  const [openCategory, setOpenCategory] = useState(0);
  const [openQuestion, setOpenQuestion] = useState(0);

  const toggleQuestion = (catIndex, qIndex) => {
    if (openCategory === catIndex && openQuestion === qIndex) {
      setOpenQuestion(null);
    } else {
      setOpenCategory(catIndex);
      setOpenQuestion(qIndex);
    }
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Frequently Asked Questions" 
          subtitle="Everything you need to know about our services, process, and pricing."
          badge="FAQ"
        />

        <div className="mt-12 space-y-8">
          {faqData.map((category, catIndex) => (
            <div key={catIndex} className="mb-8">
              <h3 className="text-xl font-bold text-navy mb-6 pb-2 border-b border-gray-100">
                {category.category}
              </h3>
              
              <div className="space-y-4">
                {category.questions.map((q, qIndex) => {
                  const isOpen = openCategory === catIndex && openQuestion === qIndex;
                  
                  return (
                    <motion.div 
                      key={qIndex}
                      initial={false}
                      animate={{ backgroundColor: isOpen ? '#F8FAFC' : '#FFFFFF' }}
                      className={`border ${isOpen ? 'border-blue-100' : 'border-gray-100'} rounded-2xl overflow-hidden transition-colors duration-300`}
                    >
                      <button
                        className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none group"
                        onClick={() => toggleQuestion(catIndex, qIndex)}
                      >
                        <span className={`font-semibold text-lg pr-8 transition-colors ${isOpen ? 'text-royal' : 'text-navy group-hover:text-royal'}`}>
                          {q.question}
                        </span>
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-royal text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-blue-50 group-hover:text-royal'}`}>
                          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                        </div>
                      </button>
                      
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial="collapsed"
                            animate="open"
                            exit="collapsed"
                            variants={{
                              open: { opacity: 1, height: "auto", marginBottom: "20px" },
                              collapsed: { opacity: 0, height: 0, marginBottom: "0px" }
                            }}
                            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                          >
                            <div className="px-6 text-gray-600 leading-relaxed">
                              {q.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
