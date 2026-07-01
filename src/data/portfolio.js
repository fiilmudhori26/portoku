// Static data for Barr's Premium Portfolio Website

export const ABOUT_DATA = {
  story: "I am Barr, a student, santri, and aspiring web developer. I bridge the technical rigor of software engineering with the deep values of discipline, consistency, and character cultivated in the traditional pesantren environment. I love building sleek, modern, and premium web platforms that solve real-world problems.",
  values: [
    { title: "Discipline", desc: "Developed through years of structured boarding school schedules and early morning routines.", icon: "Shield" },
    { title: "Growth Mindset", desc: "A passion for self-taught software development, constantly learning new technologies.", icon: "Cpu" },
    { title: "Consistency", desc: "Approaching code development and content creation with persistence and regular effort.", icon: "Clock" },
  ]
};

export const SKILLS_DATA = [
  { category: "Frontend", items: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend & Dev Tools", items: ["Node.js", "Express", "Git & GitHub", "Vite", "NPM", "PostgreSQL"] },
];

export const EDUCATION_DATA = [
  {
    institution: "State Islamic University",
    degree: "Bachelor of Computer Science / Informatics",
    period: "2023 - Present",
    description: "Focusing on software development, algorithms, and databases.",
  },
  {
    institution: "Pesantren Al-Amanah",
    degree: "Santri (Islamic Studies & Character Dev)",
    period: "2020 - Present",
    description: "Deepening spiritual values, ethics, leadership, and community management.",
  }
];

export const PROJECTS_DATA = [
  {
    id: 1,
    title: "Al-Qur'an Digital Platform",
    category: "Web App",
    tech: ["React", "Tailwind CSS", "API Integration"],
    desc: "A clean digital Al-Qur'an app with translation, audio bookmarks, and sleek dark mode.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com",
    features: ["Smooth Audio Quran Reciters", "Advanced Translation Search", "Verses Bookmarks & Daily reminder notifications", "Strict contrast compliance & accessibility keyboard navigation"]
  },
  {
    id: 2,
    title: "Santri Management Portal",
    category: "Santri-Tech",
    tech: ["React", "Node.js", "Express", "PostgreSQL"],
    desc: "An internal management system built for pesantren administration to track academic progress and daily logs.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com",
    features: ["Real-time student progress tracking", "Pesantren administration invoicing system", "Academic reporting builder and analytics generator", "Role-based authorization dashboard"]
  },
  {
    id: 3,
    title: "Santri-Kreatif Media Hub",
    category: "Frontend",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    desc: "A blogging and learning portal for tech-interested santris, packed with tutorials and video stream overlays.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com",
    features: ["Modular markdown blog reader", "Integrated video editing resource database", "Interactive coding quiz interface", "Smooth scroll-bound micro animations"]
  },
  {
    id: 4,
    title: "Eco-Clean Portfolio Design",
    category: "UI/UX",
    tech: ["Figma", "UI Design", "Visual Prototyping"],
    desc: "A premium high-fidelity UI layout prototype designed with Vercel and Apple design principles in mind.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com",
    features: ["Designed using strict Apple HIG guidelines", "Comprehensive visual component variables library", "Full-flow interactive mockup prototype", "High-contrast dark-mode theme layouts"]
  }
];

export const CERTIFICATES_DATA = [
  {
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    date: "2025",
    link: "https://freecodecamp.org",
  },
  {
    title: "Frontend Developer Career Path",
    issuer: "Scrimba / Dicoding",
    date: "2026",
    link: "https://dicoding.com",
  }
];

export const BLOG_DATA = [
  {
    id: "pesantren-and-programming",
    title: "Codes & Morals: What Pesantren Taught Me About Coding",
    excerpt: "How the daily discipline, focus, and ethics of a boarding school translate perfectly into software craftsmanship.",
    date: "June 25, 2026",
    category: "Philosophy",
    content: [
      "Programming and spiritual discipline might seem like two different worlds. One deals with abstract binary logic and code syntax, while the other centers around spiritual routines and ancient texts. However, having lived in both worlds as a santri and an aspiring developer, I have realized they share a deep philosophical foundation.",
      "The first value pesantren teaches is early-morning focus. Waking up at 4 AM for congregation prayers and study sets a tone of high focus. In coding, high focus is the fuel for entering the 'flow state'. The discipline required to sit for hours debugging complex React code paths is the same discipline trained during long hours of text memorization.",
      "The second value is building clean structures. In Islamic jurisprudence (Fiqh), everything is categorized logically with precise conditions. Similarly, clean code requires clean structures, reusable helper modules, and strict boundary conditions. A santri learns to write and speak with clear, respectful semantics, which matches the software architect's goal of writing self-documenting, clean, and clean-running code.",
      "Ultimately, technology is just a tool, but character (Akhlaq) determines its impact. Bridging software engineering with ethical values ensures that the applications we build are helpful, accessible, and positive for society."
    ]
  },
  {
    id: "mastering-react-framer-motion",
    title: "Making Web Interactivity Alive with Framer Motion",
    excerpt: "A practical guide to adding elegant micro-animations and physics-based motion to your React interfaces.",
    date: "May 14, 2026",
    category: "Development",
    content: [
      "In modern web design, static pages feel unresponsive and dull. An interface that reacts to interaction feels premium and alive. However, there is a fine line between elegant animations and distracting screen clutter. Framer Motion is the perfect tool for React developers to achieve this balance.",
      "To keep animations performant, always use physics-based spring models rather than linear time-based eases. Spring physics model natural velocity and damping, matching real-world physical reactions. For example, a card lifting on hover should feel light, while a popup modal opening should snap into position with a slight elastical bounce.",
      "Another powerful feature is AnimatePresence. React unmounts components instantly from the DOM, causing harsh visual cuts. AnimatePresence delays unmounting until exit animations complete, enabling smooth fade-outs and slides. This is particularly useful for mobile hamburger menus, dynamic filter grids, and case study detail popups.",
      "Remember: micro-animations should assist the user, not distract them. Subtle feedback on buttons, layout changes during filtering, and soft parallax cursor glows elevate the design without adding friction to the user experience."
    ]
  }
];


export const EXPERIENCE_DATA = [
  {
    role: "Freelance Web Developer",
    company: "Self-Employed / Barr Agency",
    period: "2024 - Present",
    desc: "Designing and developing premium responsive React web applications for local businesses and organizations. Optimized build setups reducing web bundle sizes by 35%."
  },
  {
    role: "Tech Content Creator",
    company: "YouTube & Instagram (Self-Employed)",
    period: "2023 - Present",
    desc: "Creating technical programming tutorials, sharing tips on time management as a santri-developer, and educating 5,000+ prospective developers."
  },
  {
    role: "General Secretary - Student Board",
    company: "Pesantren Al-Amanah",
    period: "2022 - 2023",
    desc: "Managed daily administration logs, scheduled community events, and facilitated communications between administrative boards and 200+ boarding students."
  }
];

