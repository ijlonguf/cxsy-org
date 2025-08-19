'use client';

import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const EnhancedValueProposition: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeValue, setActiveValue] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [userInteracted, setUserInteracted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const valuePropositions = [
    {
      category: 'Technical Excellence',
      icon: '⚡',
      focus: 'Expert Engineering Solutions',
      color: 'from-primary via-primary/90 to-primary/80',
      accentColor: 'text-primary',
      bgColor: 'bg-primary/5',
      description: 'Deep technical expertise applied to complex building systems commissioning and optimization challenges.',
      qualitativeMetrics: [
        { aspect: 'System Integration', value: 'Comprehensive', icon: '🔧' },
        { aspect: 'Technical Standards', value: 'Industry-Leading', icon: '📋' },
        { aspect: 'Problem Solving', value: 'Advanced', icon: '🎯' }
      ],
      approach: 'Leveraging 25+ years of hands-on experience to deliver systematic approaches that ensure optimal system performance and operational efficiency.',
      differentiator: {
        title: 'Proven Technical Leadership',
        description: 'Expertise gained through decades of complex project delivery',
        image: '/start.jpeg'
      },
      keyStrengths: [
        'Advanced HVAC system optimization',
        'Building automation protocol mastery',
        'Energy management system expertise',
        'Performance validation protocols'
      ]
    },
    {
      category: 'Sustainability Focus',
      icon: '🌱',
      focus: 'Environmental Stewardship',
      color: 'from-accent via-accent/90 to-accent/80',
      accentColor: 'text-accent',
      bgColor: 'bg-accent/5',
      description: 'Forward-thinking sustainability strategies that align environmental responsibility with operational excellence.',
      qualitativeMetrics: [
        { aspect: 'ESG Framework', value: 'Comprehensive', icon: '📊' },
        { aspect: 'Climate Strategy', value: 'Science-Based', icon: '🌍' },
        { aspect: 'Compliance', value: 'Future-Ready', icon: '✅' }
      ],
      approach: 'Developing integrated sustainability programs that balance environmental impact reduction with business objectives through data-driven analysis.',
      differentiator: {
        title: 'Holistic Environmental Approach',
        description: 'Comprehensive ESG integration beyond compliance requirements',
        image: '/second.png'
      },
      keyStrengths: [
        'Carbon footprint quantification',
        'Climate risk scenario analysis',
        'Regulatory compliance mapping',
        'Sustainable technology integration'
      ]
    },
    {
      category: 'Quality Assurance',
      icon: '🔧',
      focus: 'Systematic Excellence',
      color: 'from-primary/80 via-accent/60 to-primary/60',
      accentColor: 'text-primary',
      bgColor: 'bg-gradient-to-r from-primary/5 to-accent/5',
      description: 'Rigorous quality management protocols ensuring consistent delivery of superior technical outcomes.',
      qualitativeMetrics: [
        { aspect: 'Process Rigor', value: 'Systematic', icon: '⚙️' },
        { aspect: 'Documentation', value: 'Comprehensive', icon: '📋' },
        { aspect: 'Validation', value: 'Multi-Level', icon: '🔍' }
      ],
      approach: 'Implementing proven methodologies that prioritize precision, thoroughness, and long-term system reliability across all project phases.',
      differentiator: {
        title: 'Uncompromising Standards',
        description: 'Quality-first approach established through extensive field experience',
        image: '/last.png'
      },
      keyStrengths: [
        'Multi-disciplinary coordination',
        'Code compliance validation',
        'Constructability review',
        'Performance verification testing'
      ]
    },
    {
      category: 'Client Partnership',
      icon: '🤝',
      focus: 'Collaborative Success',
      color: 'from-accent/80 via-primary/60 to-accent/60',
      accentColor: 'text-accent',
      bgColor: 'bg-gradient-to-r from-accent/5 to-primary/5',
      description: 'Building lasting partnerships through transparent communication, knowledge transfer, and shared commitment to excellence.',
      qualitativeMetrics: [
        { aspect: 'Communication', value: 'Transparent', icon: '💬' },
        { aspect: 'Knowledge Transfer', value: 'Comprehensive', icon: '📚' },
        { aspect: 'Partnership Approach', value: 'Collaborative', icon: '🤝' }
      ],
      approach: 'Fostering long-term client relationships by prioritizing understanding, education, and empowerment throughout every engagement.',
      differentiator: {
        title: 'True Partnership Model',
        description: 'Commitment to client success extends beyond project completion',
        image: '/data-schematics.png'
      },
      keyStrengths: [
        'Stakeholder requirement gathering',
        'Technical training delivery',
        'Long-term support planning',
        'Continuous optimization protocols'
      ]
    }
  ];

  const coreStrengths = [
    { strength: 'Technical Leadership', description: 'Quarter-century of expertise in complex systems', focus: 'Experience-Driven' },
    { strength: 'Innovation Focus', description: 'Continuous adoption of emerging technologies', focus: 'Future-Ready' },
    { strength: 'Quality Commitment', description: 'Systematic approach to exceeding industry standards', focus: 'Excellence-First' },
    { strength: 'Client Success', description: 'Dedicated to sustainable long-term value creation', focus: 'Partnership-Focused' }
  ];

  const activeData = valuePropositions[activeValue];

  // Auto-cycle through values only if user hasn't interacted
  useEffect(() => {
    if (userInteracted) return; // Don't auto-cycle if user has interacted
    
    const interval = setInterval(() => {
      if (hoveredIndex === null) {
        setActiveValue((prev) => (prev + 1) % valuePropositions.length);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [hoveredIndex, valuePropositions.length, userInteracted]);

  // Reset user interaction after a long period of inactivity
  useEffect(() => {
    if (!userInteracted) return;
    
    const resetTimer = setTimeout(() => {
      setUserInteracted(false);
    }, 30000); // Reset after 30 seconds of inactivity

    return () => clearTimeout(resetTimer);
  }, [userInteracted, activeValue]);

  return (
    <motion.section 
      id="value"
      ref={ref}
      className="relative py-16 md:py-20 lg:py-24"
      style={{ opacity }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ y }}
        >
          <motion.span 
            className="text-primary text-lg font-semibold tracking-wider uppercase block mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Value Proposition
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Why Choose CxSy
            <br />
            <span className="text-accent">for Your Project Success</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Experience-driven expertise, quality-focused methodology, and partnership-centered approach to technical consulting excellence.
          </motion.p>
        </motion.div>

        {/* Enhanced Interactive Value Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 lg:gap-12 mb-12 md:mb-20">
          
          {/* Enhanced Value Selection Panel */}
          <motion.div
            className="lg:col-span-2 space-y-4"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <motion.h3 
              className="text-2xl font-heading font-bold text-cxsy-charcoal mb-6 flex items-center"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <motion.div 
                className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full mr-4"
                initial={{ height: 0 }}
                animate={isInView ? { height: 32 } : { height: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
              Core Value Areas
            </motion.h3>

            {/* Progress Indicator */}
            <motion.div 
              className="flex space-x-2 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {valuePropositions.map((_, index) => (
                <motion.button
                  key={index}
                  className={`h-1 rounded-full transition-all duration-500 cursor-pointer ${
                    index === activeValue ? 'bg-primary w-12' : 'bg-gray-200 w-3 hover:bg-gray-300'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => {
                    setActiveValue(index);
                    setUserInteracted(true);
                  }}
                />
              ))}
            </motion.div>

            {valuePropositions.map((value, index) => (
              <motion.button
                key={index}
                className={`w-full text-left p-6 rounded-3xl transition-all duration-500 group relative overflow-hidden ${
                  activeValue === index 
                    ? `bg-gradient-to-r ${value.color} text-white shadow-2xl scale-105` 
                    : 'bg-white hover:bg-gray-50 hover:shadow-xl border border-gray-100'
                }`}
                onClick={() => {
                  setActiveValue(index);
                  setUserInteracted(true);
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                whileHover={{ 
                  x: 8,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.8 + (index * 0.1), ease: "easeOut" }}
              >
                {/* Background Pattern */}
                <motion.div
                  className={`absolute inset-0 opacity-10 ${
                    activeValue === index ? 'bg-white/20' : 'bg-primary/5'
                  }`}
                  style={{
                    backgroundImage: `radial-gradient(circle at 20% 50%, currentColor 2px, transparent 2px)`,
                    backgroundSize: '20px 20px'
                  }}
                  animate={activeValue === index ? {
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  } : {}}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative z-10 flex items-center space-x-4">
                  <motion.div 
                    className={`text-3xl p-3 rounded-2xl transition-all duration-300 ${
                      activeValue === index ? 'bg-white/20 scale-110' : 'bg-gray-100'
                    }`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                  >
                    {value.icon}
                  </motion.div>
                  <div className="flex-1">
                    <motion.h4 
                      className={`font-bold text-lg leading-tight mb-1 ${
                        activeValue === index ? 'text-white' : 'text-cxsy-charcoal group-hover:text-primary'
                      }`}
                      animate={activeValue === index ? { scale: 1.02 } : { scale: 1 }}
                    >
                      {value.category}
                    </motion.h4>
                    <p className={`text-sm ${
                      activeValue === index ? 'text-white/90' : 'text-gray-600'
                    }`}>
                      {value.focus}
                    </p>
                  </div>
                  <motion.div 
                    className={`transition-all duration-300 ${
                      activeValue === index ? 'text-white rotate-90 scale-110' : 'text-gray-400 group-hover:text-primary'
                    }`}
                    whileHover={{ rotate: 90, scale: 1.2 }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Enhanced Active Value Display */}
          <motion.div
            className="lg:col-span-3"
            layout
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeValue}
                className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.95 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
                }}
              >
                
                {/* Enhanced Value Header */}
                <motion.div 
                  className={`relative p-8 bg-gradient-to-br ${activeData.bgColor} overflow-hidden`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `radial-gradient(circle at 30% 40%, ${activeData.accentColor.replace('text-', '')} 2px, transparent 2px)`,
                      backgroundSize: '30px 30px'
                    }}
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />

                  <div className="relative z-10">
                    <motion.div 
                      className="flex items-start justify-between mb-6"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      <div>
                        <motion.h3 
                          className="text-3xl md:text-4xl font-heading font-bold text-cxsy-charcoal mb-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          {activeData.category}
                        </motion.h3>
                        <motion.p 
                          className={`${activeData.accentColor} font-bold text-xl`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                        >
                          {activeData.focus}
                        </motion.p>
                      </div>
                      <motion.div 
                        className={`${activeData.bgColor} rounded-3xl p-4 shadow-lg`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <span className="text-4xl">{activeData.icon}</span>
                      </motion.div>
                    </motion.div>
                    
                    <motion.p 
                      className="text-gray-700 leading-relaxed text-lg"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      {activeData.description}
                    </motion.p>
                  </div>
                </motion.div>

                {/* Enhanced Qualitative Metrics */}
                <motion.div 
                  className="p-8 border-b border-gray-100"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <motion.h4 
                    className="text-xl font-heading font-bold text-cxsy-charcoal mb-6 flex items-center"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                  >
                    <motion.div 
                      className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full mr-3"
                      initial={{ height: 0 }}
                      animate={{ height: 24 }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                    />
                    Key Attributes
                  </motion.h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                    {activeData.qualitativeMetrics.map((metric, index) => (
                      <motion.div
                        key={index}
                        className="text-center p-6 bg-gray-50 rounded-3xl group cursor-pointer"
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 + (index * 0.1) }}
                        whileHover={{ 
                          scale: 1.05, 
                          backgroundColor: "#f8fafc",
                          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                        }}
                      >
                        <motion.div 
                          className="text-3xl mb-3"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                        >
                          {metric.icon}
                        </motion.div>
                        <motion.div 
                          className={`text-xl font-bold ${activeData.accentColor} mb-2`}
                          whileHover={{ scale: 1.1 }}
                        >
                          {metric.value}
                        </motion.div>
                        <p className="text-sm text-gray-600 font-medium">
                          {metric.aspect}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Enhanced Content Grid */}
                <motion.div 
                  className="p-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Approach */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 1.1 }}
                    >
                      <h4 className="text-xl font-heading font-bold text-cxsy-charcoal mb-4">
                        Our Approach
                      </h4>
                      <p className="text-gray-700 leading-relaxed mb-6">
                        {activeData.approach}
                      </p>
                      
                      {/* Key Strengths */}
                      <h5 className="text-sm font-bold text-gray-600 mb-3 uppercase tracking-wider">
                        Key Strengths
                      </h5>
                      <div className="space-y-2">
                        {activeData.keyStrengths.map((strength, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-center space-x-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 1.2 + (idx * 0.1) }}
                          >
                            <motion.div 
                              className={`w-2 h-2 ${activeData.accentColor.replace('text-', 'bg-')} rounded-full`}
                              whileHover={{ scale: 1.5 }}
                            />
                            <span className="text-gray-700 text-sm">{strength}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Differentiator with Enhanced Image */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 1.2 }}
                    >
                      <h4 className="text-xl font-heading font-bold text-cxsy-charcoal mb-4 flex items-center">
                        <motion.div 
                          className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full mr-3"
                          initial={{ height: 0 }}
                          animate={{ height: 24 }}
                          transition={{ duration: 0.8, delay: 1.3 }}
                        />
                        {activeData.differentiator.title}
                      </h4>
                      
                      <motion.div 
                        className="flex items-start space-x-6"
                        whileHover={{ scale: 1.02 }}
                      >
                        <motion.div
                          className="relative w-28 h-28 rounded-3xl overflow-hidden shadow-xl flex-shrink-0"
                          whileHover={{ 
                            scale: 1.1, 
                            rotate: 2,
                            boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.2)"
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <Image
                            src={activeData.differentiator.image}
                            alt={activeData.differentiator.title}
                            fill
                            className="object-cover"
                            sizes="112px"
                          />
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
                            whileHover={{ opacity: 0.5 }}
                          />
                        </motion.div>
                        <div>
                          <motion.p 
                            className="text-gray-700 leading-relaxed"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 1.4 }}
                          >
                            {activeData.differentiator.description}
                          </motion.p>
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Enhanced Core Strengths with Progress Bars */}
        <motion.div
          className="bg-gradient-to-r from-cxsy-charcoal via-slate-800 to-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Enhanced Background Pattern */}
          <motion.div 
            className="absolute inset-0 opacity-10"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            style={{
              backgroundImage: `
                radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                radial-gradient(circle at 75% 75%, white 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px, 30px 30px'
            }}
          />

          <div className="relative z-10">
            <motion.h3
              className="text-4xl md:text-5xl font-heading font-bold mb-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              Built on 25+ Years of Excellence
            </motion.h3>
            
            <motion.p
              className="text-white/90 text-xl leading-relaxed text-center mb-12 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              Experience matters. Quality endures. Partnership succeeds.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {coreStrengths.map((strength, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: 1.2 + (index * 0.1), ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.05, 
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    borderColor: "rgba(255, 255, 255, 0.3)"
                  }}
                >
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-xl text-white leading-tight">
                        {strength.strength}
                      </h4>
                      <motion.div 
                        className="text-sm font-bold text-accent bg-white/10 px-3 py-1 rounded-full"
                        whileHover={{ scale: 1.05 }}
                      >
                        {strength.focus}
                      </motion.div>
                    </div>
                  </div>
                  
                  <p className="text-white/90 leading-relaxed">
                    {strength.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EnhancedValueProposition;