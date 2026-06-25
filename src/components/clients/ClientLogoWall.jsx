import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import { clientsData } from '../../data/clients';

const ClientLogoWall = () => {
  return (
    <section className="py-20 bg-background relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Our Esteem Clients" 
          subtitle="Trusted by industry leaders to build their high-performing teams."
          badge="Partners"
        />

        <div className="mt-12">
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {clientsData.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group w-36 h-20 md:w-48 md:h-24 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-4 cursor-pointer hover:shadow-md hover:border-blue-100 transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* We use styled text since we don't have actual logo images */}
                <span className="text-lg md:text-xl font-bold text-gray-400 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-royal group-hover:to-emerald transition-all duration-300 text-center uppercase tracking-wider">
                  {client.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogoWall;
