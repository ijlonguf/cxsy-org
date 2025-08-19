'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';

const TechnicalServicesOverview: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeService, setActiveService] = useState<string>('field-services');

  const services = [
    {
      id: 'field-services',
      title: 'Field Services',
      subtitle: 'Commissioning & Assessment Excellence',
      icon: '⚙️',
      image: '/server-scan.png',
      processSteps: ['Initial Assessment', 'System Analysis', 'Performance Testing', 'Documentation'],
      capabilities: [
        'Commissioning (Cx)',
        'Facility Condition Assessments (FCA)',
        'Energy Audits',
        'CMMS Implementation'
      ],
      technicalDepth: 'Advanced HVAC systems analysis, building automation integration, and performance optimization protocols.',
      value: 'Rigorous commissioning expertise'
    },
    {
      id: 'sustainability',
      title: 'Sustainability Services',
      subtitle: 'ESG & Climate Risk Analysis',
      icon: '🌿',
      image: '/data-schematics.png',
      processSteps: ['Baseline Analysis', 'Risk Assessment', 'Strategy Development', 'Implementation'],
      capabilities: [
        'Sustainability Reporting',
        'Resilience/Climate Risk Review',
        'ESG Development'
      ],
      technicalDepth: 'Comprehensive environmental impact modeling, carbon footprint analysis, and regulatory compliance frameworks.',
      value: 'Sustainable future focused'
    },
    {
      id: 'construction',
      title: 'Construction Design Services',
      subtitle: 'Master Planning & Design Review',
      icon: '📐',
      image: '/last.png',
      processSteps: ['Design Review', 'Technical Analysis', 'Optimization', 'Quality Assurance'],
      capabilities: [
        'Master Planning',
        'Design Review',
        "Owner's Representative"
      ],
      technicalDepth: 'Detailed constructability analysis, system integration planning, and multi-disciplinary coordination.',
      value: 'Strategic design excellence'
    },
    {
      id: 'educational',
      title: 'Educational Services',
      subtitle: 'Professional Development & Training',
      icon: '🎓',
      image: '/second.png',
      processSteps: ['Needs Assessment', 'Curriculum Design', 'Delivery', 'Certification'],
      capabilities: [
        'Cx-fy Training',
        'Custom Workshops',
        'Custom Curriculum Development'
      ],
      technicalDepth: 'Industry-specific training protocols, competency-based learning frameworks, and professional certification pathways.',
      value: 'Knowledge transfer mastery'
    }
  ];

  const activeServiceData = services.find(s => s.id === activeService) || services[0];

  return (
    <motion.section 
      id="technical-services"
      ref={ref}
      className="relative py-16 md:py-20 lg:py-24 overflow-hidden"
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-16">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-primary text-lg font-semibold tracking-wider uppercase block mb-4">
            Technical Services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight mb-6">
            Advanced Commissioning
            <br />
            <span className="text-primary">& Sustainability Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Over 25 years of deep technical expertise in advanced commissioning and sustainability solutions for complex building systems.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          
          {/* Service Selection Panel */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <div className="space-y-4">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  className={`group cursor-pointer rounded-2xl border-2 transition-all duration-500 ${
                    activeService === service.id 
                      ? 'border-primary bg-primary/5 shadow-lg' 
                      : 'border-gray-200 bg-white hover:border-primary/30 hover:shadow-md'
                  }`}
                  onClick={() => setActiveService(service.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.5 + (index * 0.1), ease: "easeOut" }}
                >
                  <div className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${
                        activeService === service.id 
                          ? 'bg-primary text-white' 
                          : 'bg-gray-100 group-hover:bg-primary/10'
                      }`}>
                        {service.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-lg font-heading font-bold leading-tight mb-1 transition-colors duration-300 ${
                          activeService === service.id 
                            ? 'text-primary' 
                            : 'text-cxsy-charcoal group-hover:text-primary'
                        }`}>
                          {service.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {service.subtitle}
                        </p>
                      </div>
                      <div className={`transition-all duration-300 ${
                        activeService === service.id ? 'text-primary rotate-90' : 'text-gray-400 group-hover:text-primary'
                      }`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Active Service Detail Panel */}
          <motion.div
            className="lg:col-span-2"
            key={activeService}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              
              {/* Service Header */}
              <div className="relative p-8 bg-gradient-to-r from-primary/5 to-accent/5">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-cxsy-charcoal mb-2">
                      {activeServiceData.title}
                    </h3>
                    <p className="text-primary font-semibold text-lg">
                      {activeServiceData.subtitle}
                    </p>
                  </div>
                  <div className="bg-primary/10 rounded-2xl p-4">
                    <span className="text-3xl">{activeServiceData.icon}</span>
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-4">
                  {activeServiceData.technicalDepth}
                </p>
                
                <div className="inline-flex items-center px-4 py-2 bg-white rounded-full border border-primary/20">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  <span className="text-primary font-semibold text-sm">
                    {activeServiceData.value}
                  </span>
                </div>
              </div>

              {/* Process Flow */}
              <div className="p-8 border-b border-gray-100">
                <h4 className="text-xl font-heading font-bold text-cxsy-charcoal mb-6 flex items-center">
                  <div className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full mr-3"></div>
                  Technical Process Flow
                </h4>
                
                {/* Desktop Process Flow */}
                <div className="hidden md:flex items-center justify-between">
                  {activeServiceData.processSteps.map((step, index) => (
                    <div key={index} className="flex items-center">
                      <motion.div
                        className="relative"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-max">
                          <span className="text-xs text-gray-600 font-medium">{step}</span>
                        </div>
                      </motion.div>
                      
                      {index < activeServiceData.processSteps.length - 1 && (
                        <motion.div
                          className="flex-1 h-0.5 bg-gradient-to-r from-primary/60 to-accent/60 mx-4"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Mobile Process Flow */}
                <div className="md:hidden space-y-4">
                  {activeServiceData.processSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-4"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-sm text-gray-700 font-medium">{step}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Technical Capabilities */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Capabilities List */}
                  <div>
                    <h4 className="text-lg font-heading font-bold text-cxsy-charcoal mb-4">
                      Core Capabilities
                    </h4>
                    <div className="space-y-3">
                      {activeServiceData.capabilities.map((capability, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                          <span className="text-gray-700 font-medium">{capability}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Image */}
                  <div className="relative">
                    <motion.div
                      className="relative h-48 rounded-2xl overflow-hidden shadow-lg"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={activeServiceData.image}
                        alt={`${activeServiceData.title} technical illustration`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default TechnicalServicesOverview;