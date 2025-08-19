'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';

const PerformanceMetrics: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeMetric, setActiveMetric] = useState(0);

  const performanceData = [
    {
      category: 'Energy Optimization',
      icon: '⚡',
      primaryMetric: '35%',
      primaryLabel: 'Average Energy Reduction',
      secondaryMetrics: [
        { value: '$2.3M', label: 'Annual Cost Savings', trend: 'up' },
        { value: '99.2%', label: 'System Uptime', trend: 'stable' },
        { value: '847', label: 'MWh Reduced Annually', trend: 'up' }
      ],
      description: 'Comprehensive energy management programs delivering sustained performance improvements across commercial and institutional facilities.',
      caseStudy: {
        title: 'Metropolitan Office Complex',
        result: '42% reduction in HVAC energy consumption',
        image: '/start.jpeg'
      }
    },
    {
      category: 'Sustainability Impact',
      icon: '🌱',
      primaryMetric: '68%',
      primaryLabel: 'Carbon Footprint Reduction',
      secondaryMetrics: [
        { value: '15,420', label: 'Tons CO₂ Avoided', trend: 'up' },
        { value: '100%', label: 'ESG Compliance Rate', trend: 'stable' },
        { value: '24', label: 'LEED Certifications', trend: 'up' }
      ],
      description: 'Advanced sustainability strategies driving measurable environmental impact reductions and regulatory compliance achievements.',
      caseStudy: {
        title: 'University Research Campus',
        result: 'Carbon neutral certification achieved',
        image: '/second.png'
      }
    },
    {
      category: 'System Reliability',
      icon: '🔧',
      primaryMetric: '99.8%',
      primaryLabel: 'Commissioning Success Rate',
      secondaryMetrics: [
        { value: '< 0.2%', label: 'System Failure Rate', trend: 'down' },
        { value: '48hrs', label: 'Average Resolution Time', trend: 'down' },
        { value: '156', label: 'Systems Commissioned', trend: 'up' }
      ],
      description: 'Rigorous commissioning protocols ensuring optimal system performance, reliability, and operational efficiency from day one.',
      caseStudy: {
        title: 'Critical Care Medical Facility',
        result: '100% uptime for critical systems',
        image: '/last.png'
      }
    },
    {
      category: 'Client Success',
      icon: '📈',
      primaryMetric: '98.5%',
      primaryLabel: 'Client Satisfaction Score',
      secondaryMetrics: [
        { value: '100%', label: 'Project Completion Rate', trend: 'stable' },
        { value: '85%', label: 'Repeat Client Rate', trend: 'up' },
        { value: '4.9/5', label: 'Average Project Rating', trend: 'up' }
      ],
      description: 'Consistent delivery of exceptional results fostering long-term client relationships and industry recognition.',
      caseStudy: {
        title: 'Fortune 500 Portfolio',
        result: '15% cost optimization across 23 facilities',
        image: '/data-schematics.png'
      }
    }
  ];

  const industryBenchmarks = [
    { metric: 'Energy Efficiency Improvement', industry: '15-20%', cxsy: '35%', advantage: '+75%' },
    { metric: 'System Commissioning Success', industry: '85-90%', cxsy: '99.8%', advantage: '+11%' },
    { metric: 'Carbon Reduction Achievement', industry: '25-30%', cxsy: '68%', advantage: '+127%' },
    { metric: 'Client Retention Rate', industry: '60-70%', cxsy: '85%', advantage: '+21%' }
  ];

  const activeData = performanceData[activeMetric];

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
            Performance Analytics
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight mb-6">
            Measurable Results
            <br />
            <span className="text-accent">& Data-Driven Outcomes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Quantifiable performance improvements backed by rigorous data analysis and continuous monitoring protocols.
          </p>
        </motion.div>

        {/* Performance Metrics Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-20">
          
          {/* Metric Selection Panel */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <h3 className="text-2xl font-heading font-bold text-cxsy-charcoal mb-6">
              Performance Categories
            </h3>
            <div className="space-y-3">
              {performanceData.map((data, index) => (
                <motion.button
                  key={index}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                    activeMetric === index 
                      ? 'bg-primary text-white shadow-lg scale-105' 
                      : 'bg-white hover:bg-primary/5 hover:shadow-md border border-gray-200'
                  }`}
                  onClick={() => setActiveMetric(index)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.1), ease: "easeOut" }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`text-2xl p-2 rounded-lg ${
                      activeMetric === index ? 'bg-white/20' : 'bg-gray-100'
                    }`}>
                      {data.icon}
                    </div>
                    <div>
                      <h4 className={`font-bold text-base leading-tight ${
                        activeMetric === index ? 'text-white' : 'text-cxsy-charcoal'
                      }`}>
                        {data.category}
                      </h4>
                      <p className={`text-sm ${
                        activeMetric === index ? 'text-white/80' : 'text-gray-600'
                      }`}>
                        {data.primaryMetric} {data.primaryLabel}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Active Metric Display */}
          <motion.div
            className="lg:col-span-2"
            key={activeMetric}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              
              {/* Primary Metric Header */}
              <div className="relative p-8 bg-gradient-to-r from-primary/5 to-accent/5">
                <div className="text-center mb-6">
                  <div className="text-6xl md:text-7xl font-bold text-primary mb-2">
                    {activeData.primaryMetric}
                  </div>
                  <p className="text-lg font-semibold text-cxsy-charcoal">
                    {activeData.primaryLabel}
                  </p>
                </div>
                
                <p className="text-gray-700 leading-relaxed text-center">
                  {activeData.description}
                </p>
              </div>

              {/* Secondary Metrics Grid */}
              <div className="p-8 border-b border-gray-100">
                <div className="grid grid-cols-3 gap-6">
                  {activeData.secondaryMetrics.map((metric, index) => (
                    <motion.div
                      key={index}
                      className="text-center p-4 bg-gray-50 rounded-2xl"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-center mb-2">
                        <div className="text-2xl font-bold text-primary mr-2">
                          {metric.value}
                        </div>
                        <div className={`text-sm ${
                          metric.trend === 'up' ? 'text-green-600' : 
                          metric.trend === 'down' ? 'text-red-600' : 'text-gray-500'
                        }`}>
                          {metric.trend === 'up' ? '↗' : metric.trend === 'down' ? '↘' : '→'}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 font-medium">
                        {metric.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Case Study Highlight */}
              <div className="p-8">
                <h4 className="text-lg font-heading font-bold text-cxsy-charcoal mb-4 flex items-center">
                  <div className="w-1 h-5 bg-gradient-to-b from-primary to-accent rounded-full mr-3"></div>
                  Featured Case Study
                </h4>
                
                <div className="flex items-center space-x-6">
                  <motion.div
                    className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-lg flex-shrink-0"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      src={activeData.caseStudy.image}
                      alt={activeData.caseStudy.title}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </motion.div>
                  <div>
                    <h5 className="font-bold text-cxsy-charcoal text-lg mb-2">
                      {activeData.caseStudy.title}
                    </h5>
                    <p className="text-primary font-semibold">
                      {activeData.caseStudy.result}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Industry Benchmark Comparison */}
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
              Industry Benchmark Comparison
            </motion.h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {industryBenchmarks.map((benchmark, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: 1.2 + (index * 0.1), ease: "easeOut" }}
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="font-bold text-lg mb-4 text-white leading-tight">
                    {benchmark.metric}
                  </h4>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Industry Average</span>
                      <span className="font-bold text-white/90">{benchmark.industry}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">CxSy Performance</span>
                      <span className="font-bold text-accent">{benchmark.cxsy}</span>
                    </div>
                    <div className="pt-2 border-t border-white/20">
                      <div className="flex justify-between items-center">
                        <span className="text-white/80 text-sm">Performance Advantage</span>
                        <span className="font-bold text-green-300 text-sm">{benchmark.advantage}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PerformanceMetrics;