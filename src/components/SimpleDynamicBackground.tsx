'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

const SimpleDynamicBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  // Simplified parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 0.6, 0.4]);

  // Mouse tracking (throttled for performance)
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
      {/* Base Gradient with Mouse Interaction */}
      <motion.div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
              rgba(0, 107, 179, 0.06) 0%, 
              rgba(46, 204, 113, 0.03) 40%, 
              transparent 70%
            ),
            linear-gradient(135deg, 
              rgba(248, 250, 252, 0.95) 0%,
              rgba(219, 234, 254, 0.7) 25%,
              rgba(240, 253, 244, 0.5) 50%,
              rgba(248, 250, 252, 0.8) 75%,
              rgba(241, 245, 249, 0.95) 100%
            )
          `,
          y: backgroundY,
          opacity
        }}
      />

      {/* Simple Grid Pattern */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,107,179,0.08) 1px, transparent 1px), 
            linear-gradient(90deg, rgba(0,107,179,0.08) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          y: useTransform(scrollYProgress, [0, 1], ['0px', '15px']),
          opacity: useTransform(scrollYProgress, [0, 1], [0.4, 0.2])
        }}
      />

      {/* Blue Diamond Pattern with Parallax */}
      <motion.div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23006BB3' fill-opacity='0.8'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          y: useTransform(scrollYProgress, [0, 1], ['0px', '25px']),
        }}
      />

      {/* Simple Floating Elements (fewer for performance) */}
      {Array.from({ length: 3 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 bg-primary/10 rounded-full"
          style={{
            left: `${25 + (i * 25)}%`,
            top: `${30 + (i * 15)}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: i * 2,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Subtle Noise Texture */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Single Mouse-Following Light (simplified) */}
      <motion.div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, rgba(0, 107, 179, 0.04) 0%, transparent 60%)`,
          left: `${mousePosition.x - 20}%`,
          top: `${mousePosition.y - 20}%`,
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default SimpleDynamicBackground;