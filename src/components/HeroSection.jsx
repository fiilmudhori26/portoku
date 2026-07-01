import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import { OWNER_INFO } from '../constants';
import { Download, ArrowRight, Code, Book, Sparkles } from 'lucide-react';

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  // Loop through roles dynamically
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % OWNER_INFO.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center p-6 text-center relative overflow-hidden bg-brand-bg"
    >
      {/* Background lights overlays */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary/10 dark:bg-brand-primary/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-brand-secondary/10 dark:bg-brand-secondary/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Floating Decorative Objects: Anti-Gravity effect */}
      <motion.div
        animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-10 md:left-24 hidden sm:flex items-center gap-3 p-4 rounded-2xl premium-glass-card shadow-xl border border-brand-glass-border/40 rotate-[-8deg] z-10"
      >
        <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary border border-brand-primary/30">
          <Code size={18} />
        </div>
        <div className="text-left">
          <p className="text-[10px] font-semibold tracking-wider text-brand-primary uppercase">Tech Focus</p>
          <p className="text-xs font-bold font-display text-brand-light-text dark:text-brand-text">React & Node</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -20, 0], x: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 right-10 md:right-24 hidden sm:flex items-center gap-3 p-4 rounded-2xl premium-glass-card shadow-xl border border-brand-glass-border/40 rotate-[6deg] z-10"
      >
        <div className="p-2.5 rounded-xl bg-brand-secondary/10 text-brand-secondary border border-brand-secondary/30">
          <Book size={18} />
        </div>
        <div className="text-left">
          <p className="text-[10px] font-semibold tracking-wider text-brand-secondary uppercase">Spiritual Ethic</p>
          <p className="text-xs font-bold font-display text-brand-light-text dark:text-brand-text">Santri Discipline</p>
        </div>
      </motion.div>

      {/* Hero content details */}
      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border text-xs font-semibold tracking-wider text-brand-primary uppercase shadow-sm"
        >
          <Sparkles size={12} className="animate-pulse" />
          Aspiring Web Developer
        </motion.div>

        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-8xl font-black tracking-tight font-display text-brand-light-text dark:text-brand-text"
          >
            I am <span className="bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent bg-clip-text text-transparent">{OWNER_INFO.name}</span>
          </motion.h1>

          {/* Word Rotator container */}
          <div className="h-10 md:h-14 flex items-center justify-center overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ type: 'spring', damping: 15, stiffness: 120 }}
                className="text-xl md:text-3xl font-semibold text-brand-light-text/60 dark:text-brand-text/50 uppercase tracking-widest font-display"
              >
                {OWNER_INFO.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl mx-auto text-sm md:text-base text-brand-light-text/60 dark:text-brand-text/50 leading-relaxed font-medium"
        >
          {OWNER_INFO.tagline}
        </motion.p>

        {/* Action Button Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Button
            variant="primary"
            onClick={() => handleScrollTo('learning-journey')}
          >
            Explore My Journey
            <ArrowRight size={16} />
          </Button>
          <Button
            variant="outline"
            onClick={() => window.open('/resume.pdf', '_blank')}
          >
            <Download size={16} />
            Download Resume
          </Button>
        </motion.div>
      </div>

      {/* Mouse scroll reveal indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-light-text/40 dark:text-brand-text/40">Scroll</span>
        <div className="w-[18px] h-[30px] rounded-full border border-brand-glass-border/60 flex justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-brand-primary"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
