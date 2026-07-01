import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollProgress from '../components/ScrollProgress';
import CursorGlow from '../components/CursorGlow';

const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-brand-bg text-brand-text selection:bg-brand-primary selection:text-white transition-colors duration-300">
      {/* 1. Page Reading Progress Bar */}
      <ScrollProgress />

      {/* 2. Interactive Anti-Gravity Pointer Glow */}
      <CursorGlow />

      {/* 3. Global Navigation Header */}
      <Navbar />

      {/* 4. Main Body Content Viewport */}
      <main className="relative z-10 pt-20 flex-grow min-h-screen">
        {children}
      </main>

      {/* 5. Global Footer Details */}
      <Footer />
    </div>
  );
};

export default MainLayout;
