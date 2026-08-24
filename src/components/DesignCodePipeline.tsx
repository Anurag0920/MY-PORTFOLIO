/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Figma, Code, Cpu, Globe, ArrowDown, Play } from "lucide-react";
import { PROFILE_DATA } from "../types";

export default function DesignCodePipeline() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = PROFILE_DATA.pipeline;

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case "Figma": return <Figma className="h-4 w-4" />;
      case "Code": return <Code className="h-4 w-4" />;
      case "Cpu": return <Cpu className="h-4 w-4" />;
      case "Globe": return <Globe className="h-4 w-4" />;
      default: return <Code className="h-4 w-4" />;
    }
  };

  return (
    <section
      id="pipeline"
      className="relative w-full py-24 px-6 md:px-12 lg:px-24 border-b border-black/5 dark:border-white/5 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* 1. SECTION HEADER */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            05 / METHODOLOGICAL ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-[#0A0B0D] dark:text-white max-w-2xl">
            The interactive <span className="text-brand dark:text-brand-light">design-to-code</span> workflow pipeline.
          </h2>
        </div>

        {/* 2. PIPELINE CONTAINER LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative" id="interactive-pipeline-diagram">
          {/* Faint connecting progression lines (Desktop only) */}
          <div className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-[1px] bg-black/10 dark:bg-white/10 -z-10">
            {/* Pulsing traversal particle representing live flow */}
            <div className="absolute top-0 left-0 w-16 h-[2px] bg-brand animate-flow-pulse" 
                 style={{
                   animation: 'flow 4s infinite linear'
                 }} 
            />
          </div>

          {steps.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setActiveStep(idx)}
                className={`relative bg-black/5 dark:bg-white/5 border rounded-2xl p-6 flex flex-col justify-between min-h-[300px] transition-all duration-300 cursor-default group ${
                  isActive
                    ? "border-brand/40 bg-brand/[0.02] shadow-xl"
                    : "border-black/10 dark:border-white/10 hover:border-black/15 dark:hover:border-white/20"
                }`}
                id={`pipeline-step-card-${idx}`}
              >
                {/* A: Step Badge header */}
                <div className="flex items-center justify-between mb-6">
                  {/* Phase number */}
                  <div className={`text-[10px] font-mono font-black ${isActive ? "text-brand" : "text-[#777]"}`}>
                    PHASE 0{idx + 1}
                  </div>
                  
                  {/* Interactive pipeline icon */}
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isActive 
                      ? "bg-brand text-black shadow-lg shadow-brand/10" 
                      : "bg-black/10 dark:bg-white/5 text-[#666] dark:text-[#999] group-hover:text-brand group-hover:bg-brand/10"
                  }`}>
                    {getStepIcon(item.icon)}
                  </div>
                </div>

                {/* B: Step Metadata */}
                <div className="flex-1 flex flex-col justify-start">
                  <h3 className={`font-display font-black text-xs uppercase tracking-widest mb-1.5 transition-colors ${isActive ? "text-brand" : "text-[#0A0B0D] dark:text-white"}`}>
                    {item.step}
                  </h3>
                  <h4 className="font-display font-black text-sm text-[#0A0B0D] dark:text-white leading-tight mb-3">
                    {item.heading}
                  </h4>
                  <p className="text-xs text-[#555] dark:text-[#999] leading-relaxed font-semibold">
                    {item.description}
                  </p>
                </div>

                {/* C: Animated Micro-Visual representation inside card */}
                <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 h-16 relative overflow-hidden flex items-center justify-center shrink-0">
                  {idx === 0 && <MicroVisualDesign isActive={isActive} />}
                  {idx === 1 && <MicroVisualDevelop isActive={isActive} />}
                  {idx === 2 && <MicroVisualRefine isActive={isActive} />}
                  {idx === 3 && <MicroVisualDeploy isActive={isActive} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Injecting CSS Keyframes specifically for our live traversal particle */}
      <style>{`
        @keyframes flow {
          0% { left: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
      `}</style>
    </section>
  );
}

/* 3. COMPACT ANIMATED MICRO-VISUALS FOR EACH STAGE */

// A: DESIGN (Phase 1)
function MicroVisualDesign({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-around px-4 opacity-70 group-hover:opacity-100 transition-opacity">
      {/* Visual vector wireframes circles & grids */}
      <div className={`w-8 h-8 rounded-full border border-dashed border-[#555] dark:border-white/30 flex items-center justify-center relative ${isActive ? "animate-spin" : ""}`} style={{ animationDuration: '20s' }}>
        <div className="w-4 h-4 rounded-full border border-brand/40 flex items-center justify-center">
          <span className="w-1.5 h-1.5 bg-brand rounded-full" />
        </div>
        <div className="absolute -top-1 left-1/2 w-1.5 h-1.5 bg-[#888] rounded-full transform -translate-x-1/2" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className={`h-1.5 rounded bg-[#444] transition-all duration-500 ${isActive ? "w-12 bg-brand" : "w-8"}`} />
        <div className={`h-1.5 rounded bg-[#333] transition-all duration-500 ${isActive ? "w-8 bg-brand-dark" : "w-12"}`} />
      </div>
    </div>
  );
}

// B: DEVELOP (Phase 2)
function MicroVisualDevelop({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full flex flex-col justify-center items-start px-4 font-mono text-[9px] opacity-70 group-hover:opacity-100 transition-opacity">
      <div className="flex items-center gap-1 text-brand">
        <span>&lt;div</span>
        <span className="text-[#888]">class=</span>
        <span className="text-brand-light">"ui"</span>
        <span>&gt;</span>
      </div>
      <div className="pl-3 flex items-center gap-1 text-[#666] dark:text-[#999]">
        <span>&lt;h1&gt;</span>
        <span className={`inline-block overflow-hidden h-2.5 text-white transition-all duration-500 ${isActive ? "w-10 border-r border-brand" : "w-0"}`}>Idea</span>
        <span>&lt;/h1&gt;</span>
      </div>
      <div className="text-brand">&lt;/div&gt;</div>
    </div>
  );
}

// C: REFINE (Phase 3)
function MicroVisualRefine({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center gap-4 px-4 opacity-70 group-hover:opacity-100 transition-opacity">
      {/* Speed dial */}
      <div className="relative w-10 h-10 flex items-center justify-center">
        <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
          <path
            className="text-black/10 dark:text-white/5"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className="text-brand transition-all duration-1000 ease-out"
            strokeDasharray={`${isActive ? "95, 100" : "40, 100"}`}
            strokeWidth="3.5"
            strokeLinecap="round"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <span className="absolute text-[8px] font-mono font-black text-[#0A0B0D] dark:text-white">
          {isActive ? "100" : "40"}
        </span>
      </div>
      <div className="flex flex-col">
        <span className="text-[7px] font-black tracking-widest text-[#666] uppercase">LATENCY</span>
        <span className="text-[10px] font-mono font-black text-brand">OPTIMAL</span>
      </div>
    </div>
  );
}

// D: DEPLOY (Phase 4)
function MicroVisualDeploy({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center gap-3 px-4 opacity-70 group-hover:opacity-100 transition-opacity">
      {/* Pulse nodes */}
      <div className="relative w-4 h-4 flex items-center justify-center">
        <span className="absolute w-full h-full rounded-full bg-brand/30 animate-ping" />
        <span className="w-2 h-2 rounded-full bg-brand z-10" />
      </div>
      <div className="flex flex-col text-left">
        <span className="text-[7px] font-black tracking-widest text-[#666] uppercase">HOSTING ENDPOINT</span>
        <span className={`text-[10px] font-mono font-bold ${isActive ? "text-brand" : "text-[#777]"}`}>
          {isActive ? "LIVE ONLINE" : "STANDBY"}
        </span>
      </div>
    </div>
  );
}
