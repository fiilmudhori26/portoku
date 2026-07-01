import React from 'react';
import { motion } from 'framer-motion';
import { CERTIFICATES_DATA } from '../data/portfolio';
import GlowCard from './GlowCard';
import { Award, ExternalLink, Sparkles } from 'lucide-react';

const CertificatesSection = () => {
  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-brand-bg border-b border-brand-glass-border">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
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
            Certificates
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            Credentials & Licenses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            Professional development certificates verifying specialized technical skills.
          </motion.p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATES_DATA.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="h-full"
            >
              <GlowCard className="p-6 h-full flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Top info row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border flex items-center justify-center text-brand-accent">
                        <Award size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-brand-light-text dark:text-brand-text line-clamp-1">
                          {cert.title}
                        </h3>
                        <p className="text-xs text-brand-light-text/50 dark:text-brand-text/45 mt-0.5">
                          {cert.issuer} • {cert.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom link verification button */}
                <div className="pt-6 mt-4 border-t border-brand-glass-border flex justify-end">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary dark:text-brand-accent hover:underline"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
