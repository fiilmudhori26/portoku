import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const GlowCard = ({ children, className = '', ...props }) => {
  const cardRef = useRef(null);

  // Motion values for tracking cursor position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs to avoid jittery movements
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Set custom coordinates for radial spotlight glow
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${mouseX}px`);
    card.style.setProperty('--mouse-y', `${mouseY}px`);

    // Calculate rotation coordinates relative to center
    const width = rect.width;
    const height = rect.height;
    const relativeX = (mouseX / width) - 0.5; // range [-0.5, 0.5]
    const relativeY = (mouseY / height) - 0.5; // range [-0.5, 0.5]

    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseLeave = () => {
    // Reset rotations smoothly
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className={`glow-container premium-glass-card rounded-2xl p-6 overflow-hidden ${className}`}
      {...props}
    >
      {/* Dynamic spotlight gradient background centered around mouse position */}
      <div className="glow-overlay" />
      
      {/* Content wrapper with perspective styling to look 3D */}
      <div className="relative z-10 w-full h-full" style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>
    </motion.div>
  );
};

export default GlowCard;
