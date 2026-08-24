/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Layout, Hammer, Sparkles, Server, Globe } from "lucide-react";
import { PROFILE_DATA } from "../types";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    { name: "All", icon: Cpu },
    { name: "Frontend Development", icon: Layout },
    { name: "Web Development", icon: Cpu },
    { name: "Design", icon: Sparkles },
    { name: "Developer Tools", icon: Hammer },
    { name: "AI Tools", icon: Sparkles },
    { name: "Deployment", icon: Globe },
  ];

  // Get active skills based on selected filter
  const getSkillsToDisplay = () => {
    if (selectedCategory === "All") {
      // Flatten all skills with categories
      return PROFILE_DATA.skills.flatMap(cat => 
        cat.skills.map(skill => ({ skill, category: cat.title }))
      );
    }
    const found = PROFILE_DATA.skills.find(cat => cat.title === selectedCategory);
    return found ? found.skills.map(skill => ({ skill, category: found.title })) : [];
  };

  const skillsToDisplay = getSkillsToDisplay();

  // Mapping categories to clean aesthetic indicators
  const getCategoryTheme = (category: string) => {
    switch(category) {
      case "Frontend Development": return "border-blue-500/20 text-blue-400 bg-blue-500/5";
      case "Web Development": return "border-emerald-500/20 text-emerald-400 bg-emerald-500/5";
      case "Design": return "border-purple-500/20 text-purple-400 bg-purple-500/5";
      case "Developer Tools": return "border-orange-500/20 text-orange-400 bg-orange-500/5";
      case "AI Tools": return "border-yellow-500/20 text-yellow-400 bg-yellow-500/5";
      case "Deployment": return "border-teal-500/20 text-teal-400 bg-teal-500/5";
      default: return "border-brand/20 text-brand bg-brand/5";
    }
  };

  return (
    <section
      id="skills"
      className="relative w-full py-24 px-6 md:px-12 lg:px-24 border-b border-black/5 dark:border-white/5 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* 1. SECTION HEADER */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            02 / TECH STACK & METHODOLOGY
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-[#0A0B0D] dark:text-white max-w-2xl">
            A toolset calibrated for <span className="text-brand dark:text-brand-light">precision design</span> and clean execution.
          </h2>
        </div>

        {/* 2. SKILLS DOCK INTERACTIVE INTERFACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* A: Left Categories Selector Menu (Col span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-2.5 bg-black/5 dark:bg-white/5 p-4 rounded-2xl border border-black/10 dark:border-white/10" id="skills-category-selector">
            <div className="text-[10px] font-black uppercase tracking-widest text-[#555] dark:text-[#777] mb-2 px-2">
              Filter Skill Verticals
            </div>
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`group w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 text-left border cursor-pointer ${
                    isSelected
                      ? "bg-brand text-black border-transparent shadow-lg shadow-brand/10"
                      : "bg-transparent text-[#666] dark:text-[#999] border-transparent hover:border-black/15 dark:hover:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                  id={`skill-filter-btn-${cat.name.toLowerCase().replace(" ", "-")}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={14} className={isSelected ? "text-black" : "text-[#777] dark:text-[#888] group-hover:text-brand"} />
                    <span>{cat.name}</span>
                  </div>
                  {/* Subtle numerical count overlay */}
                  <span className={`text-[10px] font-mono font-bold ${isSelected ? "text-black/60" : "text-[#888]"}`}>
                    {cat.name === "All" 
                      ? PROFILE_DATA.skills.reduce((acc, c) => acc + c.skills.length, 0)
                      : PROFILE_DATA.skills.find(c => c.title === cat.name)?.skills.length || 0
                    }
                  </span>
                </button>
              );
            })}
          </div>

          {/* B: Right Dynamic Chip Showcase Card (Col span 8) */}
          <div className="lg:col-span-8 flex flex-col gap-8 min-h-[380px] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-6 md:p-10 relative overflow-hidden" id="skills-constellation-container">
            {/* Structural Blueprint Grid Accents */}
            <div className="absolute top-0 right-0 w-24 h-24 border-r border-t border-[#0A0B0D]/5 dark:border-white/5 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-l border-b border-[#0A0B0D]/5 dark:border-white/5 pointer-events-none" />
            
            <div className="flex flex-col gap-1.5 z-10">
              <span className="text-[10px] font-black uppercase tracking-widest text-brand">
                {selectedCategory === "All" ? "Full Stack Constellation" : selectedCategory}
              </span>
              <h3 className="font-display font-black text-xl text-[#0A0B0D] dark:text-white uppercase tracking-tight">
                {selectedCategory === "All" 
                  ? "Displaying complete architecture suite" 
                  : `Active Category: ${selectedCategory}`}
              </h3>
            </div>

            {/* Chips Flow Grid */}
            <div className="flex flex-wrap gap-3 z-10 flex-1 content-start">
              <AnimatePresence mode="popLayout">
                {skillsToDisplay.map(({ skill, category }, index) => {
                  const themeClasses = getCategoryTheme(category);
                  return (
                    <motion.div
                      key={`${skill}-${category}`}
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: -10 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 450,
                        damping: 35,
                        delay: Math.min(0.2, index * 0.02)
                      }}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold select-none group transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/5 ${themeClasses}`}
                    >
                      {/* Interactive floating indicator */}
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60 inline-block group-hover:scale-125 transition-transform" />
                      <span className="font-sans tracking-wide text-[#333] dark:text-[#E5E7EB] group-hover:text-brand font-bold transition-colors">{skill}</span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Decorative CSS Geometric Diagram (Technical Blueprint feel) */}
            <div className="hidden sm:block absolute right-6 bottom-6 w-32 h-32 opacity-30 pointer-events-none select-none">
              {/* Rotating Concentric SVG Constellation */}
              <svg viewBox="0 0 100 100" className="w-full h-full text-brand fill-none stroke-current stroke-[0.5]">
                {/* Outer Orbit */}
                <circle cx="50" cy="50" r="45" strokeDasharray="3,3" className="origin-center animate-spin" style={{ animationDuration: '40s' }} />
                {/* Middle Orbit */}
                <circle cx="50" cy="50" r="30" className="origin-center animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
                {/* Inner Orbit */}
                <circle cx="50" cy="50" r="15" strokeDasharray="1,2" />
                {/* Orbit Nodes */}
                <circle cx="50" cy="5" r="2" fill="currentColor" className="origin-center animate-spin" style={{ animationDuration: '10s' }} />
                <circle cx="20" cy="50" r="1.5" fill="currentColor" />
                <circle cx="80" cy="50" r="1.5" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
