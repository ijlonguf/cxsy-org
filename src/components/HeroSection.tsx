'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const HeroSection: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    {
      src: '/start.jpeg',
      alt: 'Modern architectural building with solar panels',
      description: 'Sustainable building design with renewable energy integration'
    },
    {
      src: '/second.png',
      alt: 'Cityscape integrated with green spaces and wind turbines',
      description: 'Urban sustainability and renewable energy infrastructure'
    },
    {
      src: '/last.png',
      alt: 'High-tech mechanical room or data center',
      description: 'Advanced commissioning and mechanical systems'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000); // 6 seconds per image

    return () => clearInterval(interval);
  }, [images.length]);

  const scrollToServices = () => {
    const servicesSection = document.getElementById('technical-services');
    if (servicesSection) {
      const navHeight = 80;
      const elementPosition = servicesSection.offsetTop - navHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToValue = () => {
    const valueSection = document.getElementById('value');
    if (valueSection) {
      const navHeight = 80;
      const elementPosition = valueSection.offsetTop - navHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          >
            <Image
              src={images[currentImageIndex].src}
              alt={images[currentImageIndex].alt}
              fill
              priority={currentImageIndex === 0}
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dark Overlay */}
      <motion.div 
        className="absolute inset-0 bg-black/50 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />

      {/* Hero Content */}
      <div className="relative z-20 h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto">
          {/* Main Headline */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
          >
            <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-heading font-bold text-white mb-4 tracking-tight leading-none">
              <motion.span 
                className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent drop-shadow-2xl inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
              >
                CxSy
              </motion.span>
            </h1>
          </motion.div>

          {/* Sub-headline */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-semibold text-white mb-3 tracking-wide leading-tight">
              Commissioning & Sustainability Consulting
            </h2>
          </motion.div>

          {/* Tagline */}
          <motion.div 
            className="mb-12 flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
          >
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 text-center leading-relaxed font-light max-w-4xl">
              Ensuring Your Vision is Built to Perform.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            className="mb-8 flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2, ease: "easeOut" }}
          >
            <motion.button
              onClick={scrollToServices}
              className="group relative bg-primary hover:bg-accent text-white font-bold py-4 px-6 lg:py-4 lg:px-8 rounded-full text-lg lg:text-xl transition-all duration-500 inline-flex items-center space-x-3 border-2 border-transparent hover:border-white/20"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0, 107, 179, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <span>Explore Our Services</span>
              <motion.svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                animate={{ x: [0, 5, 0] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2, 
                  ease: "easeInOut",
                  delay: 3 
                }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </motion.svg>
            </motion.button>
            
            <motion.button
              onClick={scrollToValue}
              className="group relative bg-transparent hover:bg-accent border-2 border-white hover:border-accent text-white font-bold py-4 px-6 lg:py-4 lg:px-8 rounded-full text-lg lg:text-xl transition-all duration-500 inline-flex items-center space-x-3"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(46, 204, 113, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transitionDelay={{ duration: 0.8, delay: 2.2, ease: "easeOut" }}
            >
              <span>Why Choose Us</span>
              <motion.svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                animate={{ x: [0, 5, 0] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2.5, 
                  ease: "easeInOut",
                  delay: 3.5 
                }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator - Centered */}
      <motion.div 
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.5, ease: "easeOut" }}
      >
        <div className="text-white/70 text-sm font-light mb-2 tracking-wider uppercase">Scroll</div>
        <motion.button
          onClick={scrollToServices}
          className="group text-white hover:text-primary transition-all duration-500"
          aria-label="Scroll to technical services"
          animate={{ y: [0, 10, 0] }}
          transition={{ 
            repeat: Infinity, 
            duration: 2, 
            ease: "easeInOut",
            delay: 3.5 
          }}
          whileHover={{ scale: 1.1 }}
        >
          <svg className="w-8 h-8 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;