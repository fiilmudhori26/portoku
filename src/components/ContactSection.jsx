import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import GlowCard from './GlowCard';
import Button from './Button';
import SocialIcon from './SocialIcon';
import { SOCIAL_LINKS, OWNER_INFO } from '../constants';
import { Mail, Sparkles, Send, CheckCircle2 } from 'lucide-react';

const ContactSection = () => {
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    setIsSubmitting(true);
    // Simulate API request to deliver message (Replace with Formspree, Web3Forms, or EmailJS in production)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitSuccess(true);
      reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-brand-bg/20 border-b border-brand-glass-border">
      {/* Background lights overlays */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />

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
            Contact Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            Have a project in mind, looking for a developer, or just want to connect?
          </motion.p>
        </div>

        {/* Info & Form layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left panel: Info and direct links */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-display text-brand-light-text dark:text-brand-text">
                Let's discuss details.
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-brand-light-text/70 dark:text-brand-text/70">
                I am open to freelance projects, collaborations, and developer roles. Send me a message and let's bring your ideas to life.
              </p>
              
              {/* Contact info list */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3.5 text-brand-light-text/80 dark:text-brand-text/80">
                  <div className="p-3 rounded-xl bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border text-brand-primary">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-brand-light-text/40 dark:text-brand-text/40 font-medium uppercase">Direct Email</p>
                    <a href={`mailto:${OWNER_INFO.email}`} className="text-sm font-semibold hover:underline">
                      {OWNER_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social media connections */}
            <div className="space-y-4 pt-6 border-t border-brand-glass-border">
              <h4 className="text-xs font-semibold text-brand-light-text/45 dark:text-brand-text/40 uppercase tracking-wider">
                Follow me online
              </h4>
              <div className="flex items-center gap-3">
                {Object.entries(SOCIAL_LINKS).map(([key, url]) => (
                  <motion.a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-xl bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border text-brand-light-text/60 dark:text-brand-text/50 hover:text-brand-primary dark:hover:text-brand-accent transition-colors"
                    aria-label={`Find Barr on ${key}`}
                  >
                    <SocialIcon name={key} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel: Validated Contact Form */}
          <div className="lg:col-span-7">
            <GlowCard className="h-full p-6 md:p-8 flex flex-col justify-center min-h-[400px]">
              <AnimatePresence mode="wait">
                {!isSubmitSuccess ? (
                  /* Form interface */
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit(onSubmit)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    {/* Name and Email inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-name" className="text-xs font-semibold text-brand-light-text/70 dark:text-brand-text/75">Your Name</label>
                        <input
                          type="text"
                          id="contact-name"
                          placeholder="Barr"
                          {...register('name', { required: 'Name is required' })}
                          className={`w-full px-4 py-3 rounded-xl bg-brand-light-glass dark:bg-brand-glass border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary ${
                            errors.name ? 'border-red-500' : 'border-brand-glass-border hover:border-brand-primary/30'
                          }`}
                        />
                        {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="contact-email" className="text-xs font-semibold text-brand-light-text/70 dark:text-brand-text/75">Email Address</label>
                        <input
                          type="email"
                          id="contact-email"
                          placeholder="barr@example.com"
                          {...register('email', {
                            required: 'Email is required',
                            pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' }
                          })}
                          className={`w-full px-4 py-3 rounded-xl bg-brand-light-glass dark:bg-brand-glass border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary ${
                            errors.email ? 'border-red-500' : 'border-brand-glass-border hover:border-brand-primary/30'
                          }`}
                        />
                        {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>}
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-subject" className="text-xs font-semibold text-brand-light-text/70 dark:text-brand-text/75">Subject</label>
                      <input
                        type="text"
                        id="contact-subject"
                        placeholder="Project Partnership / Collaboration proposal"
                        {...register('subject', { required: 'Subject is required' })}
                        className={`w-full px-4 py-3 rounded-xl bg-brand-light-glass dark:bg-brand-glass border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary ${
                          errors.subject ? 'border-red-500' : 'border-brand-glass-border hover:border-brand-primary/30'
                        }`}
                      />
                      {errors.subject && <p className="text-xs text-red-500 font-medium">{errors.subject.message}</p>}
                    </div>

                    {/* Message input */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-message" className="text-xs font-semibold text-brand-light-text/70 dark:text-brand-text/75">Message</label>
                      <textarea
                        rows="4"
                        id="contact-message"
                        placeholder="Hi Barr, I would love to discuss a website project..."
                        {...register('message', { required: 'Message is required' })}
                        className={`w-full px-4 py-3 rounded-xl bg-brand-light-glass dark:bg-brand-glass border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary resize-none ${
                          errors.message ? 'border-red-500' : 'border-brand-glass-border hover:border-brand-primary/30'
                        }`}
                      />
                      {errors.message && <p className="text-xs text-red-500 font-medium">{errors.message.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="w-full mt-2 py-3"
                    >
                      {isSubmitting ? (
                        <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </Button>
                  </motion.form>
                ) : (
                  /* Success interface block */
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center space-y-4 py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
                      className="p-4 bg-brand-accent/15 border border-brand-accent/30 rounded-full text-brand-accent flex items-center justify-center"
                    >
                      <CheckCircle2 size={48} className="stroke-[1.5]" />
                    </motion.div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold font-display text-brand-light-text dark:text-brand-text">
                        Message Sent!
                      </h3>
                      <p className="text-sm text-brand-light-text/60 dark:text-brand-text/50 max-w-sm mx-auto leading-relaxed">
                        Thank you for reaching out. I have received your message and will reply as soon as possible.
                      </p>
                    </div>

                    <Button
                      variant="glass"
                      onClick={() => setIsSubmitSuccess(false)}
                      className="mt-6 text-xs px-5 py-2.5"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
