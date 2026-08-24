/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Briefcase, GraduationCap, ChevronRight, Calendar, MapPin, Building, Award } from "lucide-react";
import { PROFILE_DATA } from "../types";

export default function ExperienceEducation() {
  return (
    <section
      id="experience"
      className="relative w-full py-24 px-6 md:px-12 lg:px-24 border-b border-black/5 dark:border-white/5 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* LEFT COLUMN: CAREER CHRONOLOGY (Col span 7) */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            04 / CAREER CHRONOLOGY
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-[#0A0B0D] dark:text-white mb-12">
            Professional <span className="text-brand dark:text-brand-light">work history</span> and independent development.
          </h2>

          {/* Timeline */}
          <div className="relative border-l border-black/10 dark:border-white/10 pl-6 ml-3 flex flex-col gap-12" id="timeline-chronology">
            {PROFILE_DATA.experience.map((exp, idx) => (
              <div key={idx} className="relative group" id={`timeline-item-${idx}`}>
                {/* Timeline node node */}
                <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-brand border-4 border-white dark:border-[#0A0B0D] group-hover:scale-125 transition-transform duration-300 shadow-md shadow-brand/10" />

                {/* Date & Location */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-mono font-black uppercase tracking-widest text-[#666] dark:text-[#999] mb-2">
                  {exp.period && (
                    <div className="flex items-center gap-1">
                      <Calendar size={11} className="text-brand" />
                      <span>{exp.period}</span>
                    </div>
                  )}
                  {exp.location && (
                    <div className="flex items-center gap-1">
                      <MapPin size={11} />
                      <span>{exp.location}</span>
                    </div>
                  )}
                </div>

                {/* Job Title & Company */}
                <h3 className="text-xl font-display font-black tracking-tight text-[#0A0B0D] dark:text-white mb-2 flex items-center gap-2">
                  <span>{exp.role}</span>
                  {exp.company && (
                    <span className="text-xs text-brand font-black bg-brand/10 border border-brand/20 px-2 py-0.5 rounded-md">
                      {exp.company}
                    </span>
                  )}
                </h3>

                {/* Bullet List */}
                <ul className="flex flex-col gap-2.5 pl-1.5">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2 text-xs sm:text-sm text-[#555] dark:text-[#999] leading-relaxed font-semibold">
                      <ChevronRight size={14} className="text-brand shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: ACADEMIC CREDENTIALS & HONOURS (Col span 5) */}
        <div className="lg:col-span-5 flex flex-col lg:sticky lg:top-28">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            05 / ACADEMIC FOUNDATION
          </div>

          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight leading-tight text-[#0A0B0D] dark:text-white mb-12">
            Education.
          </h2>

          {/* Academic card with subtle 3D depth */}
          {PROFILE_DATA.education.map((edu, idx) => (
            <div
              key={idx}
              className="group relative bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-xl transform hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
              id="education-academic-card"
            >
              {/* Backside neon gradient accent inside card */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 dark:bg-brand/10 blur-2xl rounded-full opacity-60 pointer-events-none group-hover:scale-150 transition-transform duration-500" />

              <div className="flex items-start justify-between mb-8 z-10">
                <div className="w-10 h-10 rounded-xl bg-brand/10 dark:bg-brand/15 text-brand-dark dark:text-brand flex items-center justify-center shrink-0">
                  <GraduationCap size={18} />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono font-black uppercase tracking-widest text-[#666] dark:text-[#999]">
                  <Calendar size={11} />
                  <span>{edu.period}</span>
                </div>
              </div>

              <div className="flex flex-col mb-6 z-10">
                <h3 className="font-display font-black text-lg sm:text-xl text-[#0A0B0D] dark:text-white mb-1 tracking-tight">
                  {edu.institution}
                </h3>
                <span className="text-xs font-bold text-[#666] dark:text-[#999] leading-relaxed uppercase tracking-wider">
                  {edu.degree}
                </span>
              </div>

              {/* CGPA Badge with depth */}
              <div className="flex items-center gap-3 bg-brand/10 dark:bg-brand/15 border border-brand/20 dark:border-brand/30 rounded-xl p-3.5 z-10">
                <div className="w-7 h-7 rounded-lg bg-brand text-black flex items-center justify-center shrink-0">
                  <Award size={14} className="font-black" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#666] dark:text-[#BBB]">Graduation Score</span>
                  <span className="text-xs font-black text-[#0A0B0D] dark:text-white">{edu.gpa}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
