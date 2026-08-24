/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail, Linkedin, Github, MapPin, ArrowRight } from "lucide-react";
import { PROFILE_DATA } from "../types";

export default function Contact() {
  const handleStartProject = () => {
    window.location.href = `mailto:${PROFILE_DATA.contact.email}?subject=Project Collaboration Inquiry&body=Hi Anurag,%0D%0A%0D%0AI saw your creative developer portfolio and would love to collaborate on a digital experience project.%0D%0A%0D%0ABest regards,`;
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 px-6 md:px-12 lg:px-24 border-b border-black/5 dark:border-white/5 bg-transparent overflow-hidden"
    >
      <div className="max-w-4xl mx-auto w-full flex flex-col items-start z-10 select-none">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-brand" />
          06 / COLLABORATION GATEWAY
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-6xl font-display font-black tracking-tight leading-tight text-[#0A0B0D] dark:text-white mb-8">
          Let's build <br />
          something worth <span className="text-brand dark:text-brand-light">scrolling</span> for.
        </h2>

        {/* Large CTA Start Project */}
        <button
          onClick={handleStartProject}
          className="group relative flex items-center gap-4 px-8 py-5 md:px-12 md:py-6 bg-brand text-black font-black text-xs sm:text-sm uppercase tracking-widest rounded-full overflow-hidden shadow-2xl shadow-brand/10 hover:shadow-brand/20 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 cursor-pointer mb-12"
          id="contact-start-project-cta"
        >
          <span className="relative z-10 flex items-center gap-3">
            START A PROJECT
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </span>
          <span className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
        </button>

        {/* Metadata Social Lists */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#666] dark:text-[#777]">Direct Pipeline</span>
            <a
              href={`mailto:${PROFILE_DATA.contact.email}`}
              className="group flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#333] dark:text-[#CCC] hover:text-brand transition-colors cursor-pointer"
              id="contact-link-email"
            >
              <Mail size={15} className="text-brand shrink-0" />
              <span className="border-b border-transparent group-hover:border-brand pb-0.5">{PROFILE_DATA.contact.email}</span>
            </a>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#666] dark:text-[#777]">Physical Location</span>
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#333] dark:text-[#CCC]">
              <MapPin size={15} className="text-brand shrink-0" />
              <span>{PROFILE_DATA.contact.location}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#666] dark:text-[#777]">Professional Channel</span>
            <a
              href={PROFILE_DATA.contact.linkedin}
              target="_blank"
              referrerPolicy="no-referrer"
              className="group flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#333] dark:text-[#CCC] hover:text-brand transition-colors cursor-pointer"
              id="contact-link-linkedin"
            >
              <Linkedin size={15} className="text-brand shrink-0" />
              <span className="border-b border-transparent group-hover:border-brand pb-0.5">LinkedIn Profile</span>
            </a>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#666] dark:text-[#777]">Version Repositories</span>
            <a
              href={PROFILE_DATA.contact.github}
              target="_blank"
              referrerPolicy="no-referrer"
              className="group flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#333] dark:text-[#CCC] hover:text-brand transition-colors cursor-pointer"
              id="contact-link-github"
            >
              <Github size={15} className="text-brand shrink-0" />
              <span className="border-b border-transparent group-hover:border-brand pb-0.5">GitHub Profile</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
