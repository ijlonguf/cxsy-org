'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

const DynamicBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Transform values based on scroll for parallax effect
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const backgroundYSlow = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const backgroundYFast = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 0.7, 0.5, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate floating particles
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Layered Parallax Gradient Base */}
      <motion.div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
              rgba(0, 107, 179, 0.08) 0%, 
              rgba(46, 204, 113, 0.04) 40%, 
              transparent 70%
            ),
            linear-gradient(135deg, 
              rgba(248, 250, 252, 0.9) 0%,
              rgba(219, 234, 254, 0.6) 25%,
              rgba(240, 253, 244, 0.4) 50%,
              rgba(248, 250, 252, 0.8) 75%,
              rgba(241, 245, 249, 0.9) 100%
            )
          `,
          y: backgroundYSlow,
          opacity,
          scale
        }}
      />

      {/* Parallax Grid Pattern */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,107,179,0.06) 1px, transparent 1px), 
            linear-gradient(90deg, rgba(0,107,179,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          y: backgroundY,
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.2, 0.1]),
          rotate
        }}
      />

      {/* Floating Geometric Shapes */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.initialX}%`,
            top: `${particle.initialY}%`,
            background: `
              radial-gradient(circle, 
                rgba(0, 107, 179, 0.1) 0%, 
                rgba(46, 204, 113, 0.05) 50%, 
                transparent 70%
              )
            `,
            filter: 'blur(1px)',
          }}
          style={{
            y: useTransform(scrollYProgress, [0, 1], [0, -particle.size * 2]),
            x: useTransform(scrollYProgress, [0, 1], [0, particle.size * 0.5]),
            rotate: useTransform(scrollYProgress, [0, 1], [0, 180]),
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.6, 0.2])
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Parallax Organic Flow Shapes */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(0, 107, 179, 0.04) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(46, 204, 113, 0.03) 0%, transparent 50%),
            radial-gradient(ellipse at 40% 80%, rgba(0, 107, 179, 0.02) 0%, transparent 40%)
          `,
          y: backgroundYFast,
          scale: useTransform(scrollYProgress, [0, 1], [1, 1.2]),
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0.6, 0.3])
        }}
        animate={{
          background: [
            `
              radial-gradient(ellipse at 20% 30%, rgba(0, 107, 179, 0.04) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 70%, rgba(46, 204, 113, 0.03) 0%, transparent 50%),
              radial-gradient(ellipse at 40% 80%, rgba(0, 107, 179, 0.02) 0%, transparent 40%)
            `,
            `
              radial-gradient(ellipse at 30% 40%, rgba(46, 204, 113, 0.04) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 60%, rgba(0, 107, 179, 0.03) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 20%, rgba(46, 204, 113, 0.02) 0%, transparent 40%)
            `,
            `
              radial-gradient(ellipse at 40% 70%, rgba(0, 107, 179, 0.04) 0%, transparent 50%),
              radial-gradient(ellipse at 60% 30%, rgba(46, 204, 113, 0.03) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 90%, rgba(0, 107, 179, 0.02) 0%, transparent 40%)
            `,
          ]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Subtle Noise Texture */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Parallax Interactive Light Orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(0, 107, 179, 0.08) 0%, rgba(0, 107, 179, 0.02) 40%, transparent 70%)`,
          left: `${mousePosition.x - 20}%`,
          top: `${mousePosition.y - 20}%`,
          filter: 'blur(40px)',
          pointerEvents: 'none',
          y: backgroundYSlow,
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.6, 0.2])
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-64 h-64 rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(46, 204, 113, 0.06) 0%, rgba(46, 204, 113, 0.02) 50%, transparent 70%)`,
          left: `${100 - mousePosition.x - 10}%`,
          top: `${mousePosition.y - 10}%`,
          filter: 'blur(30px)',
          pointerEvents: 'none',
          y: backgroundYFast,
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.5, 0.1])
        }}
        animate={{
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Parallax Wave Pattern */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(45deg, transparent 48%, rgba(0, 107, 179, 0.02) 49%, rgba(0, 107, 179, 0.02) 51%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(46, 204, 113, 0.02) 49%, rgba(46, 204, 113, 0.02) 51%, transparent 52%)
          `,
          backgroundSize: '200px 200px',
          y: backgroundY,
          rotate: useTransform(scrollYProgress, [0, 1], [0, -2]),
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 0.3, 0.1])
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

export default DynamicBackground;