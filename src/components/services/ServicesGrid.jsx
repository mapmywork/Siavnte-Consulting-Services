import React from 'react';
import SectionHeading from '../common/SectionHeading';
import ServiceCard from './ServiceCard';
import { servicesData } from '../../data/services';
import Button from '../common/Button';

const ServicesGrid = ({ limit }) => {
  const displayServices = limit ? servicesData.slice(0, limit) : servicesData;

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Our Premium Services" 
          subtitle="Comprehensive talent acquisition solutions designed to scale your business and build exceptional teams."
          badge="What We Do"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
          {displayServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {limit && (
          <div className="mt-16 text-center">
            <Button to="/services" variant="primary" size="lg">
              View All Services
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesGrid;
