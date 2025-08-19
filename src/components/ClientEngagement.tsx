'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';

const ClientEngagement: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activePhase, setActivePhase] = useState(0);

  const engagementPhases = [
    {
      phase: 'Discovery & Analysis',
      duration: '1-2 Weeks',
      icon: '🔍',
      description: 'Comprehensive facility assessment and stakeholder requirement gathering to establish project scope and technical baseline.',
      activities: [
        'Site walkthrough and system inventory',
        'Stakeholder interviews and requirement analysis',
        'Historical performance data review',
        'Technical documentation assessment'
      ],
      deliverables: ['Technical Assessment Report', 'Project Scope Definition', 'Risk Analysis Matrix'],
      keyOutcomes: 'Clear understanding of facility challenges and optimization opportunities'
    },
    {
      phase: 'Strategic Planning',
      duration: '2-3 Weeks', 
      icon: '📋',
      description: 'Development of comprehensive technical strategy with detailed implementation roadmap and success metrics.',
      activities: [
        'Technical solution architecture design',
        'Implementation timeline development',
        'Resource allocation and team assignment',
        'Quality assurance protocol establishment'
      ],
      deliverables: ['Master Implementation Plan', 'Technical Specifications', 'Quality Control Framework'],
      keyOutcomes: 'Detailed roadmap with clear milestones and performance targets'
    },
    {
      phase: 'Implementation',
      duration: '4-12 Weeks',
      icon: '⚙️',
      description: 'Systematic execution of technical solutions with continuous monitoring and real-time optimization adjustments.',
      activities: [
        'System commissioning and testing protocols',
        'Performance monitoring and data collection',
        'Technical training and knowledge transfer',
        'Continuous optimization and fine-tuning'
      ],
      deliverables: ['Commissioning Reports', 'Performance Analytics', 'Training Materials'],
      keyOutcomes: 'Fully optimized systems operating at peak efficiency'
    },
    {
      phase: 'Validation & Handover',
      duration: '1-2 Weeks',
      icon: '✅',
      description: 'Comprehensive performance validation with detailed documentation and long-term maintenance strategy.',
      activities: [
        'Final performance verification testing',
        'Documentation compilation and handover',
        'Long-term maintenance plan development',
        'Post-implementation support planning'
      ],
      deliverables: ['Final Performance Report', 'O&M Documentation', 'Support Framework'],
      keyOutcomes: 'Verified performance improvements with sustainable maintenance protocols'
    }
  ];

  const clientTypes = [
    {
      sector: 'Commercial Real Estate',
      icon: '🏢',
      focus: 'Expertise',
      specialization: 'Office buildings, retail centers, mixed-use developments',
      value: 'Operational excellence'
    },
    {
      sector: 'Healthcare Facilities',
      icon: '🏥',
      focus: 'Critical Systems',
      specialization: 'Hospitals, medical centers, research facilities',
      value: 'Mission-critical reliability'
    },
    {
      sector: 'Educational Institutions',
      icon: '🎓',
      focus: 'Sustainability',
      specialization: 'Universities, schools, research campuses',
      value: 'Long-term efficiency'
    },
    {
      sector: 'Industrial & Manufacturing',
      icon: '🏭',
      focus: 'Process Optimization',
      specialization: 'Production facilities, warehouses, distribution centers',
      value: 'System performance'
    }
  ];

  const commitmentAreas = [
    { area: 'Quality Focus', commitment: 'Excellence', description: 'Systematic approach to superior technical outcomes' },
    { area: 'Client Partnership', commitment: 'Collaboration', description: 'Transparent communication and shared success' },
    { area: 'Technical Expertise', commitment: '25+ Years', description: 'Deep industry experience and proven methodologies' },
    { area: 'Continuous Improvement', commitment: 'Innovation', description: 'Evolving practices and emerging technology adoption' }
  ];

  const activePhaseData = engagementPhases[activePhase];

  return (
    <motion.section 
      ref={ref}
      className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-br from-blue-50/30 to-slate-50"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-16 left-20 w-24 h-24 opacity-5"
          animate={{ 
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          <div className="w-full h-full bg-primary rounded-lg transform rotate-45"></div>
        </motion.div>
        
        <motion.div
          className="absolute bottom-32 right-16 w-20 h-20 opacity-5"
          animate={{ 
            y: [0, -30, 0],
            x: [0, 20, 0]
          }}
          transition={{ 
            duration: 14, 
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
            Client Engagement
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight mb-6">
            Strategic Partnership
            <br />
            <span className="text-accent">& Consultation Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Collaborative approach ensuring transparent communication, measurable outcomes, and long-term value creation.
          </p>
        </motion.div>

        {/* Engagement Process Timeline */}
        <div className="mb-20">
          <motion.h3
            className="text-2xl md:text-3xl font-heading font-bold text-cxsy-charcoal mb-8 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full mr-4"></div>
            Engagement Process Framework
          </motion.h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Phase Selection */}
            <div className="lg:col-span-1">
              <div className="space-y-3">
                {engagementPhases.map((phase, index) => (
                  <motion.button
                    key={index}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                      activePhase === index 
                        ? 'bg-primary text-white shadow-lg scale-105' 
                        : 'bg-white hover:bg-primary/5 hover:shadow-md border border-gray-200'
                    }`}
                    onClick={() => setActivePhase(index)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.4 + (index * 0.1), ease: "easeOut" }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`text-2xl p-2 rounded-lg ${
                        activePhase === index ? 'bg-white/20' : 'bg-gray-100'
                      }`}>
                        {phase.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-bold text-base leading-tight ${
                          activePhase === index ? 'text-white' : 'text-cxsy-charcoal'
                        }`}>
                          Phase {index + 1}: {phase.phase}
                        </h4>
                        <p className={`text-sm ${
                          activePhase === index ? 'text-white/80' : 'text-gray-600'
                        }`}>
                          Duration: {phase.duration}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Active Phase Details */}
            <motion.div
              className="lg:col-span-2"
              key={activePhase}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                
                {/* Phase Header */}
                <div className="relative p-8 bg-gradient-to-r from-primary/5 to-accent/5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-heading font-bold text-cxsy-charcoal">
                      {activePhaseData.phase}
                    </h3>
                    <div className="bg-primary/10 rounded-2xl px-3 py-1">
                      <span className="text-primary font-semibold text-sm">{activePhaseData.duration}</span>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {activePhaseData.description}
                  </p>
                  <div className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-xl p-4">
                    <h4 className="font-bold text-cxsy-charcoal mb-2 text-sm uppercase tracking-wider">Key Outcomes</h4>
                    <p className="text-primary font-semibold">{activePhaseData.keyOutcomes}</p>
                  </div>
                </div>

                {/* Phase Content Grid */}
                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Activities */}
                    <div>
                      <h4 className="font-bold text-cxsy-charcoal mb-4 flex items-center">
                        <div className="w-1 h-4 bg-primary rounded-full mr-2"></div>
                        Activities
                      </h4>
                      <div className="space-y-2">
                        {activePhaseData.activities.map((activity, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-start space-x-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.1 }}
                          >
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700 text-sm leading-relaxed">{activity}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <h4 className="font-bold text-cxsy-charcoal mb-4 flex items-center">
                        <div className="w-1 h-4 bg-accent rounded-full mr-2"></div>
                        Deliverables
                      </h4>
                      <div className="space-y-3">
                        {activePhaseData.deliverables.map((deliverable, idx) => (
                          <motion.div
                            key={idx}
                            className="bg-gray-50 rounded-xl p-3"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.3 + (idx * 0.1) }}
                          >
                            <span className="text-gray-700 font-medium text-sm">{deliverable}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Visual Element */}
                    <div>
                      <motion.div
                        className="relative h-32 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-primary/10 to-accent/10"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-6xl opacity-30">{activePhaseData.icon}</div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Client Sectors */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.h3
            className="text-2xl md:text-3xl font-heading font-bold text-cxsy-charcoal mb-8 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <div className="w-1 h-8 bg-gradient-to-b from-accent to-primary rounded-full mr-4"></div>
            Client Sectors & Specializations
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clientTypes.map((client, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-500"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: 1.2 + (index * 0.1), ease: "easeOut" }}
                whileHover={{ y: -4 }}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{client.icon}</div>
                  <h4 className="text-lg font-bold text-cxsy-charcoal mb-2 leading-tight">{client.sector}</h4>
                  <div className="text-lg font-bold text-primary mb-2">{client.focus}</div>
                  <p className="text-xs text-gray-600 mb-4">{client.specialization}</p>
                  <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-2">
                    <span className="text-primary font-semibold text-sm">{client.value}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Performance Testimonial Metrics */}
        <motion.div
          className="bg-gradient-to-r from-cxsy-charcoal to-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' viewBox='0 0 50 50' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M25 0L50 25L25 50L0 25z'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '50px 50px'
            }} />
          </div>

          <div className="relative z-10">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Our Commitment to Excellence
              </h3>
              <p className="text-white/90 text-lg leading-relaxed max-w-3xl mx-auto">
                Building lasting partnerships through technical expertise, transparent collaboration, 
                and unwavering commitment to superior project outcomes.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {commitmentAreas.map((area, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: 1.8 + (index * 0.1), ease: "easeOut" }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-accent mb-3">{area.commitment}</div>
                  <h4 className="text-lg font-bold mb-2">{area.area}</h4>
                  <p className="text-white/80 text-sm leading-relaxed">{area.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="text-center mt-12 pt-8 border-t border-white/20"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 2.2 }}
            >
              <p className="text-white/90 text-lg leading-relaxed">
                Ready to discuss how our experience-driven approach can deliver 
                exceptional results for your next commissioning or sustainability project?
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ClientEngagement;