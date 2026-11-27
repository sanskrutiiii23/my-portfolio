import { useState, useEffect } from "react";
import "./App.css";
import myPic from "./assets/my_pic.jpeg";
import chef from "./assets/chef.jpeg";
import lifequest from "./assets/lifequest.png";
import leowatch from "./assets/leowatch.png";
import sbLogo from "./assets/SB LOGO.webp";
import StarfieldCanvas from "./components/StarfieldCanvas";
import ProjectModal from "./components/ProjectModal";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedSkillTab, setSelectedSkillTab] = useState("all");

  // Interactive Bento Micro-Features
  const [timeString, setTimeString] = useState("");
  const [orbitActive, setOrbitActive] = useState(true);
  const [selectedIngredients, setSelectedIngredients] = useState(["Eggs", "Tomatoes"]);
  const [rpgXp, setRpgXp] = useState(480);
  const [rpgLevel, setRpgLevel] = useState(14);

  // Live IST Clock (Gaurav Saxena signature feature)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setTimeString(new Intl.DateTimeFormat("en-GB", options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText("sanskrutiborade07@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const navLinks = [
    { name: "Overview", href: "#hero" },
    { name: "Laboratory", href: "#laboratory" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Arsenal", href: "#stack" },
    { name: "Contact", href: "#contact" },
  ];

  const highlights = [
    {
      metric: "SIH '26 Shortlisted",
      label: "Space Debris & Orbit Console",
      tag: "🏆 Internal Winner",
      subtext: "Team Delta • CesiumJS 3D Globe",
      color: "border-orange-500/30 text-orange-400 bg-orange-500/10",
    },
    {
      metric: "Tech Zephyr 4.0 Winner",
      label: "24-Hour Web Hackathon",
      tag: "⚔️ IIT Bhubaneswar",
      subtext: "LifeQuest RPG Productivity App",
      color: "border-indigo-500/30 text-indigo-400 bg-indigo-500/10",
    },
    {
      metric: "2nd Runner-Up",
      label: "CaseVerse 2.0 (Ditto)",
      tag: "🥉 National Case",
      subtext: "Product & Market Analytics",
      color: "border-amber-500/30 text-amber-400 bg-amber-500/10",
    },
    {
      metric: "NIT Rourkela '29",
      label: "Undergraduate Technologist",
      tag: "🎓 Active Dev",
      subtext: "WebWiz • GDSC • ACC Designer",
      color: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    },
  ];

  const skillsCategories = [
    {
      id: "all",
      name: "All Disciplines",
    },
    {
      id: "frontend-3d",
      name: "Frontend & 3D Web",
    },
    {
      id: "backend-api",
      name: "Backend & Systems",
    },
    {
      id: "ai-llm",
      name: "AI & LLM Workflows",
    },
    {
      id: "analytics-design",
      name: "Data & UI/UX Design",
    },
  ];

  const skillsData = [
    {
      name: "React & Next.js Ecosystem",
      category: "frontend-3d",
      level: "Advanced",
      years: "Core",
      tag: "Framework",
    },
    {
      name: "CesiumJS (3D Earth & Orbits)",
      category: "frontend-3d",
      level: "Specialized",
      years: "3D Web",
      tag: "WebGL / Geospatial",
    },
    {
      name: "Tailwind CSS & Modern Styling",
      category: "frontend-3d",
      level: "Advanced",
      years: "Core",
      tag: "Design System",
    },
    {
      name: "JavaScript (ES6+) & TypeScript",
      category: "frontend-3d",
      level: "Proficient",
      years: "Lang",
      tag: "Language",
    },
    {
      name: "Node.js & Express Architecture",
      category: "backend-api",
      level: "Proficient",
      years: "Backend",
      tag: "Runtime",
    },
    {
      name: "RESTful APIs & Microservices",
      category: "backend-api",
      level: "Proficient",
      years: "Integration",
      tag: "API Architecture",
    },
    {
      name: "Git, GitHub & CI Workflows",
      category: "backend-api",
      level: "Advanced",
      years: "Tooling",
      tag: "VCS",
    },
    {
      name: "Groq Cloud API & Llama-3",
      category: "ai-llm",
      level: "Specialized",
      years: "AI/LLM",
      tag: "High-Speed Inference",
    },
    {
      name: "Prompt Engineering & Agent Workflows",
      category: "ai-llm",
      level: "Proficient",
      years: "Applied AI",
      tag: "Agents & LLMs",
    },
    {
      name: "Figma & Interactive Prototyping",
      category: "analytics-design",
      level: "Advanced",
      years: "UI/UX",
      tag: "Product Design",
    },
    {
      name: "Power BI & Data Visualization",
      category: "analytics-design",
      level: "Proficient",
      years: "BI",
      tag: "Analytics",
    },
    {
      name: "Market Research & Strategic Modeling",
      category: "analytics-design",
      level: "Advanced",
      years: "Consulting",
      tag: "Case Studies",
    },
  ];

  const allProjects = [
    {
      id: "leowatch",
      title: "LEO WATCH",
      subtitle: "3D Satellite & Space Debris Orbit Console",
      category: "3d-web",
      badge: "🏆 SIH '26 Shortlist (Internal Winner)",
      badgeColor: "bg-orange-500/15 text-orange-300 border-orange-500/30",
      image: leowatch,
      team: "Team Delta (NIT Rourkela)",
      role: "Lead 3D Orbit View & Telemetry HUD",
      description:
        "Engineered an interactive 3D geospatial tracker built for Smart India Hackathon 2026. Renders live Low-Earth Orbit satellites, calculates orbital propagation using SGP4 mathematics, and computes conjunction encounter risks with warning indicators in real time.",
      highlights: [
        "Interactive 3D Earth globe powered by CesiumJS with smooth camera controls",
        "SGP4 orbital math rendering real-time satellite & space junk trajectories",
        "Conjunction risk detection calculating miss distances and collision warnings",
      ],
      tags: ["CesiumJS", "React", "SGP4 Math", "Tailwind CSS", "3D WebGL"],
      demoUrl: "https://leowatch.vercel.app/orbit-view",
      demoLabel: "Launch Live 3D Console",
      githubUrl: "https://github.com/sanskrutiiii23/space-debris",
    },
    {
      id: "chef-groq",
      title: "Chef Groq",
      subtitle: "Instant AI Recipe Streaming with Groq & Llama-3",
      category: "ai-llm",
      badge: "⚡ Solo Project • Ultra-Low Latency",
      badgeColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      image: chef,
      team: "Solo Architecture & Engineering",
      role: "End-to-End Development & LLM Integration",
      description:
        "Solving pantry food waste with instantaneous intelligence. Users pick or input leftover ingredients, and Chef Groq streams back tailored, restaurant-grade recipes with step-by-step instructions in under 800ms using Groq's high-speed Llama-3 API.",
      highlights: [
        "Sub-second streaming token inference powered by Groq Llama-3 API",
        "Smart leftover-ingredient matching algorithm reducing household food waste",
        "Modern responsive glassmorphic UI built with React and Tailwind CSS",
      ],
      tags: ["React", "Groq API", "Llama-3", "Tailwind CSS", "Vercel"],
      demoUrl: "https://chef-groq-seven.vercel.app/",
      demoLabel: "Launch Chef Groq",
      githubUrl: "https://github.com/sanskrutiiii23/chef_groq",
    },
    {
      id: "lifequest",
      title: "LifeQuest",
      subtitle: "RPG Habit & Quest Engine Built in 24 Hours",
      category: "hackathon",
      badge: "⚔️ Tech Zephyr 4.0 Winner (IIT BBSR)",
      badgeColor: "bg-purple-500/15 text-purple-300 border-purple-500/30",
      image: lifequest,
      team: "Team Delta-X (Sanskruti Borade, Arnab Naskar, Namrata Patange)",
      role: "Frontend Architect & Game UI Engine",
      description:
        "Coded and deployed in a continuous 24-hour hackathon sprint at IIT Bhubaneswar. Turns dull daily tasks into addictive RPG quests with hero leveling, experience points (XP), gold rewards, streak multipliers, and attribute progression.",
      highlights: [
        "Full gamified quest loop with XP rewards, gold loot, and difficulty ranks",
        "Hero character inventory with HP/MP gauges and leveling dynamics",
        "Developed, tested, and shipped to Vercel within a strict 24-hour window",
      ],
      tags: ["React", "Tailwind CSS", "Game Mechanics", "State Engine"],
      demoUrl: "https://lifequest-rpg-deltax.vercel.app/app",
      demoLabel: "Launch RPG App",
      githubUrl: "https://lnkd.in/d3YayPTc",
    },
  ];

  const experienceData = [
    {
      company: "Optylize",
      role: "AI Consulting Intern",
      period: "May 2026 – Aug 2026",
      location: "Remote",
      type: "Internship",
      bullets: [
        "Analyzed AI and LLM workflows, synthesizing industry benchmarks for client deployment.",
        "Evaluated model inference latency and agentic architectures to optimize workflow automation.",
        "Formulated data synthesis reports driving client AI transformation roadmaps.",
      ],
      skills: ["LLM Workflows", "Prompt Architecture", "AI Automation", "Research"],
    },
    {
      company: "WebWiz NIT Rourkela",
      role: "Web Developer",
      period: "Oct 2025 – Present",
      location: "NIT Rourkela, India",
      type: "Official Club",
      bullets: [
        "Active developer at NIT Rourkela's premier web & tech development club.",
        "Collaborated on student portal interfaces, technical hackathons, and web dev bootcamps.",
        "Built responsive, accessible components using modern React and Tailwind CSS practices.",
      ],
      skills: ["React", "Tailwind CSS", "Single Page Apps", "Code Reviews"],
    },
    {
      company: "Google Developer Student Clubs (GDSC)",
      role: "Developer & Core Member",
      period: "2025 – Present",
      location: "NIT Rourkela, India",
      type: "Community",
      bullets: [
        "Organized community workshops on cloud fundamentals, modern web, and Git/GitHub.",
        "Contributed to student community tooling and open-source project sprints.",
      ],
      skills: ["Web Technologies", "Git", "Community Mentorship", "Hackathons"],
    },
    {
      company: "Akrosh Creative Club (ACC)",
      role: "Designer & Junior Analyst",
      period: "2025 – Present",
      location: "NIT Rourkela, India",
      type: "Design & Analytics",
      bullets: [
        "Designed promotional campaigns and visual identity kits using Figma and Canva.",
        "Analyzed digital engagement metrics to improve campus outreach and content reception.",
      ],
      skills: ["Figma", "Visual Hierarchy", "Design Systems", "Audience Analytics"],
    },
    {
      company: "McKinsey.org",
      role: "Forward Program Fellow",
      period: "2025 – 2026",
      location: "Global Cohort",
      type: "Professional Cohort",
      bullets: [
        "Selected for competitive global program focusing on structured problem solving.",
        "Trained in agile business communication, data-driven synthesis, and digital adaptability.",
      ],
      skills: ["Structured Problem Solving", "Strategic Synthesis", "Agile Execution"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#090a0f] text-[#f1f5f9] bg-grid-pattern selection:bg-[#e0633a]/30 selection:text-white relative overflow-x-hidden font-sans">
      {/* Dynamic Starfield Canvas Background */}
      <StarfieldCanvas />

      {/* Ambient Radial Spotlight (Gaurav Saxena warm coral + cosmic glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#e0633a]/12 via-[#6366f1]/8 to-transparent pointer-events-none -z-10 blur-3xl" />

      {/* Gaurav Saxena Floating Glass Pill Navigation Bar */}
      <header className="sticky top-5 z-50 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="bg-[#0f121c]/80 border border-white/[0.08] backdrop-blur-2xl rounded-full px-5 sm:px-6 h-14 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
          {/* Brand Logo & Name */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="relative">
              <img
                src={sbLogo}
                alt="Sanskruti Borade Logo"
                className="w-7 h-7 rounded-full border border-white/20 p-0.5 object-cover"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-[#0f121c]" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-white group-hover:text-[#ff8e68] transition-colors">
                Sanskruti Borade
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium text-slate-300 hover:text-white transition-colors duration-150 py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Nav Actions / Resume CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Live IST indicator */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>IST {timeString || "15:30"}</span>
            </div>

            <a
              href="/Sanskruti_Borade_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gradient-to-r from-[#e0633a] to-[#ff8e68] text-white hover:brightness-110 transition-all shadow-[0_2px_15px_rgba(224,99,58,0.35)] flex items-center gap-1.5"
            >
              <span>Resume</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 p-4 bg-[#0f121c]/95 border border-white/10 rounded-2xl space-y-2.5 shadow-2xl backdrop-blur-xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <a
                href="/Sanskruti_Borade_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-xs font-semibold py-2.5 rounded-full bg-gradient-to-r from-[#e0633a] to-[#ff8e68] text-white"
              >
                Download Resume (PDF)
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Body */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO SECTION (Gaurav Saxena Style: Large Headline, Bento Frame, Geo Tag) */}
        <section id="hero" className="pt-16 md:pt-24 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content (Cols 7) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Status Pill Indicator */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#151926]/80 border border-white/[0.09] text-xs font-medium backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-slate-300">Available for Summer '26 Internships</span>
                <span className="text-slate-600">•</span>
                <span className="font-mono text-[11px] text-[#ff8e68]">NIT ROURKELA</span>
              </div>

              {/* Headline */}
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#e0633a] font-semibold">
                  Full-Stack Developer & Creative Technologist
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                  Engineering 3D systems, <span className="text-gradient-coral">AI workflows</span> & modern web apps.
                </h1>
              </div>

              {/* Storytelling Bio */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
                I’m an undergraduate technologist at the <strong>National Institute of Technology, Rourkela</strong> ('29). Shortlisted for <strong>Smart India Hackathon 2026</strong> (3D Space Debris Tracker) and winner of <strong>Tech Zephyr 4.0</strong> (24h Web Hackathon). I bridge high-performance frontend engineering with 3D geospatial visuals (CesiumJS), high-speed LLM APIs (Groq Llama-3), and clean UI/UX systems.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="#laboratory"
                  className="bg-gradient-to-r from-[#e0633a] to-[#ff8e68] text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:brightness-110 shadow-[0_4px_25px_rgba(224,99,58,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Selected Work</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M19 9l-7 7-7-7" />
                  </svg>
                </a>

                <a
                  href="/Sanskruti_Borade_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.12] hover:border-[#ff8e68]/40 text-slate-200 hover:text-white font-medium text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all flex items-center gap-2 shadow-sm"
                >
                  <svg className="w-4 h-4 text-[#ff8e68]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Resume (PDF)</span>
                  <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white font-medium text-xs uppercase tracking-wider px-5 py-3.5 rounded-full transition-all"
                >
                  Contact
                </a>
              </div>

              {/* Social Pills */}
              <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mr-1">Reach:</span>
                <a
                  href="https://github.com/sanskrutiiii23"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.08] text-slate-400 hover:text-white transition-all shadow-sm"
                  aria-label="GitHub"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/in/sanskruti-borade-39291536b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.08] text-slate-400 hover:text-white transition-all shadow-sm"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3z" />
                  </svg>
                </a>

                <button
                  onClick={copyEmailToClipboard}
                  className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.08] text-slate-400 hover:text-white transition-all shadow-sm cursor-pointer"
                  title="Copy email address"
                  aria-label="Copy Email"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Right Profile Bento Card (Cols 5) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                {/* Glow ring */}
                <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-[#e0633a]/30 via-indigo-500/20 to-purple-500/10 blur-xl opacity-75" />
                
                {/* Bento Frame */}
                <div className="relative rounded-3xl bg-[#111420]/85 border border-white/[0.1] p-4 shadow-2xl backdrop-blur-xl space-y-4">
                  {/* Photo container */}
                  <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/[0.08] bg-black">
                    <img
                      src={myPic}
                      alt="Sanskruti Borade"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111420] via-transparent to-transparent opacity-60" />

                    {/* Geo Coordinates Watermark */}
                    <div className="absolute top-3 left-3 bg-[#0a0c14]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono text-slate-300">
                      📍 22.2530° N, 84.9010° E
                    </div>

                    <div className="absolute bottom-3 right-3 bg-[#e0633a]/90 text-white backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-semibold">
                      NIT Rourkela '29
                    </div>
                  </div>

                  {/* Micro stats under picture */}
                  <div className="grid grid-cols-2 gap-2 text-left pt-1">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-[10px] uppercase font-mono text-slate-400">Status</div>
                      <div className="text-xs font-semibold text-white flex items-center gap-1.5 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Ready to build</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-[10px] uppercase font-mono text-slate-400">Focus</div>
                      <div className="text-xs font-semibold text-white mt-0.5">
                        3D, AI & Full-Stack
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO STATS / KEY METRICS (Gaurav Saxena Style Bento Grid) */}
        <section className="pb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((h, index) => (
              <div
                key={index}
                className="bento-card rounded-2xl p-5 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${h.color}`}>
                      {h.tag}
                    </span>
                    <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[#ff8e68] transition-colors">
                    {h.metric}
                  </h3>
                  <p className="text-xs text-slate-300 font-medium">{h.label}</p>
                </div>
                <div className="pt-4 mt-3 border-t border-white/[0.06] text-[11px] text-slate-400">
                  {h.subtext}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* THE LABORATORY: GAURAV SAXENA SIGNATURE INTERACTIVE BENTO SHOWCASE */}
        <section id="laboratory" className="py-20 border-t border-white/[0.08]">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e0633a]/10 border border-[#e0633a]/25 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8e68]">
              The Laboratory
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Signature Interactive Systems
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Live, dynamic architectural prototypes and engineering systems engineered for real-world impact.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Card 1: LEO WATCH 3D Console (Span 7) */}
            <div className="lg:col-span-7 bento-card bento-card-coral rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
                    <span className="font-mono text-xs text-orange-400 uppercase tracking-wider font-semibold">
                      3D Orbital Telemetry Console
                    </span>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-slate-300">
                    CesiumJS • SGP4
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    LEO WATCH — Satellite & Space Debris Tracker
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Designed for Smart India Hackathon 2026. Computes satellite orbits and orbital debris trajectories in real time with 3D geospatial globe views and collision risk screening.
                  </p>
                </div>

                {/* Interactive Simulated Orbit HUD Panel */}
                <div className="p-4 rounded-2xl bg-[#090b12] border border-white/[0.08] space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono border-b border-white/[0.06] pb-2">
                    <span className="text-slate-400">TELEMETRY STREAM: {orbitActive ? "LIVE PROPAGATING" : "PAUSED"}</span>
                    <button
                      onClick={() => setOrbitActive(!orbitActive)}
                      className="text-[11px] px-2 py-0.5 rounded bg-white/[0.08] hover:bg-white/[0.15] text-white transition-colors cursor-pointer"
                    >
                      {orbitActive ? "Pause SGP4" : "Resume SGP4"}
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 rounded-xl bg-white/[0.03]">
                      <div className="text-[10px] text-slate-400 font-mono">Altitude</div>
                      <div className="text-xs font-bold text-orange-400 font-mono">542.8 km</div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/[0.03]">
                      <div className="text-[10px] text-slate-400 font-mono">Velocity</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono">7.61 km/s</div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/[0.03]">
                      <div className="text-[10px] text-slate-400 font-mono">Conjunction Risk</div>
                      <div className="text-xs font-bold text-indigo-400 font-mono">0.0024% (Low)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action row */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://leowatch.vercel.app/orbit-view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-xs font-semibold py-3 px-4 rounded-xl bg-white text-slate-950 hover:bg-slate-200 transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Launch 3D Console</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  href="https://github.com/sanskrutiiii23/space-debris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold py-3 px-4 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] text-white transition-all flex items-center gap-1.5"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>Code</span>
                </a>
              </div>
            </div>

            {/* Card 2: Chef Groq AI Engine (Span 5) */}
            <div className="lg:col-span-5 bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald-400 uppercase tracking-wider font-semibold">
                    Sub-Second LLM Streaming
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-slate-300">
                    Groq • Llama-3
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Chef Groq — Leftover AI Recipe Streamer
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Turns random refrigerator leftovers into instant recipes with preparation steps in milliseconds via Groq's high-speed LPU inference.
                  </p>
                </div>

                {/* Interactive Ingredient Selector */}
                <div className="p-4 rounded-2xl bg-[#090b12] border border-white/[0.08] space-y-3">
                  <div className="text-[11px] font-mono text-slate-400">Pantry Ingredients Selector:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Eggs", "Tomatoes", "Garlic", "Rice", "Cheese", "Spinach"].map((ing) => {
                      const isSelected = selectedIngredients.includes(ing);
                      return (
                        <button
                          key={ing}
                          onClick={() => {
                            if (isSelected) {
                              setSelectedIngredients(selectedIngredients.filter((i) => i !== ing));
                            } else {
                              setSelectedIngredients([...selectedIngredients, ing]);
                            }
                          }}
                          className={`text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-semibold"
                              : "bg-white/[0.04] border-white/10 text-slate-400 hover:text-white"
                          }`}
                        >
                          {isSelected ? `✓ ${ing}` : `+ ${ing}`}
                        </button>
                      );
                    })}
                  </div>
                  <div className="text-[11px] text-emerald-400/90 font-mono pt-1">
                    Prompt: "{selectedIngredients.join(", ")}" → 520 tokens/sec
                  </div>
                </div>
              </div>

              {/* Action row */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://chef-groq-seven.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-xs font-semibold py-3 px-4 rounded-xl bg-white text-slate-950 hover:bg-slate-200 transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <span>Test Chef Groq</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  href="https://github.com/sanskrutiiii23/chef_groq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] text-white transition-all"
                  aria-label="Chef Groq GitHub"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Card 3: LifeQuest Gamification (Span 6) */}
            <div className="lg:col-span-6 bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-purple-400 uppercase tracking-wider font-semibold">
                    Gamified Productivity Loop
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-slate-300">
                    Tech Zephyr 4.0 Winner
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    LifeQuest — 24-Hour Hackathon RPG App
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Designed, coded, and deployed within a continuous 24-hour sprint at IIT Bhubaneswar. Converts daily tasks into RPG quests with hero leveling, XP rewards, and stat progression.
                  </p>
                </div>

                {/* Interactive RPG Level Bar */}
                <div className="p-4 rounded-2xl bg-[#090b12] border border-white/[0.08] space-y-2.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-purple-300">Level {rpgLevel} Hero</span>
                    <span className="text-slate-400">{rpgXp} / 500 XP</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full transition-all duration-300"
                      style={{ width: `${(rpgXp / 500) * 100}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-400">Streak: 🔥 14 Days Active</span>
                    <button
                      onClick={() => {
                        if (rpgXp + 60 >= 500) {
                          setRpgXp((rpgXp + 60) - 500);
                          setRpgLevel(rpgLevel + 1);
                        } else {
                          setRpgXp(rpgXp + 60);
                        }
                      }}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 hover:bg-purple-500/30 transition-colors cursor-pointer"
                    >
                      + Complete Quest (+60 XP)
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://lifequest-rpg-deltax.vercel.app/app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-xs font-semibold py-3 px-4 rounded-xl bg-white text-slate-950 hover:bg-slate-200 transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <span>Launch LifeQuest</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  href="https://lnkd.in/d3YayPTc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] text-white transition-all"
                  aria-label="LifeQuest Demo"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Card 4: Strategic Consulting & Analytics (Span 6) */}
            <div className="lg:col-span-6 bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-amber-400 uppercase tracking-wider font-semibold">
                    Product & Market Strategy
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-slate-300">
                    Ditto Case • McKinsey Fellow
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    CaseVerse 2.0 & Analytics Consulting
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Secured 2nd Runner-Up in the national Ditto Insurance Case Competition. Synthesized customer acquisition funnels, retention mechanics, and market modeling.
                  </p>
                </div>

                {/* Analytical Metrics */}
                <div className="p-4 rounded-2xl bg-[#090b12] border border-white/[0.08] grid grid-cols-2 gap-3 text-left">
                  <div className="p-2.5 rounded-xl bg-white/[0.03]">
                    <div className="text-[10px] font-mono text-slate-400">Award</div>
                    <div className="text-xs font-bold text-amber-400">2nd Runner-Up (National)</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.03]">
                    <div className="text-[10px] font-mono text-slate-400">Discipline</div>
                    <div className="text-xs font-bold text-white">Power BI & Strategy</div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#experience"
                  className="w-full text-center text-xs font-semibold py-3 px-4 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] text-white transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Review Work Experience & Impact</span>
                  <span className="text-[#ff8e68]">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS REPOSITORY (Gaurav Saxena Style Cards with Modals) */}
        <section id="projects" className="py-20 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e0633a]/10 border border-[#e0633a]/25 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8e68]">
                Selected Repositories
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Featured Projects
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl">
                High-impact web systems and products built for hackathons, engineering competitions, and live deployment.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Projects" },
                { id: "3d-web", label: "3D & Geospatial" },
                { id: "ai-llm", label: "AI & LLMs" },
                { id: "hackathon", label: "Hackathons" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`text-xs px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                    activeFilter === f.id
                      ? "bg-gradient-to-r from-[#e0633a] to-[#ff8e68] text-white shadow-sm font-semibold"
                      : "bg-white/[0.04] text-slate-400 hover:text-white border border-white/[0.08]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProjects
              .filter((p) => activeFilter === "all" || p.category === activeFilter)
              .map((project, idx) => (
                <div
                  key={idx}
                  className="bento-card rounded-2xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    {/* Mockup Topbar */}
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#0a0c14] border-b border-white/[0.08]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                      </div>
                      <div className="text-[10px] tracking-wider font-mono text-slate-400 bg-white/[0.04] px-2.5 py-0.5 rounded border border-white/[0.08]">
                        {project.id}.app
                      </div>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                    </div>

                    {/* Preview Image */}
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-black">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111420] via-transparent to-transparent opacity-90" />
                      
                      <div className="absolute top-3 left-3">
                        <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border backdrop-blur-md shadow-md ${project.badgeColor}`}>
                          {project.badge}
                        </span>
                      </div>
                    </div>

                    {/* Project Body */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-[#ff8e68] transition-colors tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-xs text-slate-400 font-medium mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs space-y-1">
                        <div className="text-slate-300 font-medium">
                          ⚡ Role: <span className="text-white font-semibold">{project.role}</span>
                        </div>
                        <div className="text-slate-400 text-[11px]">{project.team}</div>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed font-normal">
                        {project.description}
                      </p>

                      <div className="space-y-1 pt-1">
                        {project.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                            <span className="text-[#ff8e68] font-bold">✦</span>
                            <span className="leading-relaxed">{h}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Project Action Footer */}
                  <div className="p-6 pt-0 space-y-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="w-full text-center text-xs font-semibold py-2.5 px-4 rounded-xl bg-[#e0633a]/15 border border-[#e0633a]/30 hover:bg-[#e0633a]/25 text-[#ff8e68] hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <span>Interactive Deep Dive</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center text-xs font-semibold py-2.5 px-3 rounded-xl bg-white text-slate-950 hover:bg-slate-200 transition-all flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <span>{project.demoLabel}</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium py-2.5 px-3.5 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.12] text-white transition-all flex items-center gap-1.5"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                          </svg>
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* WORK EXPERIENCE & LEADERSHIP (Gaurav Saxena Timeline Section) */}
        <section id="experience" className="py-20 border-t border-white/[0.08]">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e0633a]/10 border border-[#e0633a]/25 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8e68]">
              Track Record
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Work Experience & Leadership
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Internships, engineering clubs, and global fellowship cohorts.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {experienceData.map((exp, index) => (
              <div
                key={index}
                className="bento-card rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-start justify-between gap-6 group hover:-translate-y-0.5"
              >
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#ff8e68] transition-colors">
                      {exp.company}
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-slate-300">
                      {exp.type}
                    </span>
                  </div>

                  <div className="text-xs text-[#ff8e68] font-mono font-medium">
                    {exp.role} • <span className="text-slate-400">{exp.location}</span>
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                        <span className="text-[#e0633a] font-bold mt-0.5">›</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.skills.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-slate-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:text-right shrink-0">
                  <span className="font-mono text-xs text-slate-400 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                    {exp.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ARSENAL / TECH STACK (Gaurav Saxena Matrix Chips) */}
        <section id="stack" className="py-20 border-t border-white/[0.08]">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e0633a]/10 border border-[#e0633a]/25 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8e68]">
              Technical Arsenal
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Skills & Engineering Stack
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Modern frameworks, runtimes, and libraries I deploy across production web apps.
            </p>

            {/* Category tabs */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {skillsCategories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedSkillTab(c.id)}
                  className={`text-xs px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                    selectedSkillTab === c.id
                      ? "bg-gradient-to-r from-[#e0633a] to-[#ff8e68] text-white shadow-sm font-semibold"
                      : "bg-white/[0.04] text-slate-400 hover:text-white border border-white/[0.08]"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {skillsData
              .filter((s) => selectedSkillTab === "all" || s.category === selectedSkillTab)
              .map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="bento-card rounded-2xl p-4 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#ff8e68]">{skill.tag}</span>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#ff8e68] transition-colors">
                      {skill.name}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono pt-3 border-t border-white/[0.06] text-slate-400">
                    <span>{skill.level}</span>
                    <span className="text-emerald-400">{skill.years}</span>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* UI/UX & FIGMA SHOWCASE */}
        <section className="py-20 border-t border-white/[0.08]">
          <div className="bento-card bento-card-coral rounded-3xl p-8 sm:p-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff8e68]" />
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#ff8e68]">
                  Design Architecture
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Figma UI/UX & Design Systems
              </h3>
              <p className="text-slate-300 text-sm sm:text-base max-w-lg leading-relaxed">
                Before code, I architect component libraries, responsive breakpoints, and user flows in Figma so products scale predictably.
              </p>
            </div>

            <a
              href="https://www.figma.com/design/Ah5XNbQf0UnBO98bfgnhKM/All?node-id=0-1&t=G1fqPeZXilr1v0xX-1"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap px-6 py-3.5 rounded-full bg-gradient-to-r from-[#e0633a] to-[#ff8e68] text-white font-semibold text-xs uppercase tracking-wider shadow-[0_4px_25px_rgba(224,99,58,0.35)] hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Open Figma File</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </section>

        {/* CONTACT / HIRE ME SECTION (Gaurav Saxena High-Conversion Block) */}
        <section id="contact" className="py-24 border-t border-white/[0.08]">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e0633a]/10 border border-[#e0633a]/25 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8e68]">
                <span>Get In Touch</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Let's Build Something Exceptional
              </h2>
              <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
                Currently open to software engineering internships, technical consulting, and high-impact collaborative projects.
              </p>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:sanskrutiborade07@gmail.com"
                className="bg-white hover:bg-slate-200 text-slate-950 font-semibold px-8 py-4 rounded-full shadow-[0_4px_25px_rgba(255,255,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Email Me Directly</span>
              </a>

              <button
                onClick={copyEmailToClipboard}
                className="bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-white/30 text-white font-medium px-7 py-4 rounded-full transition-all flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider cursor-pointer shadow-sm"
              >
                <svg className="w-4 h-4 text-[#ff8e68]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copiedEmail ? "Copied to Clipboard! ✓" : "Copy Email Address"}</span>
              </button>

              <a
                href="/Sanskruti_Borade_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-[#ff8e68]/40 text-slate-200 hover:text-white font-medium px-7 py-4 rounded-full transition-all flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                <svg className="w-4 h-4 text-[#ff8e68]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Download Resume</span>
              </a>
            </div>

            {/* Direct Contact Metadata Pill */}
            <div className="pt-4 flex flex-wrap justify-center gap-6 text-xs text-slate-400 font-mono">
              <div>📞 +91 8928141813</div>
              <div>📍 NIT Rourkela, India</div>
              <div>⚡ Timezone: IST (UTC+5:30)</div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#07080d] py-10 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="font-semibold text-white">Sanskruti Borade</span>
            <span>•</span>
            <span>National Institute of Technology, Rourkela</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px]">
            <a href="#hero" className="hover:text-white transition-colors">Overview</a>
            <a href="#laboratory" className="hover:text-white transition-colors">Laboratory</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="/Sanskruti_Borade_Resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-[#ff8e68]">Resume (PDF)</a>
            <a href="https://github.com/sanskrutiiii23" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/sanskruti-borade-39291536b/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>

          <div className="text-[11px] font-mono">
            © {new Date().getFullYear()} • Engineered with React, Vite & Tailwind CSS
          </div>
        </div>
      </footer>

      {/* Interactive Project Console Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </div>
  );
}
