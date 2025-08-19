'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const CoreCompetencies: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const competencies = [
    {
      category: 'Building Systems Integration',
      icon: '🏗️',
      description: 'Advanced HVAC, electrical, and automation systems integration with focus on operational efficiency.',
      methodologies: [
        'Multi-zone load analysis and optimization',
        'Building automation protocol integration (BACnet, Modbus, LonWorks)',
        'Energy management system commissioning',
        'Advanced control sequence verification'
      ],
      complexity: 'High',
      technicalStandards: ['ASHRAE 90.1', 'ASHRAE 202', 'NIST Cybersecurity Framework'],
      valueProposition: {
        focus: 'Operational Excellence',
        approach: 'Systems Integration',
        outcome: 'Peak Performance'
      }
    },
    {
      category: 'Sustainability & ESG Analytics',
      icon: '📊',
      description: 'Comprehensive environmental impact analysis and ESG framework development for regulatory compliance.',
      methodologies: [
        'Life cycle assessment (LCA) modeling',
        'Carbon footprint quantification (Scope 1, 2, 3)',
        'Climate risk scenario analysis',
        'Regulatory compliance mapping (SEC, TCFD, GRI)'
      ],
      complexity: 'Very High',
      technicalStandards: ['ISO 14040', 'TCFD Framework', 'GHG Protocol', 'SASB Standards'],
      valueProposition: {
        focus: 'Environmental Impact',
        approach: 'Data-Driven Analysis',
        outcome: 'Regulatory Compliance'
      }
    },
    {
      category: 'Design Review & QA/QC',
      icon: '🔍',
      description: 'Systematic design validation and quality assurance across multi-disciplinary engineering systems.',
      methodologies: [
        'Constructability review and analysis',
        'Multi-disciplinary coordination verification',
        'Code compliance validation (IBC, NFPA, ADA)',
        'Value engineering optimization'
      ],
      complexity: 'High',
      technicalStandards: ['IBC 2021', 'NFPA 101', 'ADA Standards', 'ASHRAE Standards'],
      valueProposition: {
        focus: 'Design Integrity',
        approach: 'Quality Assurance',
        outcome: 'Project Success'
      }
    },
    {
      category: 'Training & Development',
      icon: '🎯',
      description: 'Professional competency development and certification programs for technical staff.',
      methodologies: [
        'Competency-based learning framework',
        'Hands-on technical skill development',
        'Industry certification preparation',
        'Continuous professional development (CPD)'
      ],
      complexity: 'Medium',
      technicalStandards: ['BCXP Standards', 'ASHRAE Learning Institute', 'USGBC Education'],
      valueProposition: {
        focus: 'Knowledge Transfer',
        approach: 'Competency-Based',
        outcome: 'Professional Growth'
      }
    }
  ];

  return (
    <motion.section 
      id="competencies"
      ref={ref}
      className="relative py-16 md:py-20 lg:py-24"
    >
      {/* Floating Technical Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-10 w-32 h-32 opacity-5"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          <div className="w-full h-full border-2 border-primary rounded-full relative">
            <div className="absolute inset-2 border border-accent rounded-full">
              <div className="absolute inset-2 bg-primary/20 rounded-full"></div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-primary text-lg font-semibold tracking-wider uppercase block mb-4">
            Core Competencies
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight mb-6">
            Technical Methodologies
            <br />
            <span className="text-accent">& Advanced Analytics</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Sophisticated analytical frameworks and proven methodologies delivering precision results across complex engineering systems.
          </p>
        </motion.div>

        {/* Competencies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
          {competencies.map((competency, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
              whileHover={{ y: -8 }}
            >
              
              {/* Competency Header */}
              <div className="relative p-8 bg-gradient-to-br from-slate-50 to-blue-50/50">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center text-2xl mr-4">
                        {competency.icon}
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-heading font-bold text-cxsy-charcoal leading-tight">
                          {competency.category}
                        </h3>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      {competency.description}
                    </p>
                  </div>
                </div>
                
                {/* Value Proposition Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {Object.entries(competency.valueProposition).map(([key, value], idx) => (
                    <div key={idx} className="text-center sm:text-center">
                      <div className="text-sm font-bold text-primary mb-1">{value}</div>
                      <div className="text-xs text-gray-600 capitalize font-medium">{key.replace('_', ' ')}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Methodologies */}
              <div className="p-8">
                <h4 className="text-lg font-heading font-bold text-cxsy-charcoal mb-4 flex items-center">
                  <div className="w-1 h-5 bg-gradient-to-b from-primary to-accent rounded-full mr-3"></div>
                  Technical Methodologies
                </h4>
                
                <div className="space-y-3 mb-6">
                  {competency.methodologies.map((methodology, methodIdx) => (
                    <motion.div
                      key={methodIdx}
                      className="flex items-start space-x-3 group/item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, delay: (index * 0.2) + (methodIdx * 0.1) }}
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center mt-1 group-hover/item:from-primary group-hover/item:to-accent transition-all duration-300">
                        <div className="w-2 h-2 bg-primary rounded-full group-hover/item:bg-white transition-colors duration-300"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed font-medium">{methodology}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Technical Standards */}
                <div className="border-t border-gray-100 pt-6">
                  <h5 className="text-sm font-bold text-gray-600 mb-3 uppercase tracking-wider">
                    Technical Standards & Frameworks
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {competency.technicalStandards.map((standard, stdIdx) => (
                      <motion.span
                        key={stdIdx}
                        className="px-3 py-1 bg-gray-100 hover:bg-primary/10 rounded-full text-xs font-semibold text-gray-700 hover:text-primary transition-all duration-300 cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {standard}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Overlay Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        {/* Technical Integration Showcase */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-cxsy-charcoal to-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v20h20zM0 20v20h20c0-11.046-8.954-20-20-20z'/%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Integrated Technical Excellence
              </h3>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                Our multidisciplinary approach combines advanced engineering analysis, 
                sustainability frameworks, and quality assurance protocols to deliver 
                comprehensive solutions that exceed industry standards.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent mb-2">25+</div>
                  <div className="text-white/80 text-sm">Years Industry Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent mb-2">Expert</div>
                  <div className="text-white/80 text-sm">Technical Leadership</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <motion.div
                className="relative h-64 rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/data-schematics.png"
                  alt="Technical systems integration diagram"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CoreCompetencies;