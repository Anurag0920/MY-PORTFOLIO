/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, MouseEvent } from "react";
import { motion } from "motion/react";
import { Github, ExternalLink, Calendar, Monitor, Smartphone, Globe, Sun, CloudRain, GraduationCap, LayoutGrid, Coffee, Sparkles } from "lucide-react";
import { PROFILE_DATA, Project } from "../types";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full py-24 px-6 md:px-12 lg:px-24 border-b border-black/5 dark:border-white/5 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* 1. SECTION HEADER */}
        <div className="flex flex-col mb-20">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            03 / PORTFOLIO SHOWCASE
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-[#0A0B0D] dark:text-white max-w-2xl">
            Selected projects that merge <span className="text-brand dark:text-brand-light">visual art</span> with pixel-perfect development.
          </h2>
        </div>

        {/* 2. PROJECTS LIST - Large Immersive Editorial Cards */}
        <div className="flex flex-col gap-28 md:gap-40">
          {PROFILE_DATA.projects.map((proj, idx) => (
            <ProjectCard key={proj.id} project={proj} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  key?: string;
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const mockupRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = mockupRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Relative cursor coordinates from center of the card
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Convert mouse coordinates to degree rotations (pitch & yaw)
    const rotateX = -(mouseY / (height / 2)) * 15; // pitch
    const rotateY = (mouseX / (width / 2)) * 15; // yaw

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const isEven = index % 2 === 0;

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
      id={`project-card-${project.id}`}
    >
      {/* METADATA COLUMN (Left/Right depending on even index) */}
      <div className={`lg:col-span-5 flex flex-col justify-center order-2 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
        {/* Project Index */}
        <div className="font-display font-black text-xs text-brand/80 tracking-widest mb-3 flex items-center gap-2">
          <span>PROJECT {project.number}</span>
          <span className="w-8 h-[1px] bg-brand/30" />
        </div>

        {/* Project Title */}
        <h3 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-[#0A0B0D] dark:text-white leading-tight mb-5">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-base text-[#555] dark:text-[#999] leading-relaxed mb-6 font-medium">
          {project.description}
        </p>

        {/* Technologies used */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono font-black uppercase tracking-wider px-3 py-1.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-lg text-[#555] dark:text-[#CCC]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 z-10">
          <a
            href={project.demo}
            target="_blank"
            referrerPolicy="no-referrer"
            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-brand text-black font-black text-xs uppercase tracking-widest rounded-full overflow-hidden shadow-lg shadow-brand/10 hover:shadow-brand/20 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            id={`proj-btn-demo-${project.id}`}
          >
            <ExternalLink size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            View Project
          </a>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              referrerPolicy="no-referrer"
              className="group inline-flex items-center gap-2 px-6 py-3.5 bg-transparent border border-black/20 dark:border-white/10 hover:border-brand/40 text-[#0A0B0D] dark:text-white font-black text-xs uppercase tracking-widest rounded-full transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              id={`proj-btn-git-${project.id}`}
            >
              <Github size={13} className="text-[#0A0B0D] dark:text-white group-hover:text-brand transition-colors" />
              GitHub Repo
            </a>
          )}
        </div>
      </div>

      {/* 3D DEVICE DISPLAY COLUMN (Right/Left depending on even index) */}
      <div
        className={`lg:col-span-7 flex justify-center items-center order-1 ${isEven ? "lg:order-2" : "lg:order-1"}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovered(true)}
        data-cursor-project="VIEW"
      >
        <div
          ref={mockupRef}
          className="relative w-full max-w-[550px] aspect-[16/10] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-4 md:p-6 flex flex-col justify-between overflow-hidden perspective-1000 preserve-3d"
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
            boxShadow: isHovered 
              ? "0 30px 60px -15px rgba(192, 243, 21, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
              : "0 20px 40px -20px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
            transition: rotate.x === 0 && rotate.y === 0 ? "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s" : "none"
          }}
          id={`project-3d-mockup-${project.id}`}
        >
          {/* Ambient Glass Reflection Accent */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay transition-transform duration-300"
            style={{ 
              background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)",
              transform: `translate3d(${rotate.y * 1.5}px, ${-rotate.x * 1.5}px, 0)`
            }} 
          />

          {/* Browser Dock Header */}
          <div className="w-full flex items-center justify-between bg-black/10 dark:bg-white/5 border-b border-black/10 dark:border-white/10 px-3 py-2 rounded-xl translate-z-10 preserve-3d mb-4 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
            </div>
            <div className="text-[10px] font-mono tracking-widest text-[#555] dark:text-[#999] bg-white/5 px-4 py-0.5 rounded-md border border-black/5 dark:border-white/5 truncate max-w-[220px]">
              https://anurag-chaudhary.io/project-{project.number}
            </div>
            <div className="flex gap-1">
              <Monitor size={10} className="text-[#666]" />
            </div>
          </div>

          {/* Device Core Inner Application Display (Deep depth translate Z!) */}
          <div
            className="flex-1 w-full bg-[#FBFBFA] dark:bg-[#0E0F12] border border-black/10 dark:border-white/5 rounded-xl overflow-hidden flex flex-col p-4 shadow-inner relative transition-transform duration-300 preserve-3d"
            style={{ 
              transform: isHovered ? "translateZ(35px)" : "translateZ(0px)",
              transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
            }}
          >
            {/* Conditional renders based on project imageType */}
            {project.imageType === "school" && <MockSchoolWebsite />}
            {project.imageType === "business" && <MockBusinessLanding />}
            {project.imageType === "dashboard" && <MockDashboard />}
            {project.imageType === "weather" && <MockWeatherTracker />}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. SUBMOCK DESIGN WORKSPACES */

// A: SCHOOL WEBSITE DESIGN WORKSPACE
function MockSchoolWebsite() {
  return (
    <div className="w-full h-full flex flex-col justify-between text-[#0A0B0D] dark:text-white select-none">
      {/* Banner / Header section */}
      <div className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-2">
        <div className="flex items-center gap-1.5">
          <GraduationCap className="text-brand h-4 w-4" />
          <span className="text-[10px] font-display font-black tracking-wider">APEX ACADEMY</span>
        </div>
        <div className="flex gap-3 text-[8px] font-bold opacity-60">
          <span>Admissions</span>
          <span>Academics</span>
          <span>Gallery</span>
        </div>
      </div>

      {/* Hero display */}
      <div className="flex-1 flex flex-col justify-center items-center text-center my-2 p-3 bg-brand/5 rounded-lg border border-brand/10">
        <h4 className="text-[13px] font-display font-extrabold tracking-tight mb-1">Empowering Futures, Inspiring Minds</h4>
        <p className="text-[8px] opacity-75 max-w-[240px] leading-relaxed">
          Our holistic approach combines advanced research frameworks with tailored academic exploration programs.
        </p>
        <span className="mt-2.5 px-3 py-1 bg-brand text-black text-[7px] font-black uppercase tracking-widest rounded-full shadow-md">
          Explore Admissions
        </span>
      </div>

      {/* Grid segments */}
      <div className="grid grid-cols-3 gap-2">
        <div className="p-2 bg-black/5 dark:bg-white/5 rounded border border-black/5 dark:border-white/5 text-center">
          <span className="block text-[9px] font-black text-brand">100%</span>
          <span className="text-[6px] opacity-65 font-black">Success Rate</span>
        </div>
        <div className="p-2 bg-black/5 dark:bg-white/5 rounded border border-black/5 dark:border-white/5 text-center">
          <span className="block text-[9px] font-black text-brand">50+</span>
          <span className="text-[6px] opacity-65 font-black">Expert Faculty</span>
        </div>
        <div className="p-2 bg-black/5 dark:bg-white/5 rounded border border-black/5 dark:border-white/5 text-center">
          <span className="block text-[9px] font-black text-brand">A++</span>
          <span className="text-[6px] opacity-65 font-black">NAAC Grade</span>
        </div>
      </div>
    </div>
  );
}

// B: ARTISAN CAFÉ LANDING PAGE WORKSPACE (Maison Dorée)
function MockBusinessLanding() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-[#120804] via-[#1c0e08] to-[#0a0402] text-[#F3EFEA] p-3 flex flex-col justify-between select-none overflow-hidden font-sans">
      {/* Editorial Header Row */}
      <div className="flex items-center justify-between border-b border-[#D49E53]/10 pb-2 z-10 shrink-0">
        <div className="flex items-center gap-1">
          <div className="w-5 h-5 rounded-full border border-[#D49E53]/30 flex items-center justify-center text-[10px] text-[#D49E53] font-serif font-black shadow-inner">
            M
          </div>
          <div className="flex flex-col text-left leading-none">
            <span className="text-[7.5px] font-serif font-extrabold tracking-wide text-[#F3EFEA]">Maison Dorée</span>
            <span className="text-[4px] tracking-widest text-[#D49E53] uppercase mt-[1px] font-bold">CAFÉ & PÂTISSERIE</span>
          </div>
        </div>
        
        {/* Navigation links inside device viewport */}
        <div className="hidden xs:flex gap-2 text-[5.5px] font-bold tracking-wider text-[#C4B3A5]">
          <span className="text-white border-b border-[#FF7235] pb-[1px]">HOME</span>
          <span>MENU</span>
          <span>STORY</span>
          <span>ATMOSPHERE</span>
        </div>

        {/* Summer Refresh badge */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 bg-[#25150d] px-1.5 py-0.5 rounded-full border border-[#FF7235]/20 text-[4.5px]">
            <span className="text-[#FF7235] text-[5px]">☀️</span>
            <span className="text-[#C4B3A5] font-semibold">Summer Refresh</span>
            <span className="bg-[#FF7235]/15 text-[#FF7235] px-1 rounded-[2px] font-extrabold">AUTO</span>
          </div>
          <button className="bg-[#FF7235] text-white font-extrabold text-[5.5px] px-2 py-0.5 rounded-full shadow-md shadow-[#FF7235]/10 shrink-0">
            EXPLORE →
          </button>
        </div>
      </div>

      {/* Main Hero Section Grid */}
      <div className="flex-1 grid grid-cols-12 gap-2 items-center my-1 z-10">
        {/* Left column: Editorial Hero details */}
        <div className="col-span-7 flex flex-col gap-1.5 text-left">
          <div className="inline-flex items-center gap-1 bg-[#FF7235]/15 border border-[#FF7235]/30 rounded-full px-1.5 py-0.5 w-fit">
            <span className="text-[#FF7235] text-[5px] animate-pulse">☀️</span>
            <span className="text-[#FF7235] text-[4.5px] font-bold tracking-wider uppercase">SUN-DRENCHED SUMMER</span>
          </div>
          
          <div className="leading-tight">
            <h3 className="text-[12px] xs:text-[14px] sm:text-[15px] font-serif font-black text-white leading-tight">Freshly Baked.</h3>
            <h3 className="text-[12px] xs:text-[14px] sm:text-[15px] font-serif italic text-[#D49E53] leading-none">Sunlit Botanical Chill.</h3>
          </div>
          
          <p className="text-[5.5px] xs:text-[6.5px] text-[#C4B3A5] leading-relaxed max-w-[190px]">
            Crisp cold-drip Kyoto brews, iced elderflower tonics, Alphonso mango saffron entremets, and breezy courtyard refreshments.
          </p>

          {/* Miniature Feature panel */}
          <div className="bg-[#1f110a] border border-[#D49E53]/15 rounded-md p-1.5 flex items-center justify-between gap-2 shadow-inner">
            <div className="flex flex-col text-left leading-tight">
              <span className="text-[3.5px] font-extrabold tracking-wider text-[#FF7235] uppercase">SUMMER SEASONAL FEATURE</span>
              <span className="text-[5.5px] font-serif font-bold text-white truncate max-w-[120px]">Alphonso Mango & Saffron Entremet</span>
            </div>
            <span className="text-[5px] font-mono text-[#D49E53] font-black px-1.5 py-0.5 bg-[#D49E53]/15 rounded border border-[#D49E53]/25 shadow-sm shrink-0">
              ₹460
            </span>
          </div>

          {/* Miniature bottom row CTAs */}
          <div className="flex gap-1.5">
            <span className="bg-[#FF7235] text-white text-[4.5px] font-black px-1.5 py-0.5 rounded-[2px] uppercase tracking-wider shadow-sm">
              Explore Menu
            </span>
            <span className="border border-[#D49E53]/30 text-[#D49E53] text-[4.5px] font-black px-1.5 py-0.5 rounded-[2px] uppercase tracking-wider">
              Visit Our Atelier
            </span>
          </div>
        </div>

        {/* Right column: 3D Ceramic cup, floating coffee beans & rising steam particles */}
        <div className="col-span-5 relative h-full min-h-[105px] flex items-center justify-center">
          {/* Central radial glow of warm lighting */}
          <div className="absolute w-24 h-24 bg-gradient-to-r from-[#FF7235]/15 to-[#D49E53]/15 rounded-full filter blur-xl" />
          
          {/* Floating badge for Summer Sun Bakes */}
          <div className="absolute top-0 left-0 bg-[#1c0d06]/90 border border-[#FF7235]/25 rounded px-1 py-0.5 flex items-center gap-1 z-10 shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7235] flex items-center justify-center text-[4px] text-white">★</span>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[4px] font-black text-[#FF7235] tracking-wide uppercase">SUMMER SUN BAKES</span>
              <span className="text-[3.5px] text-[#C4B3A5] font-semibold">Ratnagiri Mango & Rose</span>
            </div>
          </div>

          {/* Sparkles / Gold dust particles */}
          <div className="absolute top-3 right-6 w-1 h-1 bg-white/40 rotate-45 animate-pulse" />
          <div className="absolute bottom-5 left-1 w-0.5 h-0.5 bg-[#D49E53]/60 rotate-12" />
          <div className="absolute top-10 left-4 w-1 h-1 bg-[#D49E53]/50 rotate-45" />
          <div className="absolute bottom-2 right-4 w-0.5 h-0.5 bg-white/30" />
          
          {/* Orbiting Dark Chocolate Coffee Beans (floating) */}
          <motion.div 
            animate={{ y: [0, -3, 0], rotate: [12, 18, 12] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-2 right-2 w-3 h-5 bg-gradient-to-b from-[#3a1d10] to-[#120501] rounded-full shadow-lg border-r border-t border-[#D49E53]/15 flex items-center justify-center overflow-hidden z-20"
          >
            <div className="w-[0.5px] h-full bg-black/50 rotate-12" />
          </motion.div>

          <motion.div 
            animate={{ y: [0, 4, 0], rotate: [-24, -18, -24] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-5 -left-1 w-2.5 h-4 bg-gradient-to-b from-[#3a1d10] to-[#120501] rounded-full shadow-lg border-r border-t border-[#D49E53]/10 flex items-center justify-center overflow-hidden z-20"
          >
            <div className="w-[0.5px] h-full bg-black/50 -rotate-12" />
          </motion.div>

          <motion.div 
            animate={{ y: [0, -2, 0], rotate: [45, 35, 45] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-12 -right-1 w-2 h-3.5 bg-gradient-to-b from-[#2e1509] to-[#0a0200] rounded-full shadow-lg flex items-center justify-center overflow-hidden z-20"
          >
            <div className="w-[0.5px] h-full bg-black/50 rotate-6" />
          </motion.div>

          {/* Steam Particles rising from the cup */}
          <div className="absolute bottom-10 flex gap-0.5 z-10 justify-center pointer-events-none">
            <motion.div 
              animate={{ y: [0, -28], opacity: [0, 0.7, 0], scale: [0.6, 1.2, 0.8] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
              className="w-2.5 h-2.5 bg-white/20 rounded-full filter blur-[1.5px]"
            />
            <motion.div 
              animate={{ y: [0, -35], opacity: [0, 0.6, 0], scale: [0.5, 1.4, 0.6] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeOut", delay: 1.2 }}
              className="w-2 h-2 bg-white/15 rounded-full filter blur-[2px]"
            />
            <motion.div 
              animate={{ y: [0, -30], opacity: [0, 0.5, 0], scale: [0.7, 1.1, 0.7] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
              className="w-3 h-3 bg-white/10 rounded-full filter blur-[1.5px]"
            />
          </div>

          {/* Elegant Porcelain Coffee Cup and Saucer with Gold Accent */}
          <div className="relative flex flex-col items-center justify-end h-full w-full pb-3 z-10">
            {/* Cup Handle */}
            <div className="absolute bottom-[22px] right-3.5 w-4.5 h-6.5 border-2 border-r-4 rounded-full rotate-12 shadow-sm" style={{ borderColor: '#F5EFE6', borderRightColor: '#D4AF37' }} />
            
            {/* Cup Body */}
            <div className="w-[72px] h-[48px] bg-gradient-to-b from-[#F9F7F2] to-[#E5DFCE] rounded-b-2xl shadow-xl border-t-2 border-[#D4AF37] relative flex flex-col justify-between overflow-hidden">
              {/* Cup inner depth shadow representing dark coffee */}
              <div className="w-full h-1 bg-[#1c0c04]/70" />
              {/* Gold leaf custom emblem */}
              <div className="self-center mb-1 w-2 h-2 rounded-full border border-[#D49E53]/40 flex items-center justify-center text-[3.5px] text-[#D49E53] font-serif font-black scale-[0.7]">
                M
              </div>
            </div>

            {/* Saucer plate */}
            <div className="w-[104px] h-[10px] bg-gradient-to-b from-[#F5EFE6] to-[#CCC6B3] rounded-full shadow-lg border-b border-[#B8B19E] -mt-1 relative flex items-center justify-center">
              {/* Saucer inner gold trim line */}
              <div className="w-[84px] h-[5px] border border-[#D4AF37]/35 rounded-full" />
            </div>
          </div>

          {/* Floating badge for Kyoto Cold Drip */}
          <div className="absolute bottom-1 right-0 bg-[#1c0d06]/90 border border-[#D49E53]/25 rounded px-1.5 py-0.5 flex items-center gap-1 z-20 shadow-lg">
            <span className="text-[#D49E53] text-[5.5px]">☕</span>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[4px] font-black text-white uppercase tracking-wide">KYOTO 12H COLD DRIP</span>
              <span className="text-[3.5px] text-[#C4B3A5] font-semibold">Chilled Kaapi Tonic</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sensory atmosphere specs */}
      <div className="flex items-center justify-between bg-[#25150d]/80 px-2.5 py-1.5 rounded-md border border-[#FF7235]/15 z-10 shrink-0">
        <span className="text-[5.5px] font-black text-[#FF7235] tracking-wider uppercase">SENSORY ATELIER ACTIVE</span>
        <div className="flex gap-2 text-[5px] font-mono font-bold text-[#C4B3A5]">
          <span>[93°C BREW TEMPERATURE]</span>
          <span>[27-LAYER LAMINATION]</span>
          <span>[ACOUSTIC JAZZ VINYL]</span>
        </div>
      </div>
    </div>
  );
}

// C: MODERN DASHBOARD INTERFACE WORKSPACE
function MockDashboard() {
  return (
    <div className="w-full h-full flex gap-3 text-[#0A0B0D] dark:text-white select-none">
      {/* Mini Sidebar dock */}
      <div className="w-12 border-r border-black/10 dark:border-white/5 pr-2 flex flex-col gap-2.5 py-1">
        <div className="w-5 h-5 rounded-md bg-brand/10 flex items-center justify-center shrink-0">
          <LayoutGrid className="text-brand h-3 w-3" />
        </div>
        <div className="flex-1 flex flex-col gap-1.5">
          <div className="h-2 w-full bg-brand/20 rounded" />
          <div className="h-2 w-3/4 bg-black/10 dark:bg-white/5 rounded" />
          <div className="h-2 w-full bg-black/10 dark:bg-white/5 rounded" />
          <div className="h-2 w-1/2 bg-black/10 dark:bg-white/5 rounded" />
        </div>
        <div className="h-3 w-3 rounded-full bg-black/15 dark:bg-white/10" />
      </div>

      {/* Dashboard main workspace */}
      <div className="flex-1 flex flex-col justify-between py-1">
        {/* Metric header */}
        <div className="flex justify-between items-center pb-1.5 border-b border-black/5 dark:border-white/5">
          <span className="text-[9px] font-display font-black tracking-tight">ANALYTICS COMMAND</span>
          <span className="text-[8px] font-mono font-bold bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded">Active</span>
        </div>

        {/* 3 Stats Grid */}
        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 p-1.5 rounded">
            <span className="block text-[6px] opacity-60">Session Views</span>
            <span className="text-[9px] font-mono font-black">24.5K</span>
          </div>
          <div className="bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 p-1.5 rounded">
            <span className="block text-[6px] opacity-60">Conversion</span>
            <span className="text-[9px] font-mono font-black text-brand">3.4%</span>
          </div>
          <div className="bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 p-1.5 rounded">
            <span className="block text-[6px] opacity-60">Latency</span>
            <span className="text-[9px] font-mono font-black text-emerald-500">14ms</span>
          </div>
        </div>

        {/* Analytical bar chart visualizer */}
        <div className="flex-1 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded p-2 flex flex-col justify-between">
          <span className="text-[6px] font-bold opacity-50">MONTHLY TRAFFIC VELOCITY DISTRIBUTION</span>
          <div className="flex items-end gap-1.5 h-8 pt-2">
            <div className="flex-1 bg-brand/30 h-1/2 rounded-t" />
            <div className="flex-1 bg-brand/30 h-2/3 rounded-t" />
            <div className="flex-1 bg-brand/40 h-3/4 rounded-t" />
            <div className="flex-1 bg-brand h-full rounded-t" />
            <div className="flex-1 bg-brand/50 h-5/6 rounded-t" />
            <div className="flex-1 bg-brand/20 h-1/3 rounded-t" />
          </div>
        </div>
      </div>
    </div>
  );
}

// D: INTERACTIVE WEATHER TRACKER WORKSPACE
function MockWeatherTracker() {
  return (
    <div className="w-full h-full flex flex-col justify-between text-[#0A0B0D] dark:text-white select-none">
      {/* Search mock bar */}
      <div className="flex items-center gap-2 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-2 py-1 rounded-lg">
        <span className="text-[8px] font-black text-[#555]">CITY:</span>
        <div className="flex-1 text-[8px] font-bold tracking-wide">Gurugram, India</div>
        <Sun className="h-3 w-3 text-brand animate-spin" style={{ animationDuration: '8s' }} />
      </div>

      {/* Weather active block */}
      <div className="flex-1 flex items-center justify-between my-2 bg-brand/5 p-3 rounded-xl border border-brand/10">
        <div className="text-left">
          <span className="text-[8px] font-black uppercase opacity-60">Current Atmosphere</span>
          <h4 className="text-[20px] font-display font-black leading-none my-0.5">32°C</h4>
          <span className="text-[7px] font-bold tracking-wider opacity-95 text-brand-dark dark:text-brand">Sunny with light winds</span>
        </div>
        <div className="flex flex-col items-center">
          <Sun className="h-8 w-8 text-brand animate-pulse" />
          <span className="text-[6px] font-mono opacity-50 mt-1">UV Index: Extreme</span>
        </div>
      </div>

      {/* Weather details row */}
      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center justify-between bg-black/5 dark:bg-white/5 p-1.5 rounded border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-1">
            <CloudRain size={8} className="text-blue-400" />
            <span className="text-[6px] opacity-60">Precipitation</span>
          </div>
          <span className="text-[8px] font-mono font-black">12%</span>
        </div>
        <div className="flex items-center justify-between bg-black/5 dark:bg-white/5 p-1.5 rounded border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-1">
            <Sun size={8} className="text-yellow-400" />
            <span className="text-[6px] opacity-60">Humidity</span>
          </div>
          <span className="text-[8px] font-mono font-black">45%</span>
        </div>
      </div>
    </div>
  );
}
