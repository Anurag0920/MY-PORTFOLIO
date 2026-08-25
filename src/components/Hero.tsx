/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Layers, Terminal, Sparkles } from "lucide-react";
import InteractiveCanvas3D from "./InteractiveCanvas3D";
import { PROFILE_DATA } from "../types";

interface HeroProps {
  isDark: boolean;
}

export default function Hero({ isDark }: HeroProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const firstName = "ANURAG";
  const lastName = "CHAUDHARY";

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-28 pb-12 px-6 md:px-12 lg:px-24"
    >
      {/* 1. Interactive 3D Canvas & Warm Editorial Glow Backdrop */}
      <div className="absolute inset-0 -z-10 bg-[#0A0A0A] dark:bg-[#0A0A0A] transition-colors duration-500">
        <InteractiveCanvas3D isDark={isDark} />
        
        {/* Warm Orange-Red Glow Backdrop from Editorial theme */}
        <div className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
          isDark ? "gradient-glow opacity-100" : "gradient-glow-light opacity-80"
        }`} />
        
        {/* Subtle grid lines background overlay for a technical/studio look */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,10,10,0.92))] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 dark:opacity-15 pointer-events-none animate-grid-pulse"
             style={{
               backgroundImage: `linear-gradient(${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} 1px, transparent 1px), 
                                 linear-gradient(90deg, ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} 1px, transparent 1px)`,
               backgroundSize: '40px 40px'
             }} 
         />
      </div>

      {/* 2. Main Hero Content Layout - Magazine Grid style */}
      <div className="flex-grow flex flex-col lg:flex-row justify-between items-center w-full max-w-7xl mx-auto z-10 gap-12 mt-4 lg:mt-0 select-none">
        
        {/* LEFT COLUMN: Vertical Editorial Text Sidebar */}
        <div className="hidden lg:flex flex-col justify-between h-72 border-l border-black/15 dark:border-white/10 pl-6 py-4 shrink-0">
          <span className="vertical-text text-[9px] uppercase font-bold tracking-[0.2em] text-[#666] dark:text-[#888] select-none rotate-180 opacity-60">
            CREATIVE DEVELOPMENT
          </span>
          <span className="vertical-text text-[9px] uppercase font-bold tracking-[0.2em] text-[#666] dark:text-[#888] select-none rotate-180 opacity-60">
            UI/UX DESIGN
          </span>
          <span className="vertical-text text-[9px] uppercase font-bold tracking-[0.2em] text-[#666] dark:text-[#888] select-none rotate-180 opacity-60">
            2022 — 2026
          </span>
        </div>

        {/* CENTER/LEFT COLUMN: Hero Typography Header & Action Panel */}
        <div className="flex-1 flex flex-col items-start text-left pl-0 lg:pl-12 relative z-10">
          
          {/* Interactive Name Wrapper */}
          <div className="relative w-full">
            {/* SKEWED DISPLAY TITLE (FIRST NAME) */}
            <div className="overflow-hidden mb-[-0.6rem] sm:mb-[-1.8rem] w-full">
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] xl:text-[95px] 2xl:text-[115px] font-display font-black tracking-tighter leading-[0.85] select-none transform -skew-x-12 opacity-15 dark:opacity-20 text-[#0A0A0A] dark:text-[#F5F5F4] uppercase whitespace-nowrap">
                {firstName.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    className="inline-block origin-bottom"
                    initial={{ y: "100%", rotate: 2 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{
                      duration: 1.1,
                      ease: [0.16, 1, 0.3, 1],
                      delay: 0.3 + index * 0.04
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
            </div>

            {/* HIGH-CONTRAST DISPLAY TITLE (LAST NAME) */}
            <div className="overflow-hidden mb-8 w-full">
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] xl:text-[95px] 2xl:text-[115px] font-display font-black tracking-tighter leading-[0.85] select-none text-[#0A0A0A] dark:text-[#F5F5F4] uppercase whitespace-nowrap">
                {lastName.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    className="inline-block origin-bottom"
                    initial={{ y: "100%", rotate: 2 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{
                      duration: 1.1,
                      ease: [0.16, 1, 0.3, 1],
                      delay: 0.5 + index * 0.04
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
            </div>
          </div>

          {/* Bio supporting description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
            className="text-sm sm:text-base md:text-lg max-w-lg text-[#555] dark:text-[#A8A8A8] leading-relaxed mb-10 font-medium"
          >
            {PROFILE_DATA.supportingStatement}
          </motion.p>

          {/* Editorial flat rectangular actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 1.3 }}
            className="flex flex-wrap gap-4"
          >
            {/* Primary Action Button */}
            <button
              onClick={() => handleScrollTo("#projects")}
              className="group relative px-8 py-4 bg-[#0A0A0A] dark:bg-[#F5F5F4] text-[#F5F5F4] dark:text-[#0A0A0A] font-black text-[10px] uppercase tracking-widest rounded-none border border-[#0A0A0A] dark:border-[#F5F5F4] overflow-hidden transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-xl shadow-brand/5 cursor-pointer"
              id="hero-cta-work"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Layers size={13} className="transition-transform group-hover:rotate-6 text-brand" />
                View My Work
              </span>
              <span className="absolute inset-0 bg-brand transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </button>

            {/* Secondary Action Button */}
            <button
              onClick={() => handleScrollTo("#contact")}
              className="group relative px-8 py-4 bg-transparent border border-black/20 dark:border-white/20 hover:border-brand/40 text-[#0A0A0A] dark:text-[#F5F5F4] font-black text-[10px] uppercase tracking-widest rounded-none overflow-hidden transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              id="hero-cta-contact"
            >
              <span className="relative z-10 flex items-center gap-2 group-hover:text-brand transition-colors">
                <Terminal size={13} />
                Let's Connect
              </span>
              <span className="absolute inset-0 bg-brand/5 dark:bg-brand/10 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Stack of Tilted Magazine Glass Cards */}
        <div className="relative w-full lg:w-[480px] h-[360px] sm:h-[460px] flex items-center justify-center shrink-0 mt-8 lg:mt-0 pb-12 lg:pb-0">
          <div className="absolute w-[360px] sm:w-[450px] h-[360px] sm:h-[450px] pointer-events-none">
            
            {/* Card 1 (Top Layer) */}
            <motion.div
              initial={{ opacity: 0, rotate: 0, y: 30 }}
              animate={{ 
                opacity: hoveredCard === null ? 1 : hoveredCard === 0 ? 1 : 0.25,
                rotate: hoveredCard === null ? -12 : hoveredCard === 0 ? -2 : hoveredCard === 1 ? -25 : -18,
                scale: hoveredCard === 0 ? 1.08 : hoveredCard === null ? 1 : 0.95,
                x: hoveredCard === 0 ? -10 : hoveredCard === 1 ? -20 : hoveredCard === 2 ? -10 : 0,
                y: hoveredCard === 0 ? -10 : hoveredCard === 1 ? -10 : hoveredCard === 2 ? -20 : 0,
                z: 0
              }}
              style={{ zIndex: hoveredCard === 0 ? 30 : 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(0)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`absolute top-0 left-4 sm:left-10 w-56 sm:w-64 h-72 sm:h-80 rounded-xl p-5 flex flex-col justify-between shadow-2xl border cursor-grab active:cursor-grabbing pointer-events-auto transition-colors duration-300 ${
                isDark 
                  ? "glass-card-editorial text-white border-white/10" 
                  : "glass-card-editorial-light text-[#0A0A0A] border-black/10"
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold tracking-[0.15em] opacity-65 uppercase">01</span>
                <span className="text-[10px] font-bold tracking-[0.15em] opacity-65 uppercase">PORTFOLIO</span>
              </div>
              
              {/* Central Abstract Graphics: Visual replica of your portfolio site */}
              <div className="h-32 sm:h-36 bg-[#070707] rounded-lg border border-white/10 overflow-hidden relative p-1.5 flex flex-col justify-between select-none">
                {/* Micro Header */}
                <div className="flex justify-between items-center opacity-70 scale-90 origin-top-left">
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                    <span className="text-[5px] font-black tracking-tight text-white/90 uppercase">ANURAG</span>
                  </div>
                  <div className="flex gap-1 text-[4px] font-bold text-white/40">
                    <span>HOME</span>
                    <span>ABOUT</span>
                    <span>WORK</span>
                  </div>
                </div>

                {/* Micro Body Grid */}
                <div className="flex-1 flex items-center justify-between mt-1 gap-1">
                  {/* Left Column: Vertical details */}
                  <div className="flex flex-col gap-[1px] opacity-40 border-l border-white/20 pl-0.5 self-center">
                    <span className="text-[3px] leading-none text-white font-mono">UI/UX</span>
                    <span className="text-[3px] leading-none text-white font-mono">DESIGN</span>
                    <span className="text-[3px] leading-none text-white font-mono">DEV</span>
                  </div>

                  {/* Middle Column: Large Headings & CTAs */}
                  <div className="flex-1 flex flex-col justify-center pl-1">
                    <span className="text-[8px] sm:text-[9px] font-display font-black leading-none tracking-tighter text-white/20 uppercase transform -skew-x-12">ANURAG</span>
                    <span className="text-[8px] sm:text-[9px] font-display font-black leading-none tracking-tighter text-white uppercase -mt-0.5">CHAUDHARY</span>
                    
                    {/* Micro buttons */}
                    <div className="flex gap-1 mt-1.5 scale-90 origin-left">
                      <div className="px-1.5 py-0.5 bg-white text-[3px] font-black text-black">WORK</div>
                      <div className="px-1.5 py-0.5 border border-white/20 text-[3px] font-black text-white">HIRE</div>
                    </div>
                  </div>

                  {/* Right Column: Miniature deck of cards */}
                  <div className="relative w-8 h-10 flex items-center justify-center mr-1">
                    {/* Tiny card 1 */}
                    <div className="absolute w-5 h-6 rounded bg-white/15 border border-white/20 -rotate-12 translate-x-[-1px]" />
                    {/* Tiny card 2 */}
                    <div className="absolute w-4 h-5 rounded bg-white/10 border border-white/10 rotate-6 translate-x-[2px] translate-y-[2px]" />
                  </div>
                </div>

                {/* Micro Footer Footer bar */}
                <div className="flex justify-between items-center opacity-40 scale-75 origin-bottom-left">
                  <span className="text-[3px] font-bold text-white">LUCKNOW, IN</span>
                  <span className="text-[3px] font-bold text-white">DESIGN → DEPLOY</span>
                </div>
              </div>
              
              <div className="space-y-1.5">
                <div className="h-1.5 bg-black/15 dark:bg-white/25 w-3/4 rounded-full" />
                <div className="h-1.5 bg-black/10 dark:bg-white/15 w-1/2 rounded-full" />
              </div>
            </motion.div>

            {/* Card 2 (Middle Layer) */}
            <motion.div
              initial={{ opacity: 0, rotate: 0, y: 40 }}
              animate={{ 
                opacity: hoveredCard === null ? 0.65 : hoveredCard === 1 ? 1 : 0.35,
                rotate: hoveredCard === null ? 8 : hoveredCard === 1 ? 2 : hoveredCard === 0 ? 18 : 22,
                scale: hoveredCard === 1 ? 1.08 : hoveredCard === null ? 1 : 0.95,
                x: hoveredCard === 1 ? 10 : hoveredCard === 0 ? 25 : hoveredCard === 2 ? 15 : 0,
                y: hoveredCard === 1 ? -15 : hoveredCard === 0 ? 15 : hoveredCard === 2 ? -10 : 0,
                z: 0
              }}
              style={{ zIndex: hoveredCard === 1 ? 30 : 10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`absolute top-16 right-4 sm:right-8 w-52 sm:w-56 h-64 sm:h-72 rounded-xl p-4 flex flex-col justify-between shadow-xl border cursor-grab active:cursor-grabbing pointer-events-auto transition-colors duration-300 ${
                isDark 
                  ? "glass-card-editorial text-white border-white/10" 
                  : "glass-card-editorial-light text-[#0A0A0A] border-black/10"
              }`}
            >
              <div className="flex justify-between items-start opacity-60">
                <span className="text-[9px] font-mono">02</span>
                <span className="text-[9px] font-mono">DEV CONSOLE</span>
              </div>
              
              {/* Dev Console Mockup Terminal */}
              <div className="h-28 bg-[#070707] rounded-lg border border-white/10 overflow-hidden relative p-2.5 flex flex-col justify-between font-mono select-none">
                {/* Window Controls */}
                <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                  <div className="flex gap-1">
                    <span className="w-1 h-1 rounded-full bg-[#FF5F56]" />
                    <span className="w-1 h-1 rounded-full bg-[#FFBD2E]" />
                    <span className="w-1 h-1 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="text-[4px] text-white/45 tracking-widest font-black uppercase">SYSTEM.LOG</span>
                </div>

                {/* Console Output Code lines */}
                <div className="flex-1 flex flex-col justify-center text-[5px] sm:text-[6px] gap-1 py-1.5 text-left">
                  <div className="flex items-center gap-1">
                    <span className="text-[#38BDF8]">&gt;</span>
                    <span className="text-white/80">system_init --prod</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#4ADE80]">
                    <span className="w-1 h-1 rounded-full bg-[#4ADE80] animate-pulse" />
                    <span>DATABASE: CONNECTED</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/55">
                    <span>[OK] VITE SERVING PORT 3000</span>
                  </div>
                  <div className="flex items-center gap-1 text-brand">
                    <span>COMPILE: SUCCESSFUL</span>
                  </div>
                </div>

                {/* Mini Metric footer */}
                <div className="flex justify-between items-center text-[4px] sm:text-[5px] text-white/40 pt-1.5 border-t border-white/5">
                  <span>CPU: 1.2%</span>
                  <span>PING: 14MS</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="h-1.5 bg-black/15 dark:bg-white/25 w-2/3 rounded-full" />
                <div className="h-1 bg-black/10 dark:bg-white/15 w-1/3 rounded-full" />
              </div>
            </motion.div>

            {/* Card 3 (Bottom Layer) */}
            <motion.div
              initial={{ opacity: 0, rotate: 0, y: 50 }}
              animate={{ 
                opacity: hoveredCard === null ? 0.35 : hoveredCard === 2 ? 1 : 0.2,
                rotate: hoveredCard === null ? -4 : hoveredCard === 2 ? -2 : hoveredCard === 0 ? -15 : -10,
                scale: hoveredCard === 2 ? 1.08 : hoveredCard === null ? 1 : 0.95,
                x: hoveredCard === 2 ? -10 : hoveredCard === 0 ? -15 : hoveredCard === 1 ? -10 : 0,
                y: hoveredCard === 2 ? -15 : hoveredCard === 0 ? 25 : hoveredCard === 1 ? 20 : 0,
                z: 0
              }}
              style={{ zIndex: hoveredCard === 2 ? 30 : 5 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`absolute -bottom-8 left-10 sm:left-14 w-44 sm:w-48 h-56 sm:h-60 rounded-xl p-4 flex flex-col justify-between shadow-lg border cursor-grab active:cursor-grabbing pointer-events-auto transition-colors duration-300 ${
                isDark 
                  ? "glass-card-editorial text-white border-white/10" 
                  : "glass-card-editorial-light text-[#0A0A0A] border-black/10"
              }`}
            >
              <div className="h-16 bg-black/5 dark:bg-white/5 rounded-lg border border-black/10 dark:border-white/10" />
              <div className="h-1.5 bg-black/15 dark:bg-white/15 w-full rounded-full" />
              <div className="h-1.5 bg-black/10 dark:bg-white/15 w-2/3 rounded-full" />
            </motion.div>

          </div>
        </div>

      </div>

      {/* 3. Bottom Row: Info & Scroll Indicator */}
      <div className="w-full max-w-7xl mx-auto z-10 select-none px-0 lg:pl-[74px]">
        <div className="flex justify-between items-end w-full">
          {/* Subtle detail panel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 1.6, duration: 1.0 }}
            className="hidden md:flex gap-8 text-[9px] tracking-[0.18em] uppercase font-bold text-[#555] dark:text-[#888]"
          >
            <div className="flex flex-col gap-0.5">
              <span>BASED IN:</span>
              <span className="text-[#0A0A0A] dark:text-[#BBB]">LUCKNOW, UP, IN</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span>B.TECH (CSE):</span>
              <span className="text-[#0A0A0A] dark:text-[#BBB]">GALGOTIAS UNIVERSITY</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span>STAGES:</span>
              <span className="text-[#0A0A0A] dark:text-[#BBB]">DESIGN → BUILD → DEPLOY</span>
            </div>
          </motion.div>

          {/* Interactive Scroll Indicator */}
          <motion.button
            onClick={() => handleScrollTo("#about")}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.7,
              duration: 0.8,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 0.5
            }}
            className="flex flex-col items-center gap-2 self-center md:self-end text-[#555] dark:text-[#999] hover:text-brand dark:hover:text-brand transition-colors text-xs font-bold uppercase tracking-widest cursor-pointer"
            aria-label="Scroll down to About section"
            id="scroll-indicator-button"
          >
            <span className="text-[9px] text-[#555] dark:text-[#777] font-black">SCROLL</span>
            <div className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center bg-black/5 dark:bg-white/5 hover:border-brand/40 transition-colors">
              <ArrowDown size={13} className="text-[#555] dark:text-white" />
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
