/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ExperienceEducation from "./components/ExperienceEducation";
import DesignCodePipeline from "./components/DesignCodePipeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  const isDark = true;
  const [activeSection, setActiveSection] = useState("home");

  // A: Sync dark theme class on initialization
  useEffect(() => {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }, []);

  // B: Observe active section scroll offsets
  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "projects", "experience", "contact"];
    const observers: IntersectionObserver[] = [];

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -40% 0px", // Trigger when section occupies core center of viewport
      threshold: 0.1
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0A0A0A] text-[#F3F4F6] dark" id="application-root-container">
      {/* Precision Dual-Ring Custom Cursor Pointer */}
      <CustomCursor />

      {/* Dynamic Floating Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Portfolio Structural Sections */}
      <main id="scrollable-content-wrapper">
        <Hero isDark={isDark} />
        <About />
        <Skills />
        <Projects />
        <ExperienceEducation />
        <DesignCodePipeline />
        <Contact />
      </main>

      {/* Footer Branding & Social Gateway */}
      <Footer />
    </div>
  );
}
