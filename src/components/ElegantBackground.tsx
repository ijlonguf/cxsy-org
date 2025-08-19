'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

const ElegantBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  // Smooth parallax transforms
  const layer1Y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const layer2Y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const layer3Y = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6]);

  // Throttled mouse tracking
  useEffect(() => {
    let ticking = false;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setMousePosition({
            x: (e.clientX / window.innerWidth) * 100,
            y: (e.clientY / window.innerHeight) * 100,
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base Gradient Foundation */}
      <motion.div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
              rgba(0, 107, 179, 0.04) 0%, 
              transparent 50%
            ),
            linear-gradient(135deg, 
              rgba(248, 250, 252, 0.98) 0%,
              rgba(241, 245, 249, 0.95) 30%,
              rgba(219, 234, 254, 0.6) 60%,
              rgba(240, 253, 244, 0.4) 80%,
              rgba(248, 250, 252, 0.98) 100%
            )
          `,
          opacity
        }}
      />

      {/* Elegant Diamond Pattern Layer */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23006BB3' stroke-width='0.5' stroke-opacity='0.3'%3E%3Cpath d='M40 20L60 40L40 60L20 40Z'/%3E%3Cpath d='M40 0L80 40L40 80L0 40Z' stroke-opacity='0.15'/%3E%3Ccircle cx='40' cy='40' r='2' fill='%23006BB3' fill-opacity='0.2'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
          y: layer1Y,
          opacity: useTransform(scrollYProgress, [0, 1], [0.6, 0.3])
        }}
      />

      {/* Subtle Dot Grid Layer */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2346CC71' fill-opacity='0.15'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
          y: layer2Y,
          opacity: useTransform(scrollYProgress, [0, 1], [0.4, 0.2])
        }}
      />

      {/* Organic Flowing Lines */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23006BB3' stroke-width='1' stroke-opacity='0.08'%3E%3Cpath d='M0 60Q30 30 60 60T120 60' stroke-dasharray='2,4'/%3E%3Cpath d='M60 0Q90 30 60 60T60 120' stroke-dasharray='2,4'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px',
          y: layer3Y,
          opacity: useTransform(scrollYProgress, [0, 1], [0.5, 0.25])
        }}
      />

      {/* Interactive Light Accent */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, rgba(0, 107, 179, 0.02) 0%, rgba(46, 204, 113, 0.01) 40%, transparent 70%)`,
          left: `${mousePosition.x - 30}%`,
          top: `${mousePosition.y - 30}%`,
          filter: 'blur(80px)',
        }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.3, 0.4, 0.3]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating Accent Elements */}
      {Array.from({ length: 4 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${20 + (i * 20)}%`,
            top: `${25 + (i * 15)}%`,
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-10, 10, -10],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 15 + i * 3,
            repeat: Infinity,
            delay: i * 2,
            ease: "easeInOut"
          }}
        >
          <div 
            className="w-6 h-6 rounded-full"
            style={{
              background: `radial-gradient(circle, ${i % 2 === 0 ? 'rgba(0, 107, 179, 0.1)' : 'rgba(46, 204, 113, 0.1)'} 0%, transparent 70%)`
            }}
          />
        </motion.div>
      ))}

      {/* Depth Enhancer - Subtle Vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, rgba(248, 250, 252, 0.1) 100%)`
        }}
      />

      {/* Technical Grid Overlay - Very Subtle */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,107,179,0.02) 1px, transparent 1px), 
            linear-gradient(90deg, rgba(0,107,179,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          y: useTransform(scrollYProgress, [0, 1], ['0px', '10px']),
          opacity: useTransform(scrollYProgress, [0, 1], [0.3, 0.15])
        }}
      />
    </div>
  );
};

export default ElegantBackground;