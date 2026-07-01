import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION_DATA } from '../data/portfolio';
import GlowCard from './GlowCard';
import { GraduationCap, Award, BookOpen, Calendar, Sparkles } from 'lucide-react';

const EducationSection = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-brand-bg/20 border-b border-brand-glass-border">
      {/* Visual background ambient light */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border mb-4 text-xs font-semibold tracking-wider text-brand-primary uppercase"
          >
            <Sparkles size={12} />
            Education
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            Academic Foundation
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            Formal qualifications and character development histories.
          </motion.p>
        </div>

        {/* 2-Column grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EDUCATION_DATA.map((edu, idx) => {
            const isAcad = idx === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="h-full"
              >
                <GlowCard className={`h-full flex flex-col justify-between border-t-4 ${isAcad ? 'border-t-brand-primary' : 'border-t-brand-secondary'}`}>
                  <div className="space-y-6">
                    {/* Header info */}
                    <div className="flex items-center gap-4">
                      <div className="p-3.5 rounded-2xl bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border flex items-center justify-center text-brand-light-text dark:text-brand-text">
                        {isAcad ? <GraduationCap size={24} className="text-brand-primary" /> : <BookOpen size={24} className="text-brand-secondary" />}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold font-display text-brand-light-text dark:text-brand-text">
                          {edu.institution}
                        </h3>
                        <div className="inline-flex items-center gap-1 mt-1 text-xs text-brand-light-text/50 dark:text-brand-text/45">
                          <Calendar size={12} />
                          <span>{edu.period}</span>
                        </div>
                      </div>
                    </div>

                    {/* Degree & Description */}
                    <div className="space-y-2 pt-2">
                      <h4 className="font-semibold text-base text-brand-light-text dark:text-brand-text">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-brand-light-text/60 dark:text-brand-text/50 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
