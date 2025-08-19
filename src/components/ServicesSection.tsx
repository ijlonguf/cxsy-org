'use client';

import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services: Service[] = [
    {
      id: 'field-services',
      title: 'Field Services',
      description: 'Professional commissioning and facility assessment services.',
      icon: '🔧',
      details: [
        'Commissioning (Cx)',
        'Facility Condition Assessments (FCA)', 
        'Energy Audits',
        'CMMS Implementation'
      ]
    },
    {
      id: 'sustainability-services',
      title: 'Sustainability Services',
      description: 'Comprehensive sustainability and environmental consulting.',
      icon: '🌱',
      details: [
        'Sustainability Reporting',
        'Resilience/Climate Risk Review',
        'ESG Development'
      ]
    },
    {
      id: 'construction-design',
      title: 'Construction Design Services',
      description: 'Expert design review and planning services.',
      icon: '📐',
      details: [
        'Master Planning',
        'Design Review',
        "Owner's Representative"
      ]
    },
    {
      id: 'educational-services',
      title: 'Educational Services',
      description: 'Professional training and curriculum development.',
      icon: '🎓',
      details: [
        'Cx-fy Training',
        'Custom Workshops',
        'Custom Curriculum Development'
      ]
    }
  ];

  const openModal = (service: Service) => {
    setSelectedService(service);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <motion.section 
      id="services" 
      className="py-12 md:py-16 lg:py-20 bg-cxsy-gray"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 px-4">
          <motion.div 
            className="inline-block space-y-6"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              className="text-primary text-base md:text-lg font-semibold tracking-wider uppercase block"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Services
            </motion.span>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-cxsy-charcoal leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              Our Expertise
            </motion.h2>
            <motion.div 
              className="w-24 md:w-32 h-1 md:h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
              initial={{ width: 0 }}
              animate={isInView ? { width: "auto" } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            />
          </motion.div>
          <motion.p 
            className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto mt-12 md:mt-16 leading-relaxed px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          >
            Comprehensive commissioning and sustainability solutions tailored to your project's unique requirements.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-2xl cursor-pointer border border-gray-100 hover:border-primary/20 relative overflow-hidden h-full flex flex-col"
              onClick={() => openModal(service)}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ 
                duration: 0.6, 
                delay: 1.2 + (index * 0.1), 
                ease: "easeOut" 
              }}
              whileHover={{ 
                y: -12,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="relative z-10 flex flex-col h-full space-y-6">
                {/* Icon */}
                <div className="flex justify-center">
                  <motion.div 
                    className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center"
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, -10, 10, 0],
                      transition: { duration: 0.5 }
                    }}
                  >
                    <span className="text-4xl md:text-5xl">{service.icon}</span>
                  </motion.div>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl xl:text-xl 2xl:text-2xl font-heading font-bold text-cxsy-charcoal text-center leading-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <div className="flex-1 flex flex-col justify-between space-y-6">
                  <p className="text-gray-600 text-center leading-relaxed text-base md:text-lg xl:text-base 2xl:text-lg">
                    {service.description}
                  </p>

                  {/* Hover Indicator */}
                  <div className="flex justify-center pt-4">
                    <motion.div 
                      className="flex items-center gap-3 text-primary opacity-0 group-hover:opacity-100 px-4 py-2 rounded-full bg-primary/5"
                      initial={{ y: 8 }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-sm md:text-base font-semibold">Learn More</span>
                      <motion.svg 
                        className="w-4 h-4 md:w-5 md:h-5" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.3 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </motion.svg>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-hidden shadow-2xl animate-slide-up">
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-primary/5 to-accent/5 p-8 border-b border-gray-100">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">{selectedService.icon}</span>
                </div>
                <div>
                  <h3 className="text-3xl font-heading font-bold text-cxsy-charcoal leading-tight">
                    {selectedService.title}
                  </h3>
                  <p className="text-primary font-medium mt-1">Professional Service Detail</p>
                </div>
              </div>
              
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-all duration-300"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 overflow-y-auto max-h-[calc(85vh-200px)]">
              <p className="text-gray-600 mb-8 text-xl leading-relaxed">
                {selectedService.description}
              </p>

              <div className="mb-8">
                <h4 className="text-2xl font-heading font-bold text-cxsy-charcoal mb-6 flex items-center">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full mr-4"></div>
                  Services Include:
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedService.details.map((detail, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-primary/5 transition-colors duration-300">
                      <div className="w-3 h-3 bg-gradient-to-r from-primary to-accent rounded-full flex-shrink-0 mt-2"></div>
                      <span className="text-gray-700 text-lg leading-relaxed">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal CTA */}
              <div className="text-center pt-4 border-t border-gray-100">
                <button
                  onClick={() => {
                    closeModal();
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
                  className="bg-primary hover:bg-accent text-white font-bold py-4 px-8 md:py-5 md:px-12 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-base md:text-lg"
                >
                  Get a Quote for This Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
};

export default ServicesSection;