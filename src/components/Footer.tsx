/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE_DATA } from "../types";

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="main-footer"
      className="relative w-full py-12 px-6 md:px-12 lg:px-24 bg-black/5 dark:bg-[#08090B] border-t border-black/5 dark:border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Row: Name & Role */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-display font-black text-sm tracking-wider text-[#0A0B0D] dark:text-white uppercase">
            {PROFILE_DATA.name}
          </span>
          <span className="text-[10px] font-bold text-[#666] dark:text-[#777] uppercase tracking-widest mt-1">
            {PROFILE_DATA.title}
          </span>
        </div>

        {/* Center Row: Legal Copy */}
        <div className="text-[11px] font-mono font-black tracking-wider text-[#666] dark:text-[#777] text-center">
          &copy; 2026 {PROFILE_DATA.name}. ALL RIGHTS RESERVED.
        </div>

        {/* Right Row: Social connectors & Back to top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PROFILE_DATA.contact.email}`}
              className="p-2 rounded-full bg-black/5 dark:bg-white/5 text-[#555] dark:text-[#999] hover:text-brand border border-black/5 dark:border-white/5 hover:border-brand/30 transition-all cursor-pointer"
              aria-label="Direct Email link"
              id="footer-social-email"
            >
              <Mail size={13} />
            </a>
            <a
              href={PROFILE_DATA.contact.linkedin}
              target="_blank"
              referrerPolicy="no-referrer"
              className="p-2 rounded-full bg-black/5 dark:bg-white/5 text-[#555] dark:text-[#999] hover:text-brand border border-black/5 dark:border-white/5 hover:border-brand/30 transition-all cursor-pointer"
              aria-label="LinkedIn Profile URL"
              id="footer-social-linkedin"
            >
              <Linkedin size={13} />
            </a>
            <a
              href={PROFILE_DATA.contact.github}
              target="_blank"
              referrerPolicy="no-referrer"
              className="p-2 rounded-full bg-black/5 dark:bg-white/5 text-[#555] dark:text-[#999] hover:text-brand border border-black/5 dark:border-white/5 hover:border-brand/30 transition-all cursor-pointer"
              aria-label="GitHub Profile URL"
              id="footer-social-github"
            >
              <Github size={13} />
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={handleBackToTop}
            className="group flex items-center justify-center p-2 rounded-full bg-brand hover:bg-brand-light text-black border border-transparent shadow-lg shadow-brand/10 hover:shadow-brand/20 transition-all cursor-pointer"
            aria-label="Smooth back to top interaction"
            id="footer-back-to-top-button"
          >
            <ArrowUp size={13} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
