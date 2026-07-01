import React, { useState, useEffect } from 'react';
import { useTheme } from '../hooks';
import { NAV_LINKS, OWNER_INFO } from '../constants';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { toggleTheme, isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll detection for sticky glass styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle mobile drawer body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);


  // Track active section in viewport
  useEffect(() => {
    const observers = [];
    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Triggers when section occupies middle of screen
      threshold: 0,
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Navbar height offset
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
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-4 bg-brand-bg/70 dark:bg-brand-bg/60 backdrop-blur-md border-b border-brand-glass-border shadow-lg'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="text-2xl font-bold font-display tracking-wide bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent hover:scale-105 transition-transform duration-200"
        >
          {OWNER_INFO.name}
          <span className="text-brand-secondary">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-1 p-1 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-4 py-2 text-xs font-medium rounded-full transition-colors duration-300 ${
                  activeSection === link.id
                    ? 'text-brand-text dark:text-brand-text'
                    : 'text-brand-light-text/60 dark:text-brand-text/50 hover:text-brand-light-text dark:hover:text-brand-text'
                }`}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-primary/20 dark:bg-brand-secondary/35 rounded-full border border-brand-primary/30 dark:border-brand-secondary/40"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </div>

          {/* Theme Toggle & CTA */}
          <div className="flex items-center gap-4">
            <motion.button
              onClick={toggleTheme}
              whileTap={{ scale: 0.95 }}
              whileHover={{ rotate: 15 }}
              className="p-2.5 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border text-brand-light-text/80 dark:text-brand-text/80 hover:text-brand-primary"
              aria-label="Toggle Theme Mode"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Hamburger & Theme Switcher */}
        <div className="flex md:hidden items-center gap-3">
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border text-brand-light-text/85 dark:text-brand-text/85"
            aria-label="Toggle Theme Mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border text-brand-light-text/85 dark:text-brand-text/85"
            aria-label="Toggle Mobile Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden w-full bg-brand-bg/95 dark:bg-brand-bg/95 backdrop-blur-lg border-b border-brand-glass-border overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-brand-primary/10 dark:bg-brand-secondary/20 text-brand-primary dark:text-brand-accent border-l-2 border-brand-primary'
                      : 'text-brand-light-text/70 dark:text-brand-text/60 hover:bg-brand-light-glass dark:hover:bg-brand-glass'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
