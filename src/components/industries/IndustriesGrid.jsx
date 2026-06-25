import React from 'react';
import SectionHeading from '../common/SectionHeading';
import IndustryCard from './IndustryCard';
import { industriesData } from '../../data/industries';

const IndustriesGrid = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading 
          title="Industries We Serve" 
          subtitle="Deep domain expertise across various sectors enabling us to understand your specific talent requirements perfectly."
          badge="Expertise"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 mt-12">
          {industriesData.map((industry, index) => (
            <IndustryCard key={industry.id} industry={industry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesGrid;
