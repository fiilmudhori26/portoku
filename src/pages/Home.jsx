import React from 'react';
import { motion } from 'framer-motion';
import {
  AboutSection,
  JourneySection,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  EducationSection,
  CertificatesSection,
  BlogSection,
  ContactSection,
  HeroSection
} from '../components';

const Home = () => {
  // Common container padding
  const sectionClass = "min-h-[60vh] flex flex-col items-center justify-center p-6 md:p-12 border-b border-brand-glass-border relative overflow-hidden";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col w-full"
    >

      {/* 1. Hero Section */}
      <HeroSection />


      {/* 2. About Section */}
      <AboutSection />

      {/* 3. Learning Journey Section */}
      <JourneySection />

      {/* 4. Skills Section */}
      <SkillsSection />

      {/* 5. Projects Section */}
      <ProjectsSection />

      {/* 6. Experience Section */}
      <ExperienceSection />

      {/* 6b. Education Section */}
      <EducationSection />

      {/* 6c. Certificates Section */}
      <CertificatesSection />


      {/* 7. Blog Section */}
      <BlogSection />

      {/* 8. Contact Section */}
      <ContactSection />
    </motion.div>
  );
};

export default Home;
