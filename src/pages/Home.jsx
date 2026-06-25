import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/hero/HeroSection';
import AboutSection from '../components/about/AboutSection';
import ServicesGrid from '../components/services/ServicesGrid';
import IndustriesGrid from '../components/industries/IndustriesGrid';
import ProcessTimeline from '../components/process/ProcessTimeline';
import WhyChooseUs from '../components/about/WhyChooseUs';
import ClientLogoWall from '../components/clients/ClientLogoWall';
import TestimonialSlider from '../components/testimonials/TestimonialSlider';
import JobBoard from '../components/jobs/JobBoard';
import FAQAccordion from '../components/faq/FAQAccordion';
import Button from '../components/common/Button';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <HeroSection />
      <AboutSection />
      <ServicesGrid limit={4} />
      <IndustriesGrid />
      <ProcessTimeline />
      <WhyChooseUs />
      <ClientLogoWall />
      <TestimonialSlider />
      <JobBoard featuredOnly={true} />
      <FAQAccordion />
      
      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-navy to-royal text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Transform Your Workforce?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Partner with Siavnte Consulting Services today and gain access to the industry's top talent pools.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button to="/contact" variant="white" size="lg" icon={ArrowRight}>
              Schedule Consultation
            </Button>
            <Button to="/services" variant="glass" size="lg">
              Explore Our Services
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
