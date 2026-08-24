/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, MouseEvent } from "react";
import { motion } from "motion/react";
import { Sparkles, Terminal, ShieldCheck, Cpu, Code2, Layers } from "lucide-react";
import { PROFILE_DATA } from "../types";

export default function About() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = containerRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Convert mouse coordinates to degree rotations (restricted to ±15deg)
    const rotateX = -(mouseY / (height / 2)) * 12;
    const rotateY = (mouseX / (width / 2)) * 12;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section
      id="about"
      className="relative w-full min-h-screen py-24 px-6 md:px-12 lg:px-24 flex flex-col justify-center border-b border-black/5 dark:border-white/5 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT COLUMN: Editorial Profile & Bio */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Eyebrow marker */}
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            01 / CREATIVE FOUNDATION
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-[#0A0B0D] dark:text-white mb-6">
            Bridging the gap between <span className="text-brand dark:text-brand-light">design aesthetics</span> and structured engineering.
          </h2>

          {/* Secondary Role Badge */}
          <div className="text-xs font-black text-[#555] dark:text-[#999] tracking-widest uppercase mb-6 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full">{PROFILE_DATA.bioHeading}</span>
            <span className="px-3 py-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full">Responsive Design</span>
            <span className="px-3 py-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full">Motion Design</span>
          </div>

          {/* Biography Narrative */}
          <p className="text-sm sm:text-base text-[#555] dark:text-[#999] leading-relaxed mb-8 max-w-xl font-medium">
            {PROFILE_DATA.bioBody}
          </p>

          {/* Core Focus Area Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand/10 dark:bg-brand/15 text-brand-dark dark:text-brand flex items-center justify-center shrink-0">
                <Code2 size={15} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-[#0A0B0D] dark:text-white mb-1">UI Development</h4>
                <p className="text-xs text-[#777] dark:text-[#999] leading-relaxed font-semibold">
                  Writing clean, semantic, structured HTML5, CSS3 and JavaScript modules for responsive scaling.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand/10 dark:bg-brand/15 text-brand-dark dark:text-brand flex items-center justify-center shrink-0">
                <Cpu size={15} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-[#0A0B0D] dark:text-white mb-1">Performance Tuning</h4>
                <p className="text-xs text-[#777] dark:text-[#999] leading-relaxed font-semibold">
                  Minimizing network workloads, optimizing critical rendering paths, and asset payloads.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand/10 dark:bg-brand/15 text-brand-dark dark:text-brand flex items-center justify-center shrink-0">
                <Layers size={15} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-[#0A0B0D] dark:text-white mb-1">Interactive Motion</h4>
                <p className="text-xs text-[#777] dark:text-[#999] leading-relaxed font-semibold">
                  Adding micro-interactions and smooth scroll triggers to structure cohesive digital narratives.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand/10 dark:bg-brand/15 text-brand-dark dark:text-brand flex items-center justify-center shrink-0">
                <ShieldCheck size={15} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-[#0A0B0D] dark:text-white mb-1">SEO & Compatibility</h4>
                <p className="text-xs text-[#777] dark:text-[#999] leading-relaxed font-semibold">
                  Rigorous testing across browsers and device sizes to guarantee semantic, fully accessible indexation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive 3D Perspective Floating UI Composition */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full max-w-[420px] aspect-[4/5] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-4 flex flex-col justify-between overflow-hidden perspective-1000 preserve-3d cursor-default select-none"
            style={{
              transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
              transition: rotate.x === 0 && rotate.y === 0 ? "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" : "none"
            }}
            id="interactive-3d-about-card"
          >
            {/* Ambient Background Grid Pattern Inside Card */}
            <div className="absolute inset-0 opacity-5 pointer-events-none"
                 style={{
                   backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                   backgroundSize: "20px 20px"
                 }} />

            {/* A: Mock Browser Bar */}
            <div className="w-full flex items-center justify-between bg-black/10 dark:bg-white/5 border-b border-black/10 dark:border-white/10 px-3 py-2 rounded-lg translate-z-10 preserve-3d">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
              </div>
              <div className="text-[10px] font-mono tracking-widest text-[#666] dark:text-[#999] bg-white/5 px-4 py-0.5 rounded-md border border-black/5 dark:border-white/5 truncate max-w-[180px]">
                anurag-chaudhary.io
              </div>
              <div className="w-4" />
            </div>

            {/* B: Floating Code Element (Translate Z for depth effect!) */}
            <div
              className="my-4 bg-[#0A0B0D]/90 dark:bg-black/90 p-4 rounded-xl border border-white/5 shadow-2xl text-xs font-mono flex flex-col gap-1.5 transition-transform duration-300 preserve-3d"
              style={{ transform: "translateZ(30px)" }}
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-1">
                <span className="text-[9px] font-sans font-black tracking-widest text-[#666] uppercase">Active Session</span>
                <Terminal size={12} className="text-brand" />
              </div>
              <div className="text-white/40"><span className="text-brand">const</span> developer = &#123;</div>
              <div className="pl-4 text-white/80"><span className="text-emerald-400">name</span>: <span className="text-brand-light">"Anurag Chaudhary"</span>,</div>
              <div className="pl-4 text-white/80"><span className="text-emerald-400">role</span>: <span className="text-brand-light">"Frontend & Designer"</span>,</div>
              <div className="pl-4 text-white/80"><span className="text-emerald-400">focus</span>: [<span className="text-yellow-300">"UI"</span>, <span className="text-yellow-300">"Motion"</span>, <span className="text-yellow-300">"SEO"</span>],</div>
              <div className="pl-4 text-white/40"><span className="text-teal-400">evaluate</span>: () =&gt; <span className="text-purple-400">"Design + Code"</span></div>
              <div className="text-white/40">&#125;;</div>
            </div>

            {/* C: Floating Visual Card: Figma Vector Mockup (Translate Z deeper!) */}
            <div
              className="bg-brand text-black p-4 rounded-xl shadow-2xl flex flex-col justify-between gap-4 transition-transform duration-300 preserve-3d"
              style={{ transform: "translateZ(55px) translateY(-10px) rotate(2deg)" }}
            >
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-display font-black tracking-widest uppercase opacity-60">Visual Blueprint</span>
                <Sparkles size={13} className="animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div>
                <div className="font-display font-black text-lg tracking-tight leading-none mb-1">Responsive Workspace</div>
                <div className="text-[10px] font-bold opacity-75">Layout, Spacing, and Typographic Grid Scales</div>
              </div>
              <div className="flex gap-1.5 border-t border-black/10 pt-2.5">
                <span className="text-[9px] font-mono font-black bg-black/10 px-2 py-0.5 rounded">Figma</span>
                <span className="text-[9px] font-mono font-black bg-black/10 px-2 py-0.5 rounded">Sora Display</span>
                <span className="text-[9px] font-mono font-black bg-black/10 px-2 py-0.5 rounded">12-Col Grid</span>
              </div>
            </div>

            {/* D: Floating Metric Badge (Translate Z shallow but separate!) */}
            <div
              className="absolute bottom-4 right-4 bg-white dark:bg-[#1A1C22] text-[#0A0B0D] dark:text-white px-4 py-3 rounded-xl shadow-2xl border border-black/5 dark:border-white/10 flex items-center gap-3 transition-transform duration-300 preserve-3d"
              style={{ transform: "translateZ(45px) translateX(15px)" }}
            >
              <div className="relative w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                <span className="absolute inset-0 rounded-full border-2 border-emerald-500/30 border-t-emerald-500 animate-spin" />
                <span className="text-[10px] font-mono font-black text-emerald-500">100</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black uppercase tracking-widest text-[#555] dark:text-[#999]">Lighthouse Score</span>
                <span className="text-xs font-black">Performance & SEO</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
