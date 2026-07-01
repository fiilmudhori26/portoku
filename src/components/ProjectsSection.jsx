import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS_DATA } from '../data/portfolio';
import GlowCard from './GlowCard';
import Button from './Button';
import ProjectModal from './ProjectModal';
import { Sparkles, Eye, ArrowUpRight } from 'lucide-react';

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  // Get unique project categories dynamically
  const categories = ['all', ...new Set(PROJECTS_DATA.map((p) => p.category))];

  // Filter project lists
  const filteredProjects = activeFilter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-brand-bg/20 border-b border-brand-glass-border">
      {/* Background visual detail lights */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-brand-secondary/5 rounded-full blur-[100px] pointer-events-none" />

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
            My Portfolio
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            Featured Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            A curated showcase of applications built at the intersection of web design, database pipelines, and pesantren systems.
          </motion.p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                activeFilter === cat
                  ? 'bg-brand-primary border-brand-primary text-white shadow-md shadow-brand-primary/20'
                  : 'bg-brand-light-glass dark:bg-brand-glass border-brand-glass-border text-brand-light-text/60 dark:text-brand-text/50 hover:text-brand-light-text dark:hover:text-brand-text'
              }`}
            >
              {cat === 'all' ? 'All Projects' : cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group h-full"
              >
                <GlowCard className="flex flex-col h-full p-0">
                  {/* Card Visual Header Image */}
                  <div className="relative h-56 overflow-hidden bg-brand-light-glass dark:bg-brand-glass">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Dark gradient cover */}
                    <div className="absolute inset-0 bg-black/10 dark:bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                    
                    {/* View project floating badge */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <div className="p-3.5 rounded-full bg-brand-primary text-white shadow-lg flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300">
                        <Eye size={18} />
                      </div>
                    </div>
                  </div>

                  {/* Card content text */}
                  <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                    <div className="space-y-2">
                      {/* Tag indicators */}
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-brand-primary">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-bold font-display text-brand-light-text dark:text-brand-text">
                        {project.title}
                      </h3>
                      <p className="text-xs md:text-sm text-brand-light-text/60 dark:text-brand-text/50 line-clamp-2 leading-relaxed">
                        {project.desc}
                      </p>
                    </div>

                    {/* Tech list & Details call */}
                    <div className="space-y-4 pt-2 border-t border-brand-glass-border">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] px-2 py-0.5 rounded bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border/30 text-brand-light-text/50 dark:text-brand-text/40 font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <Button
                        variant="glass"
                        onClick={() => setSelectedProject(project)}
                        className="w-full justify-between group/btn py-2 text-xs"
                      >
                        View Project Details
                        <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Dynamic Project Details Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
