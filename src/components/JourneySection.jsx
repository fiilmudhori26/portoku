import React from 'react';
import { motion } from 'framer-motion';
import GlowCard from './GlowCard';
import { GraduationCap, BookOpen, Code, Milestone, Calendar } from 'lucide-react';

const JourneySection = () => {
  // Three parallel tracks representing Barr's identity
  const tracks = [
    {
      title: "Academic Track (Mahasiswa)",
      icon: <GraduationCap className="text-brand-primary" size={22} />,
      color: "border-brand-primary",
      glowBg: "bg-brand-primary",
      milestones: [
        {
          year: "2023",
          title: "Informatics Major",
          org: "UIN Computer Science",
          desc: "Began academic study in computer science, focusing on coding logic, mathematical logic, and computing foundations."
        },
        {
          year: "2024",
          title: "Data Structures & OOP",
          org: "UIN CS",
          desc: "Mastered algorithmic complexity, core OOP designs, and relational databases. Started joining university programming clubs."
        },
        {
          year: "2025",
          title: "Research Assistant",
          org: "Web Systems Lab",
          desc: "Assisting faculty members in web research. Co-authored system designs, gaining solid academic research experience."
        }
      ]
    },
    {
      title: "Spiritual & Character Track (Santri)",
      icon: <BookOpen className="text-brand-secondary" size={22} />,
      color: "border-brand-secondary",
      glowBg: "bg-brand-secondary",
      milestones: [
        {
          year: "2020",
          title: "Entered Pesantren Al-Amanah",
          org: "Boarding School",
          desc: "Committed to traditional Islamic studies (Fiqh, Aqidah, Arabic syntax) alongside high school studies, building core discipline."
        },
        {
          year: "2023",
          title: "Student Council Board",
          org: "Pesantren Leadership",
          desc: "Appointed as student coordinator, overseeing daily activities of 200+ fellow students. Formed leadership and crisis-management skills."
        },
        {
          year: "2025",
          title: "Pesantren IT Mentor",
          org: "Social Initiative",
          desc: "Launched a digital literacy workshop inside the pesantren, introducing younger students to programming fundamentals."
        }
      ]
    },
    {
      title: "Technology Track (Developer)",
      icon: <Code className="text-brand-accent" size={22} />,
      color: "border-brand-accent",
      glowBg: "bg-brand-accent",
      milestones: [
        {
          year: "2021",
          title: "Discovered HTML, CSS & JS",
          org: "Self-Taught Path",
          desc: "Started self-learning from books and free courses. Built my very first static website layouts, igniting a passion for UI creation."
        },
        {
          year: "2024",
          title: "Diving deep into React Ecosystem",
          org: "Modern Frameworks",
          desc: "Mastered single-page architectures, hooks, state managers (Redux/Zustand), and utility styling engines like Tailwind CSS."
        },
        {
          year: "2026",
          title: "Freelancing & Content Creation",
          org: "Professional Launch",
          desc: "Designing and shipping projects for local small-to-medium businesses. Sharing tutorials and tips online as a creator."
        }
      ]
    }
  ];

  return (
    <section id="learning-journey" className="py-24 relative overflow-hidden bg-brand-bg">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border mb-4 text-xs font-semibold tracking-wider text-brand-secondary uppercase"
          >
            <Milestone size={12} />
            My Journey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-brand-light-text dark:text-brand-text"
          >
            A Tri-Fold Story
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-light-text/60 dark:text-brand-text/50"
          >
            How academic concepts, moral values, and coding practice come together.
          </motion.p>
        </div>

        {/* 3-Column Parallel Timelines */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start relative">
          {tracks.map((track, trackIdx) => (
            <div key={trackIdx} className="flex flex-col relative">
              {/* Track Title Card */}
              <div className="flex items-center gap-3 mb-10 pb-4 border-b border-brand-glass-border">
                <div className={`p-2.5 rounded-xl bg-brand-light-glass dark:bg-brand-glass border border-brand-glass-border flex items-center justify-center`}>
                  {track.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-brand-light-text dark:text-brand-text">
                  {track.title}
                </h3>
              </div>

              {/* Vertical line indicator */}
              <div className="absolute left-[23px] top-[60px] bottom-[20px] w-[2px] bg-gradient-to-b from-brand-glass-border via-brand-glass-border to-transparent z-0 pointer-events-none" />

              {/* Milestone list */}
              <div className="space-y-10 pl-14 relative">
                {track.milestones.map((ms, msIdx) => (
                  <motion.div
                    key={msIdx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: msIdx * 0.15 }}
                    className="relative group"
                  >
                    {/* Glowing circle indicator on vertical line */}
                    <div className="absolute -left-[51px] top-1.5 z-10 flex items-center justify-center">
                      <div className="w-9 h-9 rounded-full bg-brand-bg border border-brand-glass-border flex items-center justify-center group-hover:border-brand-primary transition-all duration-300">
                        <div className={`w-3.5 h-3.5 rounded-full ${track.glowBg} scale-75 group-hover:scale-110 transition-transform duration-300`} />
                      </div>
                    </div>

                    {/* Timeline card details */}
                    <GlowCard className={`border-t-2 ${track.color} p-5 space-y-3`}>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-primary dark:text-brand-accent">
                        <Calendar size={12} />
                        <span>{ms.year}</span>
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="font-display font-bold text-base text-brand-light-text dark:text-brand-text group-hover:text-brand-primary transition-colors">
                          {ms.title}
                        </h4>
                        <p className="text-xs text-brand-light-text/40 dark:text-brand-text/40 font-medium uppercase tracking-wide">
                          {ms.org}
                        </p>
                      </div>

                      <p className="text-xs text-brand-light-text/60 dark:text-brand-text/50 leading-relaxed">
                        {ms.desc}
                      </p>
                    </GlowCard>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
