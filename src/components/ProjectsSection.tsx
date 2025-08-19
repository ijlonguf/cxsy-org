'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  highlights: string[];
  completionDate: string;
}

const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const projects: Project[] = [
    {
      id: 'metropolis-tower',
      title: 'Metropolis Tower HVAC Retrofit',
      category: 'Sustainability',
      image: '/start.jpeg',
      description: 'Complete HVAC system modernization for a 40-story commercial tower, achieving 35% energy reduction.',
      highlights: [
        '35% reduction in energy consumption',
        'LEED Gold certification achieved',
        'Advanced building automation integration',
        '$2.3M annual energy cost savings'
      ],
      completionDate: '2024'
    },
    {
      id: 'university-campus',
      title: 'University Campus Commissioning',
      category: 'Field Services',
      image: '/second.png',
      description: 'Comprehensive commissioning of new science building with complex laboratory systems.',
      highlights: [
        'Complex laboratory HVAC commissioning',
        'Advanced fume hood control systems',
        'Energy recovery system optimization',
        'Critical system redundancy verification'
      ],
      completionDate: '2023'
    },
    {
      id: 'data-center',
      title: 'Data Center Infrastructure Optimization',
      category: 'Field Services',
      image: '/last.png',
      description: 'Mission-critical infrastructure commissioning and ongoing monitoring for tier-3 data center.',
      highlights: [
        'Tier-3 uptime requirements met',
        '99.98% system availability achieved',
        'Power usage effectiveness (PUE) of 1.3',
        'Continuous monitoring implementation'
      ],
      completionDate: '2024'
    },
    {
      id: 'green-office',
      title: 'Corporate Headquarters Sustainability',
      category: 'Sustainability',
      image: '/start.jpeg',
      description: 'Net-zero energy office building with renewable energy integration and advanced building controls.',
      highlights: [
        'Net-zero energy achievement',
        'Solar panel integration',
        'Smart building technology',
        'LEED Platinum certification'
      ],
      completionDate: '2023'
    },
    {
      id: 'hospital-systems',
      title: 'Healthcare Facility Commissioning',
      category: 'Field Services',
      image: '/second.png',
      description: 'Critical healthcare systems commissioning including emergency power and medical gas systems.',
      highlights: [
        'Emergency power system verification',
        'Medical gas system commissioning',
        'Infection control measures',
        'Joint Commission compliance'
      ],
      completionDate: '2024'
    },
    {
      id: 'mixed-use',
      title: 'Mixed-Use Development Sustainability',
      category: 'Sustainability',
      image: '/last.png',
      description: 'Large-scale mixed-use development with residential, retail, and office components.',
      highlights: [
        'Integrated renewable energy systems',
        'District cooling implementation',
        'Water conservation systems',
        'Green roof and living walls'
      ],
      completionDate: '2023'
    }
  ];

  const categories = ['all', 'Field Services', 'Sustainability'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <motion.section 
      id="projects" 
      className="py-12 md:py-16 lg:py-20 bg-cxsy-gray"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.div 
            className="space-y-8 mb-12"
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
              Portfolio
            </motion.span>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-cxsy-charcoal leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              Our Impact in Action
            </motion.h2>
            <motion.div 
              className="w-32 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
              initial={{ width: 0 }}
              animate={isInView ? { width: "auto" } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            />
          </motion.div>
          <motion.p 
            className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          >
            Delivering measurable results across diverse sectors with proven expertise in commissioning and sustainability consulting.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1, ease: "easeOut" }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold text-base md:text-lg border-2 transition-all duration-300 ${
                filter === category
                  ? 'bg-primary text-white border-primary shadow-xl'
                  : 'bg-white text-cxsy-charcoal border-gray-200 hover:border-primary hover:text-primary hover:shadow-lg'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 1.2 + (index * 0.1), ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {category === 'all' ? 'All Projects' : category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:border-primary/20 cursor-pointer"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -12,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
              >
              {/* Project Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                
                {/* Category Tag */}
                <div className={`absolute top-6 left-6 px-4 py-2 rounded-xl text-sm font-bold text-white backdrop-blur-sm border border-white/20 ${
                  project.category === 'Sustainability' ? 'bg-accent/90' : 'bg-primary/90'
                }`}>
                  {project.category}
                </div>

                {/* Completion Year */}
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm text-cxsy-charcoal px-3 py-2 rounded-xl text-sm font-bold">
                  {project.completionDate}
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-cxsy-charcoal/95 via-cxsy-charcoal/60 to-transparent transition-all duration-500 ${
                  hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <h4 className="text-xl font-heading font-bold mb-3 leading-tight">{project.title}</h4>
                    <p className="text-base opacity-90 line-clamp-3 mb-6 leading-relaxed">{project.description}</p>
                    <button className="bg-primary hover:bg-accent px-6 py-3 rounded-full text-base font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                      View Case Study →
                    </button>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-8 md:p-10 space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl md:text-2xl font-heading font-bold text-cxsy-charcoal leading-tight">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Key Highlights */}
                <div className="pt-6 border-t border-gray-100 space-y-4">
                  <h4 className="text-lg font-heading font-bold text-cxsy-charcoal">Key Results:</h4>
                  <div className="space-y-4">
                    {project.highlights.slice(0, 2).map((highlight, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          project.category === 'Sustainability' ? 'bg-accent' : 'bg-primary'
                        }`}></div>
                        <span className="text-gray-700 text-sm md:text-base leading-relaxed">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Projects CTA */}
        <div className="text-center mt-24 md:mt-32 pt-16 md:pt-20 border-t border-gray-200">
          <div className="mb-12 space-y-6">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-cxsy-charcoal">
              Ready to Start Your Project?
            </h3>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              Let's discuss how we can bring similar success to your development.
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
            className="group bg-gradient-to-r from-cxsy-charcoal to-primary hover:from-primary hover:to-accent text-white font-bold py-4 px-10 md:py-5 md:px-12 rounded-full text-lg md:text-xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl inline-flex items-center gap-4"
          >
            <span>Discuss Your Project</span>
            <svg className="w-5 h-5 md:w-6 md:h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </motion.section>
  );
};

export default ProjectsSection;