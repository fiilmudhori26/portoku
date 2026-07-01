import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CursorGlow = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Framer Motion values for mouse coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Physics-based spring animations for smooth lag-trail effect
  const springConfig = { damping: 40, stiffness: 200, mass: 0.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if the device is a touch screen (deactivate glow to save performance)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const handleMouseMove = (e) => {
      // Offset position to center the glow div (which has 400px width/height)
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed pointer-events-none w-[400px] h-[400px] rounded-full blur-[120px] z-30 opacity-40 dark:opacity-20 bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent mix-blend-screen"
      style={{
        x: glowX,
        y: glowY,
      }}
    />
  );
};

export default CursorGlow;
