import React from 'react';
import { motion } from 'framer-motion';
import { Star, Building2, Users, Briefcase, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import GlassCard from '../common/GlassCard';
import AnimatedCounter from '../common/AnimatedCounter';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-navy text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-royal/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-emerald/20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} className="fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium tracking-wide text-gray-200">Trusted Recruitment Partner</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building Exceptional Teams For <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-royal to-emerald">
                Exceptional Businesses
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              Helping organizations hire top talent across BPO, IT, Non-IT, HR, Sales, Customer Support, Finance and Corporate functions.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
                Hire Talent
              </Button>
              <Button to="/careers" variant="glass" size="lg">
                Apply For Jobs
              </Button>
            </div>
          </motion.div>

          {/* Right Column - Visuals & Stats */}
          <div className="relative hidden lg:block h-[600px]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute inset-0 bg-gradient-to-tr from-royal/20 to-emerald/20 rounded-3xl border border-white/10 backdrop-blur-md overflow-hidden"
            >
              <div className="absolute inset-0 bg-navy/40" />
              {/* Abstract structural shapes to represent enterprise */}
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/5 rounded-2xl rotate-12" />
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-white/5 rounded-full" />
            </motion.div>

            {/* Floating Stat Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute top-10 -left-10 animate-float"
              style={{ animationDelay: '0s' }}
            >
              <GlassCard className="!bg-white/10 !border-white/20 p-6 flex items-center space-x-4">
                <div className="bg-royal p-3 rounded-xl">
                  <Users className="text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">
                    <AnimatedCounter end={1000} />+
                  </div>
                  <div className="text-sm text-gray-300">Candidates Placed</div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Floating Stat Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute bottom-20 -right-10 animate-float"
              style={{ animationDelay: '1s' }}
            >
              <GlassCard className="!bg-white/10 !border-white/20 p-6 flex items-center space-x-4">
                <div className="bg-emerald p-3 rounded-xl">
                  <Building2 className="text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">
                    <AnimatedCounter end={100} />+
                  </div>
                  <div className="text-sm text-gray-300">Hiring Partners</div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Floating Stat Card 3 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="absolute top-1/2 -right-5 transform -translate-y-1/2 animate-float"
              style={{ animationDelay: '2s' }}
            >
              <GlassCard className="!bg-white/10 !border-white/20 p-5 flex items-center space-x-4">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Briefcase className="text-white w-5 h-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">
                    <AnimatedCounter end={10} />+
                  </div>
                  <div className="text-xs text-gray-300">Industries Served</div>
                </div>
              </GlassCard>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
