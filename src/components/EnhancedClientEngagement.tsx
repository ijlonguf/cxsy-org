'use client';

import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const EnhancedClientEngagement: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activePhase, setActivePhase] = useState(0);
  const [hoveredSector, setHoveredSector] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  const engagementPhases = [
    {
      phase: 'Discovery & Analysis',
      duration: '1-2 Weeks',
      icon: '🔍',
      color: 'from-blue-500 to-blue-700',
      bgColor: 'bg-blue-50',
      accentColor: 'text-blue-600',
      description: 'Comprehensive facility assessment and stakeholder requirement gathering to establish project scope and technical baseline.',
      activities: [
        'Site walkthrough and system inventory',
        'Stakeholder interviews and requirement analysis',
        'Historical performance data review',
        'Technical documentation assessment'
      ],
      deliverables: ['Technical Assessment Report', 'Project Scope Definition', 'Risk Analysis Matrix'],
      keyOutcomes: 'Clear understanding of facility challenges and optimization opportunities',
      timeline: '25%'
    },
    {
      phase: 'Strategic Planning',
      duration: '2-3 Weeks', 
      icon: '📋',
      color: 'from-purple-500 to-purple-700',
      bgColor: 'bg-purple-50',
      accentColor: 'text-purple-600',
      description: 'Development of comprehensive technical strategy with detailed implementation roadmap and success metrics.',
      activities: [
        'Technical solution architecture design',
        'Implementation timeline development',
        'Resource allocation and team assignment',
        'Quality assurance protocol establishment'
      ],
      deliverables: ['Master Implementation Plan', 'Technical Specifications', 'Quality Control Framework'],
      keyOutcomes: 'Detailed roadmap with clear milestones and performance targets',
      timeline: '50%'
    },
    {
      phase: 'Implementation',
      duration: '4-12 Weeks',
      icon: '⚙️',
      color: 'from-green-500 to-green-700',
      bgColor: 'bg-green-50',
      accentColor: 'text-green-600',
      description: 'Systematic execution of technical solutions with continuous monitoring and real-time optimization adjustments.',
      activities: [
        'System commissioning and testing protocols',
        'Performance monitoring and data collection',
        'Technical training and knowledge transfer',
        'Continuous optimization and fine-tuning'
      ],
      deliverables: ['Commissioning Reports', 'Performance Analytics', 'Training Materials'],
      keyOutcomes: 'Fully optimized systems operating at peak efficiency',
      timeline: '85%'
    },
    {
      phase: 'Validation & Handover',
      duration: '1-2 Weeks',
      icon: '✅',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      accentColor: 'text-amber-600',
      description: 'Comprehensive performance validation with detailed documentation and long-term maintenance strategy.',
      activities: [
        'Final performance verification testing',
        'Documentation compilation and handover',
        'Long-term maintenance plan development',
        'Post-implementation support planning'
      ],
      deliverables: ['Final Performance Report', 'O&M Documentation', 'Support Framework'],
      keyOutcomes: 'Verified performance improvements with sustainable maintenance protocols',
      timeline: '100%'
    }
  ];

  const clientSectors = [
    {
      sector: 'Commercial Real Estate',
      icon: '🏢',
      focus: 'Operational Excellence',
      specialization: 'Office buildings, retail centers, mixed-use developments',
      value: 'System optimization and energy efficiency',
      color: 'from-blue-500 to-indigo-600',
      features: ['HVAC Optimization', 'Energy Management', 'Smart Building Integration', 'Tenant Comfort']
    },
    {
      sector: 'Healthcare Facilities',
      icon: '🏥',
      focus: 'Critical Systems',
      specialization: 'Hospitals, medical centers, research facilities',
      value: 'Mission-critical reliability and compliance',
      color: 'from-red-500 to-pink-600',
      features: ['Life Safety Systems', '24/7 Reliability', 'Regulatory Compliance', 'Infection Control']
    },
    {
      sector: 'Educational Institutions',
      icon: '🎓',
      focus: 'Sustainability Leadership',
      specialization: 'Universities, schools, research campuses',
      value: 'Long-term efficiency and environmental stewardship',
      color: 'from-green-500 to-emerald-600',
      features: ['Campus-wide Systems', 'Sustainability Goals', 'Student Wellness', 'Operational Efficiency']
    },
    {
      sector: 'Industrial & Manufacturing',
      icon: '🏭',
      focus: 'Process Optimization',
      specialization: 'Production facilities, warehouses, distribution centers',
      value: 'System performance and operational continuity',
      color: 'from-orange-500 to-red-600',
      features: ['Process Continuity', 'Energy Intensive Systems', 'Production Environment', 'Cost Optimization']
    }
  ];

  const commitmentAreas = [
    { 
      area: 'Quality Focus', 
      commitment: 'Excellence', 
      description: 'Systematic approach to superior technical outcomes',
      icon: '🎯'
    },
    { 
      area: 'Client Partnership', 
      commitment: 'Collaboration', 
      description: 'Transparent communication and shared success',
      icon: '🤝'
    },
    { 
      area: 'Technical Expertise', 
      commitment: '25+ Years', 
      description: 'Deep industry experience and proven methodologies',
      icon: '⚡'
    },
    { 
      area: 'Continuous Improvement', 
      commitment: 'Innovation', 
      description: 'Evolving practices and emerging technology adoption',
      icon: '🚀'
    }
  ];

  const activePhaseData = engagementPhases[activePhase];

  // Auto-progress through phases
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePhase((prev) => (prev + 1) % engagementPhases.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [engagementPhases.length]);

  return (
    <motion.section 
      id="engagement"
      ref={ref}
      className="relative py-16 md:py-20 lg:py-24"
      style={{ opacity }}
    >
      {/* Enhanced Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-16 left-20 w-32 h-32 opacity-5"
          animate={{ 
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full bg-primary rounded-xl transform rotate-45"></div>
        </motion.div>
        
        <motion.div
          className="absolute bottom-32 right-16 w-24 h-24 opacity-5"
          animate={{ 
            rotate: [360, 180, 0],
            scale: [1, 0.8, 1.1, 1],
            x: [0, -40, 20, 0],
            y: [0, 40, -20, 0]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full bg-accent rounded-full"></div>
        </motion.div>

        {/* Floating particles */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-primary/20 rounded-full"
            style={{
              left: `${20 + (i * 15)}%`,
              top: `${30 + (i * 10)}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Enhanced Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ y }}
        >
          <motion.span 
            className="text-primary text-lg font-semibold tracking-wider uppercase block mb-4"
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.2em' } : { opacity: 0, letterSpacing: '0.1em' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Client Engagement
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight mb-6"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Strategic Partnership
            <br />
            <span className="text-accent">& Consultation Excellence</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Collaborative methodology ensuring transparent communication, measurable outcomes, and sustainable value creation.
          </motion.p>
        </motion.div>

        {/* Enhanced Engagement Process Timeline */}
        <div className="mb-20">
          <motion.h3
            className="text-3xl md:text-4xl font-heading font-bold text-cxsy-charcoal mb-8 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div 
              className="w-2 h-10 bg-gradient-to-b from-primary to-accent rounded-full mr-4"
              initial={{ height: 0 }}
              animate={isInView ? { height: 40 } : { height: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            />
            Engagement Process Framework
            <motion.div 
              className="w-2 h-10 bg-gradient-to-b from-accent to-primary rounded-full ml-4"
              initial={{ height: 0 }}
              animate={isInView ? { height: 40 } : { height: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            />
          </motion.h3>

          {/* Enhanced Timeline Progress Bar */}
          <motion.div 
            className="relative mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex justify-between items-center mb-4">
              {engagementPhases.map((phase, index) => (
                <motion.button
                  key={index}
                  className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold transition-all duration-500 ${
                    activePhase === index
                      ? `bg-gradient-to-r ${phase.color} text-white shadow-xl scale-110`
                      : `bg-white border-2 ${phase.accentColor.replace('text-', 'border-')} text-gray-400 hover:scale-105`
                  }`}
                  onClick={() => setActivePhase(index)}
                  whileHover={{ scale: activePhase === index ? 1.15 : 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.8 + (index * 0.1) }}
                >
                  <motion.div
                    animate={activePhase === index ? { rotate: [0, 10, -10, 0] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {phase.icon}
                  </motion.div>
                  <motion.div
                    className={`absolute -bottom-12 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      activePhase === index 
                        ? `bg-gradient-to-r ${phase.color} text-white` 
                        : 'bg-gray-100 text-gray-600'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 1 + (index * 0.1) }}
                  >
                    {phase.duration}
                  </motion.div>
                </motion.button>
              ))}
            </div>
            
            {/* Progress Line */}
            <div className="absolute top-8 left-8 right-8 h-1 bg-gray-200 rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: activePhaseData.timeline }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </motion.div>

          {/* Enhanced Phase Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase}
              className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              
              {/* Enhanced Phase Header */}
              <motion.div 
                className={`relative p-8 bg-gradient-to-br ${activePhaseData.bgColor} overflow-hidden`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {/* Animated Background Pattern */}
                <motion.div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `radial-gradient(circle at 25% 25%, ${activePhaseData.accentColor.replace('text-', '')} 2px, transparent 2px)`,
                    backgroundSize: '40px 40px'
                  }}
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      <h3 className="text-3xl font-heading font-bold text-cxsy-charcoal mb-2">
                        Phase {activePhase + 1}: {activePhaseData.phase}
                      </h3>
                      <motion.div 
                        className={`inline-flex items-center px-4 py-2 ${activePhaseData.bgColor} rounded-full border ${activePhaseData.accentColor.replace('text-', 'border-')}`}
                        whileHover={{ scale: 1.05 }}
                      >
                        <motion.div 
                          className={`w-2 h-2 ${activePhaseData.accentColor.replace('text-', 'bg-')} rounded-full mr-3`}
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <span className={`${activePhaseData.accentColor} font-semibold text-sm`}>
                          {activePhaseData.duration}
                        </span>
                      </motion.div>
                    </motion.div>
                    <motion.div 
                      className={`${activePhaseData.bgColor} rounded-3xl p-4 shadow-lg border ${activePhaseData.accentColor.replace('text-', 'border-')}`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      <span className="text-4xl">{activePhaseData.icon}</span>
                    </motion.div>
                  </div>
                  
                  <motion.p 
                    className="text-gray-700 leading-relaxed text-lg mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    {activePhaseData.description}
                  </motion.p>
                  
                  <motion.div 
                    className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-2xl p-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    <h4 className="font-bold text-cxsy-charcoal mb-2 text-sm uppercase tracking-wider">Key Outcomes</h4>
                    <p className={`${activePhaseData.accentColor} font-semibold text-lg`}>
                      {activePhaseData.keyOutcomes}
                    </p>
                  </motion.div>
                </div>
              </motion.div>

              {/* Enhanced Phase Content Grid */}
              <motion.div 
                className="p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Activities */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  >
                    <h4 className="font-bold text-cxsy-charcoal mb-4 flex items-center">
                      <motion.div 
                        className={`w-1 h-5 ${activePhaseData.accentColor.replace('text-', 'bg-')} rounded-full mr-3`}
                        initial={{ height: 0 }}
                        animate={{ height: 20 }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                      />
                      Key Activities
                    </h4>
                    <div className="space-y-3">
                      {activePhaseData.activities.map((activity, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-start space-x-3 group cursor-pointer"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 1 + (idx * 0.1) }}
                          whileHover={{ x: 5 }}
                        >
                          <motion.div 
                            className={`w-2 h-2 ${activePhaseData.accentColor.replace('text-', 'bg-')} rounded-full mt-2 flex-shrink-0`}
                            whileHover={{ scale: 1.5 }}
                          />
                          <span className="text-gray-700 text-sm leading-relaxed group-hover:text-gray-900 transition-colors">
                            {activity}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Deliverables */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1 }}
                  >
                    <h4 className="font-bold text-cxsy-charcoal mb-4 flex items-center">
                      <motion.div 
                        className={`w-1 h-5 ${activePhaseData.accentColor.replace('text-', 'bg-')} rounded-full mr-3`}
                        initial={{ height: 0 }}
                        animate={{ height: 20 }}
                        transition={{ duration: 0.8, delay: 1.1 }}
                      />
                      Deliverables
                    </h4>
                    <div className="space-y-3">
                      {activePhaseData.deliverables.map((deliverable, idx) => (
                        <motion.div
                          key={idx}
                          className={`${activePhaseData.bgColor} rounded-xl p-4 border ${activePhaseData.accentColor.replace('text-', 'border-')} group cursor-pointer`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 1.2 + (idx * 0.1) }}
                          whileHover={{ 
                            scale: 1.05, 
                            boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)" 
                          }}
                        >
                          <span className="text-gray-700 font-medium text-sm group-hover:text-gray-900 transition-colors">
                            {deliverable}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Visual Element */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                  >
                    <h4 className="font-bold text-cxsy-charcoal mb-4">Phase Visualization</h4>
                    <motion.div
                      className={`relative h-48 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br ${activePhaseData.color}`}
                      whileHover={{ scale: 1.02, rotateY: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div 
                          className="text-8xl opacity-30 text-white"
                          animate={{ 
                            rotate: [0, 5, -5, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ 
                            duration: 4, 
                            repeat: Infinity 
                          }}
                        >
                          {activePhaseData.icon}
                        </motion.div>
                      </div>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
                        whileHover={{ opacity: 0.5 }}
                      />
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Enhanced Client Sectors */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.h3
            className="text-3xl md:text-4xl font-heading font-bold text-cxsy-charcoal mb-8 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <motion.div 
              className="w-2 h-10 bg-gradient-to-b from-accent to-primary rounded-full mr-4"
              initial={{ height: 0 }}
              animate={isInView ? { height: 40 } : { height: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
            />
            Client Sectors & Expertise
            <motion.div 
              className="w-2 h-10 bg-gradient-to-b from-primary to-accent rounded-full ml-4"
              initial={{ height: 0 }}
              animate={isInView ? { height: 40 } : { height: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clientSectors.map((client, index) => (
              <motion.div
                key={index}
                className="group relative bg-white rounded-3xl shadow-lg border border-gray-100 p-6 overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: 1.4 + (index * 0.1), ease: "easeOut" }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
                onMouseEnter={() => setHoveredSector(index)}
                onMouseLeave={() => setHoveredSector(null)}
              >
                {/* Background Gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${client.color} opacity-0 group-hover:opacity-10`}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10 text-center">
                  <motion.div 
                    className="text-5xl mb-4"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {client.icon}
                  </motion.div>
                  <motion.h4 
                    className="text-xl font-bold text-cxsy-charcoal mb-2 leading-tight group-hover:text-primary transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    {client.sector}
                  </motion.h4>
                  <motion.div 
                    className="text-lg font-bold text-primary mb-2"
                    animate={hoveredSector === index ? { scale: 1.1 } : { scale: 1 }}
                  >
                    {client.focus}
                  </motion.div>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                    {client.specialization}
                  </p>
                  
                  {/* Features */}
                  <AnimatePresence>
                    {hoveredSector === index && (
                      <motion.div
                        className="mt-4 space-y-2"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {client.features.map((feature, featureIdx) => (
                          <motion.div
                            key={featureIdx}
                            className="flex items-center space-x-2 text-left"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: featureIdx * 0.05 }}
                          >
                            <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                            <span className="text-xs text-gray-700">{feature}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div 
                    className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-3 mt-4"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-primary font-semibold text-sm">{client.value}</span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Commitment Areas */}
        <motion.div
          className="bg-gradient-to-r from-cxsy-charcoal via-slate-800 to-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Enhanced Background Pattern */}
          <motion.div 
            className="absolute inset-0 opacity-10"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            style={{
              backgroundImage: `
                radial-gradient(circle at 20% 30%, white 2px, transparent 2px),
                radial-gradient(circle at 80% 70%, white 1px, transparent 1px),
                radial-gradient(circle at 40% 80%, white 1.5px, transparent 1.5px)
              `,
              backgroundSize: '60px 60px, 40px 40px, 80px 80px'
            }}
          />

          <div className="relative z-10">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              <motion.h3 
                className="text-4xl md:text-5xl font-heading font-bold mb-4"
                whileHover={{ scale: 1.05 }}
              >
                Our Commitment to Excellence
              </motion.h3>
              <motion.p 
                className="text-white/90 text-xl leading-relaxed max-w-4xl mx-auto"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 1.7 }}
              >
                Building lasting partnerships through technical expertise, transparent collaboration, 
                and unwavering commitment to superior project outcomes.
              </motion.p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {commitmentAreas.map((area, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: 1.8 + (index * 0.1), ease: "easeOut" }}
                >
                  <motion.div 
                    className="text-4xl mb-4"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {area.icon}
                  </motion.div>
                  <motion.div 
                    className="text-3xl md:text-4xl font-bold text-accent mb-3"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      opacity: [0.9, 1, 0.9]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  >
                    {area.commitment}
                  </motion.div>
                  <h4 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                    {area.area}
                  </h4>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="text-center mt-12 pt-8 border-t border-white/20"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 2.2 }}
            >
              <motion.p 
                className="text-white/90 text-xl leading-relaxed mb-6"
                whileHover={{ scale: 1.02 }}
              >
                Ready to discuss how our experience-driven approach can deliver 
                exceptional results for your next commissioning or sustainability project?
              </motion.p>
              
              <motion.button
                className="bg-accent hover:bg-accent/90 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-lg"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(46, 204, 113, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 2.4 }}
              >
                Start Your Project Today
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EnhancedClientEngagement;