'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';

const ValueProposition: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeValue, setActiveValue] = useState(0);

  const valuePropositions = [
    {
      category: 'Technical Excellence',
      icon: '⚡',
      focus: 'Expert Engineering Solutions',
      description: 'Deep technical expertise applied to complex building systems commissioning and optimization challenges.',
      qualitativeMetrics: [
        { aspect: 'System Integration', value: 'Comprehensive' },
        { aspect: 'Technical Standards', value: 'Industry-Leading' },
        { aspect: 'Problem Solving', value: 'Advanced' }
      ],
      approach: 'Leveraging 25+ years of hands-on experience to deliver systematic approaches that ensure optimal system performance and operational efficiency.',
      differentiator: {
        title: 'Proven Technical Leadership',
        description: 'Expertise gained through decades of complex project delivery',
        image: '/start.jpeg'
      }
    },
    {
      category: 'Sustainability Focus',
      icon: '🌱',
      focus: 'Environmental Stewardship',
      description: 'Forward-thinking sustainability strategies that align environmental responsibility with operational excellence.',
      qualitativeMetrics: [
        { aspect: 'ESG Framework', value: 'Comprehensive' },
        { aspect: 'Climate Strategy', value: 'Science-Based' },
        { aspect: 'Compliance', value: 'Future-Ready' }
      ],
      approach: 'Developing integrated sustainability programs that balance environmental impact reduction with business objectives through data-driven analysis.',
      differentiator: {
        title: 'Holistic Environmental Approach',
        description: 'Comprehensive ESG integration beyond compliance requirements',
        image: '/second.png'
      }
    },
    {
      category: 'Quality Assurance',
      icon: '🔧',
      focus: 'Systematic Excellence',
      description: 'Rigorous quality management protocols ensuring consistent delivery of superior technical outcomes.',
      qualitativeMetrics: [
        { aspect: 'Process Rigor', value: 'Systematic' },
        { aspect: 'Documentation', value: 'Comprehensive' },
        { aspect: 'Validation', value: 'Multi-Level' }
      ],
      approach: 'Implementing proven methodologies that prioritize precision, thoroughness, and long-term system reliability across all project phases.',
      differentiator: {
        title: 'Uncompromising Standards',
        description: 'Quality-first approach established through extensive field experience',
        image: '/last.png'
      }
    },
    {
      category: 'Client Partnership',
      icon: '🤝',
      focus: 'Collaborative Success',
      description: 'Building lasting partnerships through transparent communication, knowledge transfer, and shared commitment to excellence.',
      qualitativeMetrics: [
        { aspect: 'Communication', value: 'Transparent' },
        { aspect: 'Knowledge Transfer', value: 'Comprehensive' },
        { aspect: 'Partnership Approach', value: 'Collaborative' }
      ],
      approach: 'Fostering long-term client relationships by prioritizing understanding, education, and empowerment throughout every engagement.',
      differentiator: {
        title: 'True Partnership Model',
        description: 'Commitment to client success extends beyond project completion',
        image: '/data-schematics.png'
      }
    }
  ];

  const coreStrengths = [
    { strength: 'Technical Leadership', description: 'Quarter-century of expertise in complex systems' },
    { strength: 'Innovation Focus', description: 'Continuous adoption of emerging technologies and methodologies' },
    { strength: 'Quality Commitment', description: 'Systematic approach to exceeding industry standards' },
    { strength: 'Client Success', description: 'Dedicated to sustainable long-term value creation' }
  ];

  const activeData = valuePropositions[activeValue];

  return (
    <motion.section 
      ref={ref}
      className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 to-blue-50/20"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 left-10 w-20 h-20 opacity-5"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          <div className="w-full h-full bg-primary rounded-lg"></div>
        </motion.div>
        
        <motion.div
          className="absolute bottom-20 right-20 w-16 h-16 opacity-5"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity, 
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full bg-accent rounded-full"></div>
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
            Value Proposition
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight mb-6">
            Why Choose CxSy
            <br />
            <span className="text-accent">for Your Project Success</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Experience-driven expertise, quality-focused methodology, and partnership-centered approach to technical consulting excellence.
          </p>
        </motion.div>

        {/* Value Proposition Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-20">
          
          {/* Value Selection Panel */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <h3 className="text-2xl font-heading font-bold text-cxsy-charcoal mb-6">
              Core Value Areas
            </h3>
            <div className="space-y-3">
              {valuePropositions.map((value, index) => (
                <motion.button
                  key={index}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                    activeValue === index 
                      ? 'bg-primary text-white shadow-lg scale-105' 
                      : 'bg-white hover:bg-primary/5 hover:shadow-md border border-gray-200'
                  }`}
                  onClick={() => setActiveValue(index)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.1), ease: "easeOut" }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`text-2xl p-2 rounded-lg ${
                      activeValue === index ? 'bg-white/20' : 'bg-gray-100'
                    }`}>
                      {value.icon}
                    </div>
                    <div>
                      <h4 className={`font-bold text-base leading-tight ${
                        activeValue === index ? 'text-white' : 'text-cxsy-charcoal'
                      }`}>
                        {value.category}
                      </h4>
                      <p className={`text-sm ${
                        activeValue === index ? 'text-white/80' : 'text-gray-600'
                      }`}>
                        {value.focus}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Active Value Display */}
          <motion.div
            className="lg:col-span-2"
            key={activeValue}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              
              {/* Value Header */}
              <div className="relative p-8 bg-gradient-to-r from-primary/5 to-accent/5">
                <div className="mb-6">
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-cxsy-charcoal mb-2">
                    {activeData.category}
                  </h3>
                  <p className="text-primary font-semibold text-lg mb-4">
                    {activeData.focus}
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    {activeData.description}
                  </p>
                </div>
              </div>

              {/* Qualitative Metrics */}
              <div className="p-8 border-b border-gray-100">
                <h4 className="text-lg font-heading font-bold text-cxsy-charcoal mb-4 flex items-center">
                  <div className="w-1 h-5 bg-gradient-to-b from-primary to-accent rounded-full mr-3"></div>
                  Key Attributes
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  {activeData.qualitativeMetrics.map((metric, index) => (
                    <motion.div
                      key={index}
                      className="text-center p-4 bg-gray-50 rounded-2xl"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <div className="text-lg font-bold text-primary mb-2">
                        {metric.value}
                      </div>
                      <p className="text-sm text-gray-600 font-medium">
                        {metric.aspect}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Approach & Differentiator */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Approach */}
                  <div>
                    <h4 className="text-lg font-heading font-bold text-cxsy-charcoal mb-4">
                      Our Approach
                    </h4>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      {activeData.approach}
                    </p>
                  </div>

                  {/* Differentiator with Image */}
                  <div>
                    <h4 className="text-lg font-heading font-bold text-cxsy-charcoal mb-4 flex items-center">
                      <div className="w-1 h-5 bg-gradient-to-b from-primary to-accent rounded-full mr-3"></div>
                      {activeData.differentiator.title}
                    </h4>
                    
                    <div className="flex items-start space-x-4">
                      <motion.div
                        className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-lg flex-shrink-0"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Image
                          src={activeData.differentiator.image}
                          alt={activeData.differentiator.title}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </motion.div>
                      <div>
                        <p className="text-gray-700 leading-relaxed">
                          {activeData.differentiator.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Strengths Summary */}
        <motion.div
          className="bg-gradient-to-r from-cxsy-charcoal to-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpolygon points='15,0 30,15 15,30 0,15'/%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="relative z-10">
            <motion.h3
              className="text-3xl md:text-4xl font-heading font-bold mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              Built on 25+ Years of Excellence
            </motion.h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {coreStrengths.map((strength, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: 1.2 + (index * 0.1), ease: "easeOut" }}
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="font-bold text-lg mb-3 text-white leading-tight">
                    {strength.strength}
                  </h4>
                  <p className="text-white/90 leading-relaxed">
                    {strength.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="text-center mt-8 pt-8 border-t border-white/20"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              <p className="text-white/90 text-lg leading-relaxed">
                Experience matters. Quality endures. Partnership succeeds.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ValueProposition;