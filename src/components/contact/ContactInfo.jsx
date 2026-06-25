import React from 'react';
import { Mail, MapPin, Phone, Building } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const ContactInfo = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">Let's Build Your Dream Team</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Whether you need to scale your workforce rapidly or find that one perfect executive, we are here to help. Reach out to our team of experts today.
        </p>
      </div>

      <div className="grid gap-6">
        <GlassCard className="p-6 flex items-start space-x-4 border-l-4 border-l-royal">
          <div className="bg-blue-50 p-3 rounded-xl text-royal">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-navy mb-1">Company</h4>
            <p className="text-gray-600 font-medium">Siavnte Consulting Services Pvt. Ltd.</p>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-start space-x-4 border-l-4 border-l-emerald">
          <div className="bg-green-50 p-3 rounded-xl text-emerald">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-navy mb-1">Email Us</h4>
            <a href="mailto:myhr@siavnteconsulting.services" className="text-gray-600 hover:text-emerald transition-colors break-all">
              myhr@siavnteconsulting.services
            </a>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-start space-x-4 border-l-4 border-l-navy">
          <div className="bg-gray-100 p-3 rounded-xl text-navy">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-navy mb-1">Headquarters</h4>
            <p className="text-gray-600">Gurugram, Haryana, India</p>
          </div>
        </GlassCard>
      </div>

      {/* Decorative Map Placeholder (Since no real map integration specified) */}
      <div className="w-full h-48 rounded-2xl bg-gray-100 relative overflow-hidden border border-gray-200 mt-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIgZmlsbD0iIzI1NjNFQiIgZmlsbC1vcGFjaXR5PSIwLjEiLz48L3N2Zz4=')]"></div>
        <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400">
           <MapPin className="w-8 h-8 mb-2 opacity-50" />
           <span className="text-sm font-medium">Map View</span>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
