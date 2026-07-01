import React, { useState, useEffect } from 'react';
import { SOCIAL_LINKS, OWNER_INFO } from '../constants';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SocialIcon from './SocialIcon';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full py-12 border-t border-brand-glass-border bg-brand-light-glass dark:bg-brand-bg/40">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding copyright */}
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold font-display tracking-wide text-brand-light-text dark:text-brand-text">
            Barr<span className="text-brand-primary">.</span>
          </p>
          <p className="text-xs text-brand-light-text/50 dark:text-brand-text/40 mt-1">
            © {currentYear} Personal Portfolio. Built with discipline & React.
          </p>
        </div>

        {/* Social connectors */}
        <div className="flex items-center gap-4">
          {Object.entries(SOCIAL_LINKS).map(([key, url]) => (
            <motion.a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-brand-light-bg dark:bg-brand-glass border border-brand-glass-border text-brand-light-text/60 dark:text-brand-text/50 hover:text-brand-primary dark:hover:text-brand-accent transition-colors"
              aria-label={`Visit Barr's ${key}`}
            >
              <SocialIcon name={key} />
            </motion.a>
          ))}
        </div>
      </div>


      {/* Floating Back To Top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 p-4 rounded-xl bg-brand-primary text-white shadow-lg shadow-brand-primary/25 z-40 focus:outline-none hover:bg-brand-primary/95"
            aria-label="Scroll to top of page"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
