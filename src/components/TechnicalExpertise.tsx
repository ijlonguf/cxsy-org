'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const TechnicalExpertise: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const certifications = [
    {
      title: 'Certified Energy Manager',
      acronym: 'CEM',
      organization: 'Association of Energy Engineers',
      level: 'Professional',
      status: 'Active',
      description: 'Advanced energy management, auditing, and optimization expertise with focus on industrial and commercial systems.',
      credentialId: 'AEE-CEM-2019',
      validUntil: '2025',
      color: 'from-blue-600 to-blue-800'
    },
    {
      title: 'LEED Accredited Professional O+M',
      acronym: 'LEED AP O+M',
      organization: 'U.S. Green Building Council',
      level: 'Accredited Professional',
      status: 'Active',
      description: 'Expertise in sustainable building operations, maintenance practices, and green building performance optimization.',
      credentialId: 'USGBC-2018-AP-OM',
      validUntil: '2024',
      color: 'from-green-600 to-green-800'
    },
    {
      title: 'Qualified Commissioning Process Provider',
      acronym: 'QCxP',
      organization: 'Building Commissioning Certification Board',
      level: 'Qualified Provider',
      status: 'Active',
      description: 'Comprehensive building systems commissioning leadership with emphasis on complex HVAC and automation systems.',
      credentialId: 'BCCB-QCxP-2020',
      validUntil: '2025',
      color: 'from-purple-600 to-purple-800'
    },
    {
      title: 'Lean Six Sigma Black Belt',
      acronym: 'LSSBB',
      organization: 'American Society for Quality',
      level: 'Black Belt',
      status: 'Active',
      description: 'Advanced process improvement and quality management methodologies with statistical analysis expertise.',
      credentialId: 'ASQ-BB-2019',
      validUntil: '2026',
      color: 'from-gray-700 to-gray-900'
    }
  ];

  const expertiseAreas = [
    {
      domain: 'HVAC Systems & Controls',
      experience: '15+ Years',
      proficiency: 95,
      technologies: ['VAV Systems', 'Chilled Water Plants', 'Building Automation', 'Energy Recovery'],
      icon: '🌡️'
    },
    {
      domain: 'Energy Management & Auditing',
      experience: '12+ Years', 
      proficiency: 92,
      technologies: ['Energy Modeling', 'Utility Analysis', 'Measurement & Verification', 'ASHRAE Level II/III'],
      icon: '⚡'
    },
    {
      domain: 'Sustainability & ESG',
      experience: '8+ Years',
      proficiency: 88,
      technologies: ['LEED Consulting', 'Carbon Accounting', 'Climate Risk Assessment', 'ESG Reporting'],
      icon: '🌱'
    },
    {
      domain: 'Construction & Design Review',
      experience: '10+ Years',
      proficiency: 90,
      technologies: ['Design Coordination', 'Code Compliance', 'Constructability', 'Value Engineering'],
      icon: '🏗️'
    }
  ];

  const professionalAffiliations = [
    { name: 'American Society of Heating, Refrigerating and Air-Conditioning Engineers', acronym: 'ASHRAE', role: 'Member' },
    { name: 'Building Commissioning Association', acronym: 'BCxA', role: 'Professional Member' },
    { name: 'International Facility Management Association', acronym: 'IFMA', role: 'Member' },
    { name: 'U.S. Green Building Council', acronym: 'USGBC', role: 'Professional Member' }
  ];

  return (
    <motion.section 
      ref={ref}
      className="relative py-16 md:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-primary text-lg font-semibold tracking-wider uppercase block mb-4">
            Technical Expertise
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cxsy-charcoal leading-tight mb-6">
            Professional Certifications
            <br />
            <span className="text-primary">& Industry Recognition</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Decades of specialized experience backed by industry-leading certifications and continuous professional development.
          </p>
        </motion.div>

        {/* Professional Certifications */}
        <div className="mb-20">
          <motion.h3
            className="text-2xl md:text-3xl font-heading font-bold text-cxsy-charcoal mb-8 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full mr-4"></div>
            Professional Certifications
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="group relative bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: 0.3 + (index * 0.1), ease: "easeOut" }}
                whileHover={{ y: -4 }}
              >
                {/* Certification Header */}
                <div className={`relative p-6 bg-gradient-to-r ${cert.color} text-white`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <div className="text-3xl font-bold mr-3">{cert.acronym}</div>
                        <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                          cert.status === 'Active' ? 'bg-green-400/20 text-green-100' : 'bg-yellow-400/20 text-yellow-100'
                        }`}>
                          {cert.status}
                        </div>
                      </div>
                      <h4 className="text-lg font-bold mb-1 leading-tight">{cert.title}</h4>
                      <p className="text-white/80 text-sm font-medium">{cert.organization}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-white/70 mb-1">Valid Until</div>
                      <div className="text-sm font-bold">{cert.validUntil}</div>
                    </div>
                  </div>
                </div>

                {/* Certification Details */}
                <div className="p-6">
                  <p className="text-gray-700 leading-relaxed mb-4">{cert.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-gray-500">Level: </span>
                      <span className="font-semibold text-gray-700">{cert.level}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">ID: </span>
                      <span className="font-mono text-xs text-primary">{cert.credentialId}</span>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-r ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Expertise Areas */}
        <div className="mb-20">
          <motion.h3
            className="text-2xl md:text-3xl font-heading font-bold text-cxsy-charcoal mb-8 flex items-center"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="w-1 h-8 bg-gradient-to-b from-accent to-primary rounded-full mr-4"></div>
            Domain Expertise
          </motion.h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {expertiseAreas.map((area, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-500"
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                transition={{ duration: 0.6, delay: 1 + (index * 0.1), ease: "easeOut" }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="text-2xl mr-3">{area.icon}</div>
                    <div>
                      <h4 className="text-lg font-bold text-cxsy-charcoal leading-tight">{area.domain}</h4>
                      <p className="text-primary font-semibold text-sm">{area.experience}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary mb-1">Expert</div>
                    <div className="text-xs text-gray-500">Level</div>
                  </div>
                </div>

                {/* Experience Indicator */}
                <div className="mb-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${area.proficiency}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 1.2 + (index * 0.1), ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h5 className="text-sm font-bold text-gray-600 mb-2 uppercase tracking-wider">Key Technologies</h5>
                  <div className="flex flex-wrap gap-2">
                    {area.technologies.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Professional Affiliations */}
        <motion.div
          className="bg-gradient-to-r from-gray-50 to-blue-50/30 rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
        >
          <motion.h3
            className="text-2xl md:text-3xl font-heading font-bold text-cxsy-charcoal mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 1.6 }}
          >
            Professional Affiliations & Memberships
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {professionalAffiliations.map((affiliation, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 1.8 + (index * 0.1), ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-2xl font-bold text-primary mb-2">{affiliation.acronym}</div>
                <h4 className="font-bold text-cxsy-charcoal text-sm leading-tight mb-2">{affiliation.name}</h4>
                <p className="text-xs text-gray-600 font-semibold">{affiliation.role}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="text-center mt-8 pt-8 border-t border-gray-200"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 2.2 }}
          >
            <p className="text-gray-600 text-lg leading-relaxed">
              Committed to continuous professional development and industry leadership through active participation in technical committees, standards development, and knowledge sharing initiatives.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TechnicalExpertise;