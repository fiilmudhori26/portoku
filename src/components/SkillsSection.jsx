import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlowCard from './GlowCard';
import { Code, Database, Wrench, Palette, Sparkles, Terminal } from 'lucide-react';

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: <Code className="text-brand-primary" size={20} />,
      desc: 'Crafting responsive, high-performance, and pixel-perfect interfaces.',
      skills: [
        { name: 'React.js', level: 'Advanced', percent: 90 },
        { name: 'JavaScript (ES6+)', level: 'Advanced', percent: 88 },
        { name: 'Tailwind CSS', level: 'Advanced', percent: 95 },
        { name: 'Framer Motion', level: 'Intermediate', percent: 75 },
        { name: 'HTML5 & CSS3', level: 'Advanced', percent: 95 },
        { name: 'React Router', level: 'Advanced', percent: 85 }
      ]
    },
    {
      id: 'backend',
      title: 'Backend & Databases',
      icon: <Database className="text-brand-secondary" size={20} />,
      desc: 'Building robust APIs, server-side structures, and database pipelines.',
      skills: [
        { name: 'Node.js', level: 'Intermediate', percent: 70 },
        { name: 'Express.js', level: 'Intermediate', percent: 75 },
        { name: 'PostgreSQL', level: 'Intermediate', percent: 65 },
        { name: 'REST APIs', level: 'Advanced', percent: 80 }
      ]
    },
    {
      id: 'tools',
      title: 'Workflow & Dev Tools',
      icon: <Wrench className="text-brand-accent" size={20} />,
      desc: 'Modern toolchains ensuring clean version control and deployment.',
      skills: [
        { name: 'Git & GitHub', level: 'Advanced', percent: 85 },
        { name: 'Vite & Webpack', level: 'Intermediate', percent: 80 },
        { name: 'NPM / Yarn', level: 'Advanced', percent: 90 },
        { name: 'Postman', level: 'Advanced', percent: 85 }
      ]
    },
    {
      id: 'creative',
      title: 'Creative & Design',
      icon: <Palette className="text-brand-primary" size={20} />,
      desc: 'Creating visual layouts and video assets for digital media.',
      skills: [
        { name: 'UI/UX Design', level: 'Intermediate', percent: 75 },
        { name: 'Figma', level: 'Intermediate', percent: 70 },
        { name: 'Video Editing', level: 'Intermediate', percent: 80 },
        { name: 'Content Creation', level: 'Intermediate', percent: 80 }
      ]
    }
  ];

  // Filter categories based on active tab selection
  const filteredCategories = activeTab === 'all' 
    ? categories 
    : categories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-brand-bg/40 border-b border-brand-glass-border">
      {/* Background radial overlays */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border mb-4 text-xs font-semibold tracking-wider text-brand-accent uppercase"
          >
            <Sparkles size={12} />
            Tech Stack
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            Skills & Arsenal
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            The technologies and creative tools I work with daily to bring designs to life.
          </motion.p>
        </div>

        {/* Tab Selector Filter */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {['all', 'frontend', 'backend', 'tools', 'creative'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                activeTab === tab
                  ? 'bg-brand-primary border-brand-primary text-white shadow-md shadow-brand-primary/20'
                  : 'bg-brand-light-glass dark:bg-brand-glass border-brand-glass-border text-brand-light-text/60 dark:text-brand-text/50 hover:text-brand-light-text dark:hover:text-brand-text'
              }`}
            >
              {tab === 'all' ? 'Show All' : tab}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredCategories.map((category) => (
            <motion.div
              layout
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <GlowCard className="h-full flex flex-col justify-between">
                <div>
                  {/* Category Title & Icon */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="p-3 rounded-xl bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border flex items-center justify-center">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-display text-brand-light-text dark:text-brand-text">
                        {category.title}
                      </h3>
                      <p className="text-xs text-brand-light-text/40 dark:text-brand-text/40 font-medium">
                        {category.desc}
                      </p>
                    </div>
                  </div>

                  {/* Skills List inside Category */}
                  <div className="space-y-5 mt-6">
                    {category.skills.map((skill, idx) => (
                      <div key={idx} className="space-y-1.5">
                        {/* Name and Level badge */}
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold text-brand-light-text/80 dark:text-brand-text/80">{skill.name}</span>
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border font-medium text-brand-light-text/50 dark:text-brand-text/50">
                            {skill.level}
                          </span>
                        </div>
                        {/* Progress Bar container */}
                        <div className="w-full h-2 rounded-full bg-brand-light-glass dark:bg-brand-glass overflow-hidden border border-brand-glass-border/30">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.percent}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: idx * 0.05 }}
                            className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
