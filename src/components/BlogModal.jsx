import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, Clock } from 'lucide-react';

const BlogModal = ({ article, onClose }) => {
  if (!article) return null;

  const modalRef = useRef(null);

  // Focus trap and Escape key close handler (WCAG Compliance)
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

        if (e.shiftKey) { // Shift + Tab
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else { // Tab
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Initial focus setup
    if (modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, [tabindex="0"]'
      );
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-brand-bg/85 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        ref={modalRef}
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-brand-glass-border premium-glass-card shadow-2xl p-6 md:p-10 space-y-6 my-8 bg-brand-bg dark:bg-brand-bg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="blog-modal-title"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border text-brand-light-text dark:text-brand-text hover:scale-105 active:scale-95 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          aria-label="Close article modal"
        >
          <X size={18} />
        </button>

        {/* Title & Metadata */}
        <div className="space-y-3 pr-8">
          <span className="text-xs px-2.5 py-0.5 rounded bg-brand-secondary/15 border border-brand-secondary/35 text-brand-secondary font-semibold uppercase">
            {article.category}
          </span>
          <h3 id="blog-modal-title" className="text-2xl md:text-3xl font-bold font-display text-brand-light-text dark:text-brand-text leading-tight mt-1">
            {article.title}
          </h3>
          <div className="flex items-center gap-4 text-xs text-brand-light-text/50 dark:text-brand-text/45">
            <div className="flex items-center gap-1.5">
              <Calendar size={12} />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={12} />
              <span>3 min read</span>
            </div>
          </div>
        </div>

        {/* Scrollable text paragraphs */}
        <div className="space-y-4 pt-4 border-t border-brand-glass-border text-sm md:text-base leading-relaxed text-brand-light-text/80 dark:text-brand-text/75 overflow-y-auto max-h-[50vh] pr-2">
          {article.content ? (
            article.content.map((p, idx) => (
              <p key={idx} className="indent-4">
                {p}
              </p>
            ))
          ) : (
            <p>{article.excerpt}</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BlogModal;
