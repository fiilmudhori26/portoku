import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BLOG_DATA } from '../data/portfolio';
import GlowCard from './GlowCard';
import BlogModal from './BlogModal';
import { Calendar, Sparkles, ArrowRight } from 'lucide-react';

const BlogSection = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="blog" className="py-24 relative overflow-hidden bg-brand-bg/40 border-b border-brand-glass-border">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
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
            Articles & Thoughts
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            From the Journal
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            Sharing my perspective on coding structures, moral discipline, and web design.
          </motion.p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_DATA.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="h-full cursor-pointer"
              onClick={() => setSelectedArticle(article)}
            >
              <GlowCard className="h-full flex flex-col justify-between group p-6 border-b-2 hover:border-b-brand-secondary transition-all">
                <div className="space-y-4">
                  {/* Category and date row */}
                  <div className="flex items-center justify-between text-xs text-brand-light-text/50 dark:text-brand-text/45">
                    <span className="font-semibold text-brand-primary dark:text-brand-accent uppercase tracking-wider">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>{article.date}</span>
                    </div>
                  </div>

                  {/* Title and Excerpt */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold font-display text-brand-light-text dark:text-brand-text group-hover:text-brand-secondary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-brand-light-text/60 dark:text-brand-text/50 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Bottom link call */}
                <div className="pt-6 mt-6 border-t border-brand-glass-border flex items-center gap-1.5 text-xs font-semibold text-brand-secondary group-hover:text-brand-primary transition-colors">
                  <span>Read Full Article</span>
                  <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dynamic reading modal popup */}
      <AnimatePresence>
        {selectedArticle && (
          <BlogModal
            article={selectedArticle}
            onClose={() => setSelectedArticle(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default BlogSection;
