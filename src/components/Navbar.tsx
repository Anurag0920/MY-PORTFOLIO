/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Scrolled backdrop visibility
      if (currentScrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scrolling direction (hide on scroll down, show on scroll up)
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setNavVisible(false); // scrolling down
      } else {
        setNavVisible(true); // scrolling up
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="main-navigation"
      style={{
        transform: navVisible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s, border-color 0.3s"
      }}
      className={`fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-12 flex justify-between items-center ${
        isScrolled 
          ? "bg-[#0A0B0D]/80 border-b border-white/5 backdrop-blur-md" 
          : "bg-transparent"
      }`}
    >
      {/* Brand Logo / Identity */}
      <a 
        href="#home" 
        onClick={(e) => { e.preventDefault(); scrollToSection("#home"); }}
        className="flex flex-col select-none group"
        id="navbar-brand-logo"
      >
        <span className="font-display font-black text-lg tracking-wider text-white transition-colors duration-300">
          ANURAG CHAUDHARY
        </span>
        <span className="text-[9px] uppercase tracking-widest text-[#888] font-bold group-hover:text-brand transition-colors">
          Frontend Developer & Web Designer
        </span>
      </a>

      {/* Center Links (Desktop) */}
      <div className="hidden md:flex items-center gap-1 bg-black/10 px-2 py-1.5 rounded-full border border-white/5">
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.slice(1);
          return (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
              className={`relative px-4 py-1.5 text-xs font-semibold uppercase tracking-widest rounded-full transition-colors duration-300 ${
                isActive 
                  ? "text-black font-extrabold" 
                  : "text-[#999] hover:text-[#fff]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavBackground"
                  className="absolute inset-0 bg-brand rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {link.name}
            </a>
          );
        })}
      </div>

      {/* Right Side: Availability Status & Mobile Menu Toggle */}
      <div className="flex items-center gap-4">
        {/* Availability Badge */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-brand/15 text-brand border border-brand/30 rounded-full text-xs font-semibold">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          Available for opportunities
        </div>

        {/* Hamburger (Mobile) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors text-white"
          aria-label="Toggle navigation drawer"
          id="mobile-hamburger-button"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-full left-0 w-full z-30 px-6 py-8 border-b bg-[#0C0D10] border-white/5 shadow-xl flex flex-col gap-6 md:hidden"
            id="mobile-navigation-drawer"
          >
            {/* Nav links list */}
            <div className="flex flex-col gap-4">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <motion.a
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className={`flex items-center justify-between text-sm uppercase tracking-widest font-bold py-2 border-b border-white/5 ${
                      isActive ? "text-brand" : "text-[#999]"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={14} className="opacity-40" />
                  </motion.a>
                );
              })}
            </div>

            {/* Availability status on mobile drawer */}
            <div className="flex items-center gap-2 py-3 px-4 bg-brand/10 text-brand rounded-xl text-xs font-bold justify-center border border-brand/10">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              Available for opportunities
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
