/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  vx: number;
  vy: number;
  vz: number;
  color: string;
}

interface InteractiveCanvas3DProps {
  isDark: boolean;
}

export default function InteractiveCanvas3D({ isDark }: InteractiveCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Interactive rotation state
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isDown: false, lastX: 0, lastY: 0 });
  const rotRef = useRef({ angleX: 0.3, angleY: 0.5, targetAngleX: 0.3, targetAngleY: 0.5 });
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle3D[] = [];
    const maxParticles = window.innerWidth < 768 ? 60 : 130;
    const connectionDist = window.innerWidth < 768 ? 65 : 90;
    const fov = 350;

    // Handle high-density screens
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);
    };

    // Initialize 3D Particle Cloud
    const initParticles = () => {
      particles = [];
      const radius = Math.min(container.clientWidth, container.clientHeight) * 0.35;
      
      for (let i = 0; i < maxParticles; i++) {
        // Distribute points in a 3D sphere shell or grid
        const theta = Math.acos(Math.random() * 2 - 1);
        const phi = Math.random() * Math.PI * 2;
        
        // Slightly random radius for a deeper layered cloud effect
        const r = radius * (0.85 + Math.random() * 0.3);
        
        const x = r * Math.sin(theta) * Math.cos(phi);
        const y = r * Math.sin(theta) * Math.sin(phi);
        const z = r * Math.cos(theta);

        particles.push({
          x,
          y,
          z,
          baseX: x,
          baseY: y,
          baseZ: z,
          vx: 0,
          vy: 0,
          vz: 0,
          color: ""
        });
      }
    };

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      initParticles();
    });
    resizeObserver.observe(container);

    resizeCanvas();
    initParticles();

    // Event listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;

      if (mouseRef.current.isDown) {
        const deltaX = e.clientX - mouseRef.current.lastX;
        const deltaY = e.clientY - mouseRef.current.lastY;
        
        rotRef.current.targetAngleY += deltaX * 0.005;
        rotRef.current.targetAngleX -= deltaY * 0.005;

        mouseRef.current.lastX = e.clientX;
        mouseRef.current.lastY = e.clientY;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      mouseRef.current.isDown = true;
      mouseRef.current.lastX = e.clientX;
      mouseRef.current.lastY = e.clientY;
    };

    const handleMouseUp = () => {
      mouseRef.current.isDown = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const rect = container.getBoundingClientRect();
        const touch = e.touches[0];
        const x = touch.clientX - rect.left - rect.width / 2;
        const y = touch.clientY - rect.top - rect.height / 2;
        mouseRef.current.targetX = x;
        mouseRef.current.targetY = y;

        if (mouseRef.current.isDown) {
          const deltaX = touch.clientX - mouseRef.current.lastX;
          const deltaY = touch.clientY - mouseRef.current.lastY;
          
          rotRef.current.targetAngleY += deltaX * 0.008;
          rotRef.current.targetAngleX -= deltaY * 0.008;

          mouseRef.current.lastX = touch.clientX;
          mouseRef.current.lastY = touch.clientY;
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        mouseRef.current.isDown = true;
        mouseRef.current.lastX = e.touches[0].clientX;
        mouseRef.current.lastY = e.touches[0].clientY;
      }
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleMouseUp);

    // Render loop
    const render = () => {
      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse coordinates
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      // Inertia-based rotation updates
      rotRef.current.angleX += (rotRef.current.targetAngleX - rotRef.current.angleX) * 0.08;
      rotRef.current.angleY += (rotRef.current.targetAngleY - rotRef.current.angleY) * 0.08;

      // Slow continuous auto rotation if mouse not dragging
      if (!mouseRef.current.isDown) {
        rotRef.current.targetAngleY += 0.001;
        rotRef.current.targetAngleX += 0.0003;
      }

      const cosX = Math.cos(rotRef.current.angleX);
      const sinX = Math.sin(rotRef.current.angleX);
      const cosY = Math.cos(rotRef.current.angleY);
      const sinY = Math.sin(rotRef.current.angleY);

      // Temporary arrays for projected coordinates
      const projected: { px: number; py: number; pz: number; depth: number; particle: Particle3D }[] = [];

      // Theme-specific colors
      const particleColor = isDark ? "rgba(192, 243, 21, " : "rgba(134, 188, 37, ";
      const lineColor = isDark ? "rgba(255, 255, 255, " : "rgba(10, 11, 13, ";

      // 1. Transform & Project Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Apply mouse distortion / interactive flow (subtle push away)
        let dx = p.baseX - mouseRef.current.x;
        let dy = p.baseY - mouseRef.current.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          const force = (150 - dist) / 150;
          p.vx += (dx / dist) * force * 1.5;
          p.vy += (dy / dist) * force * 1.5;
        }

        // Return forces
        p.vx += (p.baseX - p.x) * 0.03;
        p.vy += (p.baseY - p.y) * 0.03;
        p.vz += (p.baseZ - p.z) * 0.03;

        // Apply friction
        p.vx *= 0.9;
        p.vy *= 0.9;
        p.vz *= 0.9;

        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // 3D Rotations
        // Rotate around Y-axis
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        // Rotate around X-axis
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        // Perspective projection
        const scale = fov / (fov + z2);
        const px = x1 * scale + width / 2;
        const py = y2 * scale + height / 2;

        projected.push({
          px,
          py,
          pz: z2,
          depth: (fov - z2) / (fov * 2), // Normalized depth [0, 1]
          particle: p
        });
      }

      // 2. Draw Connections (Lines)
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];

          // 3D distance check
          const dx = p1.particle.x - p2.particle.x;
          const dy = p1.particle.y - p2.particle.y;
          const dz = p1.particle.z - p2.particle.z;
          const dist3d = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist3d < connectionDist) {
            // Fades lines based on depth & distance
            const avgDepth = (p1.depth + p2.depth) / 2;
            const distRatio = 1 - dist3d / connectionDist;
            const opacity = distRatio * avgDepth * 0.15;

            ctx.beginPath();
            ctx.strokeStyle = `${lineColor}${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.5 + avgDepth * 0.5;
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.stroke();
          }
        }
      }

      // 3. Draw Particles (Points)
      // Sort projected points so background is drawn first
      projected.sort((a, b) => b.pz - a.pz);

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const size = Math.max(0.5, (1.5 + p.depth * 3));
        const alpha = Math.max(0.1, p.depth * 0.85);

        ctx.beginPath();
        ctx.fillStyle = `${particleColor}${alpha.toFixed(3)})`;
        ctx.arc(p.px, p.py, size, 0, Math.PI * 2);
        ctx.fill();

        // Draw very faint outer halo for closer ones
        if (p.depth > 0.6) {
          ctx.beginPath();
          ctx.strokeStyle = `${particleColor}${(alpha * 0.2).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.arc(p.px, p.py, size * 2.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDark]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing overflow-hidden select-none"
      id="3d-interactive-canvas-container"
    >
      <canvas ref={canvasRef} className="block w-full h-full" id="3d-interactive-canvas" />
    </div>
  );
}
