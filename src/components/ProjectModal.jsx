import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import Button from './Button';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  const modalRef = useRef(null);

  // Focus trap and Escape closer implementation (WCAG Compliance)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, [tabindex="0"]'
        );
        if (focusableElements.length === 0) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) { // Shift + Tab (navigating backward)
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else { // Tab (navigating forward)
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Initial focus on first element inside modal
    if (modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, [tabindex="0"]'
      );
      if (focusableElements.length > 0) {
        // Focus the close button first
        focusableElements[0].focus();
      }
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Custom inline Github SVG to avoid Lucide brand icon missing issues
  const GithubIcon = () => (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-brand-bg/85 backdrop-blur-md overflow-y-auto"
    >
      {/* Modal Container Card */}
      <motion.div
        ref={modalRef}
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 180 }}
        onClick={(e) => e.stopPropagation()} // Stop event bubbling
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-brand-glass-border premium-glass-card shadow-2xl my-8 bg-brand-bg dark:bg-brand-bg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Banner Project Image */}
        <div className="relative h-60 md:h-80 w-full overflow-hidden bg-brand-glass">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg to-transparent" />
          
          {/* Close button inside image */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-brand-bg/85 dark:bg-brand-bg/85 border border-brand-glass-border text-brand-light-text dark:text-brand-text hover:scale-105 active:scale-95 transition-all shadow-md z-10 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            aria-label="Close details modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Core Contents */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            {/* Category tag */}
            <span className="text-xs px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/30 text-brand-primary font-semibold tracking-wide uppercase">
              {project.category}
            </span>
            <h3 id="modal-title" className="text-2xl md:text-3xl font-bold font-display text-brand-light-text dark:text-brand-text mt-2">
              {project.title}
            </h3>
          </div>

          {/* Project Details Description */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-light-text/40 dark:text-brand-text/40">
              Overview
            </h4>
            <p className="text-sm md:text-base leading-relaxed text-brand-light-text/70 dark:text-brand-text/70">
              {project.desc}
            </p>
          </div>

          {/* Key Features bullet points */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-light-text/40 dark:text-brand-text/40">
                Key Features & Achievements
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-brand-light-text/70 dark:text-brand-text/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies Grid */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-light-text/40 dark:text-brand-text/40">
              Tech Stack Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="text-xs px-3 py-1 rounded-lg bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border font-medium text-brand-light-text/75 dark:text-brand-text/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Actions Bottom Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-brand-glass-border">
            <Button
              variant="primary"
              href={project.demoUrl}
              className="w-full sm:w-auto"
            >
              <ExternalLink size={16} />
              Live Demo
            </Button>
            <Button
              variant="outline"
              href={project.githubUrl}
              className="w-full sm:w-auto"
            >
              <GithubIcon />
              Source Code
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
