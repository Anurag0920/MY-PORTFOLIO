/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hoverState, setHoverState] = useState<'default' | 'link' | 'project' | 'drag'>('default');
  const [projectText, setProjectText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  
  // Real mouse position
  const mouse = useRef({ x: 0, y: 0 });
  // Interpolated position for lagging outer ring
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Detect mobile/touch devices
    const checkTouch = () => {
      const mobile = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
      setIsMobile(mobile);
    };
    
    checkTouch();
    window.addEventListener("resize", checkTouch);

    if (isMobile) return;

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      setPosition({ x: e.clientX, y: e.clientY });
      
      if (!isVisible) {
        setIsVisible(true);
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    // Global Hover Listeners to detect buttons, links, cards
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Closest Interactive Element checks
      const linkEl = target.closest("a, button, [role='button'], input, textarea, select");
      const projectCard = target.closest("[data-cursor-project]");
      const dragArea = target.closest("[data-cursor-drag]");

      if (projectCard) {
        setHoverState('project');
        const text = projectCard.getAttribute("data-cursor-project") || "VIEW";
        setProjectText(text);
      } else if (dragArea) {
        setHoverState('drag');
      } else if (linkEl) {
        setHoverState('link');
      } else {
        setHoverState('default');
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseover", onMouseOver);

    // Dynamic smoothing loop for outer ring
    let animationId: number;
    const updateRing = () => {
      const speed = 0.12; // Lower is smoother/slower lag
      
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * speed;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * speed;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0) translate(-50%, -50%)`;
      }

      animationId = requestAnimationFrame(updateRing);
    };

    animationId = requestAnimationFrame(updateRing);

    return () => {
      window.removeEventListener("resize", checkTouch);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(animationId);
    };
  }, [isVisible, isMobile]);

  // If mobile or touch-capable, do not render custom cursor to preserve standard native responsiveness
  if (isMobile) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-50 transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
      id="custom-cursor-container"
    >
      {/* Outer Lagging Ring */}
      <div
        ref={ringRef}
        id="cursor-ring"
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border border-brand/50 pointer-events-none flex items-center justify-center transition-all duration-300 ease-out ${
          hoverState === 'link' 
            ? "w-14 h-14 bg-brand/10 border-brand scale-110" 
            : hoverState === 'project'
            ? "w-20 h-20 bg-brand text-black border-transparent scale-100"
            : hoverState === 'drag'
            ? "w-14 h-14 bg-white/5 border-white/40 scale-100"
            : ""
        }`}
      >
        {/* Editorial cursor text on projects */}
        {hoverState === 'project' && (
          <span className="text-[10px] font-display font-black tracking-widest text-dark-bg animate-fade-in uppercase">
            {projectText}
          </span>
        )}
        
        {/* Tiny drag visual helper */}
        {hoverState === 'drag' && (
          <span className="text-[9px] font-sans font-bold tracking-wider text-white">
            DRAG
          </span>
        )}
      </div>

      {/* Center Precision Point */}
      <div
        ref={dotRef}
        id="cursor-dot"
        className={`fixed top-0 left-0 w-1.5 h-1.5 bg-brand rounded-full pointer-events-none transition-all duration-200 ${
          hoverState === 'link' 
            ? "scale-0" 
            : hoverState === 'project'
            ? "scale-0"
            : hoverState === 'drag'
            ? "scale-50 bg-white"
            : ""
        }`}
      />
    </div>
  );
}
