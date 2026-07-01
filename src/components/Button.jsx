import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  href = '',
  target = '_blank',
  ...props
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 font-medium rounded-xl text-sm transition-all duration-300 overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-brand-primary text-white shadow-[0_4px_20px_-4px_rgba(79,140,255,0.4)] hover:shadow-[0_8px_25px_-4px_rgba(79,140,255,0.6)] hover:bg-[#3d7beb]",
    secondary: "bg-brand-secondary text-white shadow-[0_4px_20px_-4px_rgba(124,92,255,0.4)] hover:shadow-[0_8px_25px_-4px_rgba(124,92,255,0.6)] hover:bg-[#6b47fa]",
    accent: "bg-brand-accent text-[#0B1020] font-semibold hover:bg-[#00d199] shadow-[0_4px_20px_-4px_rgba(0,229,168,0.3)]",
    outline: "border border-brand-glass-border bg-transparent text-brand-text hover:bg-brand-glass hover:border-brand-primary/50 dark:border-brand-glass-border dark:text-brand-text dark:hover:bg-brand-glass",
    glass: "premium-glass-card text-brand-text hover:border-brand-primary/30 active:scale-95",
  };

  // Render anchor tag if href is present for semantic accessibility & security
  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      >
        {(variant === 'primary' || variant === 'secondary') && (
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {/* Gloss Reflection overlay for primary/secondary buttons */}
      {(variant === 'primary' || variant === 'secondary') && (
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};

export default Button;
