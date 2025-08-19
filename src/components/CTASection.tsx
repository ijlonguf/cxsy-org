'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const CTASection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const navHeight = 96;
      const elementPosition = contactSection.offsetTop - navHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.section 
      className="bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden"
      ref={ref}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Decorative Elements */}
      <motion.div 
        className="absolute top-0 left-0 w-96 h-96 bg-accent/15 rounded-full -translate-x-48 -translate-y-48 blur-3xl"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-1/4 right-0 w-80 h-80 bg-white/10 rounded-full translate-x-40 blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div 
        className="absolute bottom-0 left-1/4 w-72 h-72 bg-accent/10 rounded-full -translate-y-36 blur-3xl"
        animate={{ 
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 2 }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-96 h-96 bg-white/8 rounded-full translate-x-48 translate-y-48 blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
      />

      {/* Main Content Container */}
      <div className="relative">
        <div className="max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
          
          {/* Top Section - Header & CTA */}
          <div className="pt-16 pb-12 text-center">
            
            {/* Header */}
            <motion.div 
              className="mb-10"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
              <motion.span 
                className="text-white/80 text-lg font-semibold tracking-wide uppercase block mb-6"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Get Started
              </motion.span>
              
              <motion.h2 
                className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-8"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              >
                Ready to Optimize Your Project?
              </motion.h2>
              
              <motion.div 
                className="max-w-4xl mx-auto mb-10"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              >
                <p className="text-2xl md:text-3xl text-white/90 leading-relaxed font-light mb-4">
                  Let's discuss how CxSy can bring value to your next development.
                </p>
                <p className="text-xl text-white/70 font-medium">
                  We provide Commissioning and Sustainability Only.
                </p>
              </motion.div>
            </motion.div>

            {/* CTA Button */}
            <motion.div 
              className="mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
            >
              <motion.button
                onClick={scrollToContact}
                className="group bg-accent hover:bg-white text-white hover:text-primary font-bold py-6 px-12 md:py-8 md:px-16 rounded-full text-xl md:text-2xl inline-flex items-center gap-6 border-2 border-transparent hover:border-accent/30 transition-all duration-500"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.25)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Schedule Your Free Consultation</span>
                <motion.svg 
                  className="w-6 h-6 md:w-8 md:h-8" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  animate={{ x: [0, 8, 0] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 2, 
                    ease: "easeInOut",
                    delay: 2 
                  }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </motion.button>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div 
            className="pb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { number: "Free", label: "Initial Consultation", desc: "No obligation assessment" },
                { number: "24hr", label: "Response Time", desc: "Fast professional service" },
                { number: "25+", label: "Years Experience", desc: "Proven track record" }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 p-8 md:p-10 text-center"
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                  transition={{ duration: 0.6, delay: 1.4 + (index * 0.1), ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.02,
                    y: -8,
                    transition: { duration: 0.3 }
                  }}
                >
                  <motion.div 
                    className="text-5xl md:text-6xl font-bold text-white mb-4"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-white/80 text-xl font-semibold mb-3">{stat.label}</div>
                  <div className="text-white/60 text-base">{stat.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Trust Section */}
          <motion.div 
            className="pb-16 border-t border-white/20 pt-12"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 1.8, ease: "easeOut" }}
          >
            <motion.div 
              className="text-center mb-8"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 2 }}
            >
              <p className="text-white/70 text-xl font-medium">Trusted by leading organizations</p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { title: "Fortune 500", subtitle: "Companies" },
                { title: "Healthcare", subtitle: "Systems" },
                { title: "Educational", subtitle: "Institutions" },
                { title: "Government", subtitle: "Facilities" }
              ].map((org, index) => (
                <motion.div 
                  key={index} 
                  className="bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm p-8 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: 2.2 + (index * 0.1), ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    transition: { duration: 0.3 }
                  }}
                >
                  <div className="text-white/90 font-semibold text-lg mb-3">{org.title}</div>
                  <div className="text-white/60 text-base">{org.subtitle}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default CTASection;