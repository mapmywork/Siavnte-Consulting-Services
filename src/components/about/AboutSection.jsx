import React from 'react';
import { Target, Eye, Shield } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import GlassCard from '../common/GlassCard';
import ScrollReveal from '../common/ScrollReveal';

const AboutSection = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 rounded-full bg-blue-50 blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-green-50 blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading 
            title="About Siavnte Consulting Services" 
            subtitle="We are a leading recruitment and talent acquisition company dedicated to connecting skilled professionals with top organizations across diverse industries."
            badge="Who We Are"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
          {/* Left Side - Image/Visual */}
          <ScrollReveal direction="right">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px] md:h-[500px]">
              {/* Fallback pattern since we don't have an image */}
              <div className="absolute inset-0 bg-gradient-to-br from-navy to-royal opacity-90"></div>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjEiLz48L3N2Zz4=')]"></div>
              
              <div className="absolute inset-0 flex flex-col justify-center items-start p-10 text-white">
                <h3 className="text-3xl font-bold mb-4">Bridging the Gap</h3>
                <p className="text-lg text-gray-200 mb-6 max-w-md">
                  We specialize in delivering recruitment solutions for BPO, IT, Non-IT, HR, Sales, Customer Support, Finance and Corporate Hiring.
                </p>
                <div className="inline-flex items-center space-x-2 text-emerald font-semibold">
                  <span>Established 2025</span>
                  <div className="w-12 h-0.5 bg-emerald"></div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Side - Mission/Vision/Values */}
          <div className="space-y-6">
            <ScrollReveal delay={0.2}>
              <GlassCard className="p-6 border-l-4 border-l-royal">
                <div className="flex items-start">
                  <div className="bg-blue-50 p-3 rounded-lg mr-4">
                    <Target className="w-6 h-6 text-royal" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy mb-2">Our Mission</h4>
                    <p className="text-gray-600">
                      To bridge the gap between exceptional talent and growing businesses through strategic hiring solutions and long-term partnerships.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <GlassCard className="p-6 border-l-4 border-l-emerald">
                <div className="flex items-start">
                  <div className="bg-green-50 p-3 rounded-lg mr-4">
                    <Eye className="w-6 h-6 text-emerald" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy mb-2">Our Vision</h4>
                    <p className="text-gray-600">
                      To be the most trusted and preferred recruitment partner globally, recognized for our commitment to quality, speed, and integrity.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <GlassCard className="p-6 border-l-4 border-l-navy">
                <div className="flex items-start">
                  <div className="bg-gray-100 p-3 rounded-lg mr-4">
                    <Shield className="w-6 h-6 text-navy" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy mb-2">Our Values</h4>
                    <p className="text-gray-600">
                      Excellence in execution, transparency in communication, and an unwavering commitment to the success of both our clients and candidates.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
