'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

interface Credential {
  title: string;
  description: string;
  icon: string;
}

const AboutSection: React.FC = () => {
  const [hoveredCredential, setHoveredCredential] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const credentials: Credential[] = [
    {
      title: 'Certified Energy Manager (CEM)',
      description: 'Professional certification demonstrating expertise in energy auditing, project management, and energy systems optimization.',
      icon: '⚡'
    },
    {
      title: 'LEED AP O+M',
      description: 'LEED Accredited Professional with specialty in Operations + Maintenance, focusing on sustainable building operations.',
      icon: '🏢'
    },
    {
      title: 'Qualified Commissioning Process Provider (QCxP)',
      description: 'Certified to lead comprehensive commissioning processes ensuring building systems perform as designed.',
      icon: '🔧'
    },
    {
      title: 'Lean Six Sigma Black Belt',
      description: 'Advanced certification in process improvement methodologies for operational excellence and waste reduction.',
      icon: '📊'
    }
  ];

  return (
    <motion.section 
      id="about" 
      className="py-12 md:py-16 lg:py-20 bg-white"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column - Image */}
          <motion.div 
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <motion.div 
              className="relative h-[450px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Image
                src="/second.png" 
                alt="Professional team working on sustainable building project"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cxsy-charcoal/40 via-transparent to-transparent"></div>
              
              {/* Professional Badge */}
              <motion.div 
                className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-primary text-sm font-bold uppercase tracking-wider">Professional</div>
                <div className="text-cxsy-charcoal font-semibold">Consulting</div>
              </motion.div>
            </motion.div>
            
            {/* Floating Stats Cards */}
            <motion.div 
              className="absolute -bottom-8 -right-8 bg-gradient-to-br from-primary to-primary/90 text-white p-8 rounded-2xl shadow-2xl backdrop-blur-sm border border-white/10"
              initial={{ opacity: 0, y: 60, rotate: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 60, rotate: -10 }}
              transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.05,
                rotate: [0, -2, 2, 0],
                transition: { duration: 0.5 }
              }}
            >
              <motion.div 
                className="text-4xl font-bold mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 2 }}
              >
                25+
              </motion.div>
              <div className="text-sm opacity-90 font-medium">Years Experience</div>
            </motion.div>
            
            <motion.div 
              className="absolute -top-8 -left-8 bg-gradient-to-br from-accent to-accent/90 text-white p-8 rounded-2xl shadow-2xl backdrop-blur-sm border border-white/10"
              initial={{ opacity: 0, y: -60, rotate: 10 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: -60, rotate: 10 }}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.05,
                rotate: [0, 2, -2, 0],
                transition: { duration: 0.5 }
              }}
            >
              <motion.div 
                className="text-4xl font-bold mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 2.5 }}
              >
                500+
              </motion.div>
              <div className="text-sm opacity-90 font-medium">Projects Completed</div>
            </motion.div>
            
            {/* Decorative Elements */}
            <motion.div 
              className="absolute top-1/2 -left-4 w-8 h-8 bg-primary/20 rounded-full blur-sm"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div 
              className="absolute bottom-1/4 -right-2 w-6 h-6 bg-accent/30 rounded-full blur-sm"
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
            />
          </motion.div>

          {/* Right Column - Content */}
          <motion.div 
            className="space-y-6 md:space-y-8 lg:space-y-10 order-1 lg:order-2 flex flex-col justify-center"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          >
            {/* Section Label */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
              <span className="text-primary text-sm md:text-lg font-semibold tracking-wider uppercase mb-6 block">About CxSy</span>
              <motion.div 
                className="w-16 md:w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"
                initial={{ width: 0 }}
                animate={isInView ? { width: "auto" } : { width: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              />
            </motion.div>

            {/* Headline */}
            <motion.div 
              className="space-y-6 md:space-y-8"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight">
                Decades of Experience.{' '}
                <motion.span 
                  className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 1, delay: 1.3 }}
                >
                  Unparalleled Results.
                </motion.span>
              </h2>
              
              <p className="text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed">
                With over 25 years of combined experience in commissioning and sustainability consulting, 
                CxSy brings deep technical expertise and proven methodologies to every project. Our 
                commitment to excellence ensures your building systems perform optimally from day one 
                and throughout their operational lifecycle.
              </p>
            </motion.div>

            {/* Key Credentials */}
            <motion.div 
              className="space-y-6 md:space-y-8"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
            >
              <motion.h3 
                className="text-2xl md:text-3xl font-heading font-bold text-cxsy-charcoal flex items-center"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-1 h-8 md:h-10 bg-gradient-to-b from-primary to-accent rounded-full mr-4"
                  initial={{ height: 0 }}
                  animate={isInView ? { height: "auto" } : { height: 0 }}
                  transition={{ duration: 0.6, delay: 1.6 }}
                />
                Professional Certifications
              </motion.h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {credentials.map((credential, index) => (
                  <motion.div
                    key={index}
                    className="relative group cursor-pointer"
                    onMouseEnter={() => setHoveredCredential(credential.title)}
                    onMouseLeave={() => setHoveredCredential(null)}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 1.8 + (index * 0.1), 
                      ease: "easeOut" 
                    }}
                    whileHover={{ 
                      y: -8,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                  >
                    <div className="bg-gradient-to-br from-gray-50 to-white p-5 md:p-6 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-500 h-full flex flex-col">
                      <div className="flex items-start space-x-4 mb-4">
                        <motion.div 
                          className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center text-xl md:text-2xl flex-shrink-0 mt-1"
                          whileHover={{ 
                            scale: 1.1,
                            rotate: [0, -10, 10, 0],
                            transition: { duration: 0.5 }
                          }}
                        >
                          {credential.icon}
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-heading font-bold text-cxsy-charcoal group-hover:text-primary transition-colors duration-300 text-base md:text-lg leading-tight mb-2">
                            {credential.title}
                          </h4>
                          <p className="text-gray-600 text-sm md:text-base line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed">
                            {credential.description.substring(0, 60)}...
                          </p>
                        </div>
                        <motion.div 
                          className="text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 flex-shrink-0"
                          initial={{ x: 8 }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </motion.div>
                      </div>
                    </div>
                    
                    {/* Tooltip */}
                    {hoveredCredential === credential.title && (
                      <motion.div 
                        className="absolute left-0 top-full mt-4 w-full bg-cxsy-charcoal text-white p-6 rounded-2xl shadow-2xl z-10 border border-primary/20"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      >
                        <div className="absolute -top-2 left-6 w-4 h-4 bg-cxsy-charcoal transform rotate-45 border-l border-t border-primary/20"></div>
                        <p className="text-base leading-relaxed">{credential.description}</p>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Call to Action */}
            <div className="pt-6 md:pt-8 border-t border-gray-100">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 md:gap-8">
                <div className="flex-1">
                  <h4 className="text-xl md:text-2xl font-heading font-bold text-cxsy-charcoal mb-3">
                    Ready to Work Together?
                  </h4>
                  <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                    Let's discuss how our expertise can benefit your next project.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      const navHeight = 96;
                      const elementPosition = contactSection.offsetTop - navHeight;
                      window.scrollTo({
                        top: elementPosition,
                        behavior: 'smooth'
                      });
                    }
                  }}
                  className="group bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-white font-bold py-4 px-8 md:py-5 md:px-12 rounded-full transition-all duration-500 transform hover:scale-105 hover:shadow-xl inline-flex items-center space-x-3 text-base md:text-lg whitespace-nowrap"
                >
                  <span>Partner With Us</span>
                  <svg 
                    className="w-5 h-5 md:w-6 md:h-6 transform group-hover:translate-x-2 transition-transform duration-500" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;