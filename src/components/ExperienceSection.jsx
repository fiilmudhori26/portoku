import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE_DATA } from '../data/portfolio';
import GlowCard from './GlowCard';
import { Briefcase, Calendar, Sparkles } from 'lucide-react';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-brand-bg border-b border-brand-glass-border">
      {/* Background soft glowing auror light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border mb-4 text-xs font-semibold tracking-wider text-brand-secondary uppercase"
          >
            <Sparkles size={12} />
            Experience
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            Work & Leadership
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            A history of technical development and management roles.
          </motion.p>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-brand-glass-border pl-8 ml-4 md:ml-6 space-y-12">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline circle badge */}
              <div className="absolute -left-[51px] top-1 z-10 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-brand-bg border-2 border-brand-glass-border flex items-center justify-center group-hover:border-brand-primary transition-colors duration-300">
                  <Briefcase size={16} className="text-brand-light-text/60 dark:text-brand-text/60 group-hover:text-brand-primary transition-colors" />
                </div>
              </div>

              {/* Experience Card */}
              <GlowCard className="p-6 md:p-8 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold font-display text-brand-light-text dark:text-brand-text">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-brand-primary dark:text-brand-accent mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-light-text/55 dark:text-brand-text/40 px-3 py-1 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border self-start md:self-center">
                    <Calendar size={12} />
                    {exp.period}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-brand-light-text/70 dark:text-brand-text/70">
                  {exp.desc}
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
