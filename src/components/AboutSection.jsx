import React from 'react';
import { motion } from 'framer-motion';
import GlowCard from './GlowCard';
import { Shield, Target, Flame, Sparkles } from 'lucide-react';

const AboutSection = () => {
  const values = [
    {
      title: "Discipline (Santri Spirit)",
      desc: "Cultivated through rigorous daily schedules, early morning reflections, and collective community living in the pesantren.",
      icon: <Shield className="text-brand-primary" size={24} />,
      color: "from-brand-primary/20 to-brand-primary/5"
    },
    {
      title: "Continuous Learning (Mahasiswa)",
      desc: "Driven by academic curiosity, mastering computer science theories, algorithmic complexity, and emerging system paradigms.",
      icon: <Target className="text-brand-secondary" size={24} />,
      color: "from-brand-secondary/20 to-brand-secondary/5"
    },
    {
      title: "Consistency & Creation",
      desc: "Committed to refining front-end skills daily while sharing knowledge as a tech content creator to help the community.",
      icon: <Flame className="text-brand-accent" size={24} />,
      color: "from-brand-accent/20 to-brand-accent/5"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-brand-bg/20">
      {/* Visual background details */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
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
            About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            Bridging Faith, Tech & Character
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            A look into the values that guide my coding and daily life.
          </motion.p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Profile Intro Statement */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 h-full"
          >
            <GlowCard className="h-full flex flex-col justify-between border-l-4 border-l-brand-primary">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold font-display text-brand-light-text dark:text-brand-text">
                  Hello, I am Barr.
                </h3>
                <p className="text-sm leading-relaxed text-brand-light-text/70 dark:text-brand-text/70">
                  Currently navigating my path as a computer science university student (**Mahasiswa**) and a boarding school student (**Santri**). This unique overlap shapes my daily perspective, merging tech discipline with moral ethics.
                </p>
                <p className="text-sm leading-relaxed text-brand-light-text/70 dark:text-brand-text/70">
                  As an **Aspiring Web Developer**, I spend my nights designing premium digital experiences. I believe that writing code is like calligraphy—it requires extreme focus, clean structures, and constant refinement.
                </p>
              </div>

              {/* Quick stats indicator */}
              <div className="grid grid-cols-3 gap-4 pt-10 border-t border-brand-glass-border mt-8">
                <div>
                  <h4 className="text-xl md:text-2xl font-bold font-display text-brand-primary">3+</h4>
                  <p className="text-xs text-brand-light-text/50 dark:text-brand-text/40">Years Coding</p>
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-bold font-display text-brand-secondary">10+</h4>
                  <p className="text-xs text-brand-light-text/50 dark:text-brand-text/40">Projects Finished</p>
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-bold font-display text-brand-accent">100%</h4>
                  <p className="text-xs text-brand-light-text/50 dark:text-brand-text/40">Consistent Progress</p>
                </div>
              </div>
            </GlowCard>
          </motion.div>

          {/* Right Panel: Values Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <GlowCard className="flex flex-col md:flex-row gap-6 p-6">
                  {/* Icon holder */}
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${val.color} flex items-center justify-center h-14 w-14 shrink-0 border border-brand-glass-border`}>
                    {val.icon}
                  </div>
                  {/* Content details */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold font-display text-brand-light-text dark:text-brand-text">
                      {val.title}
                    </h3>
                    <p className="text-sm text-brand-light-text/60 dark:text-brand-text/50 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
