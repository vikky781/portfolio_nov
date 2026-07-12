"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const [isMounted, setIsMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Track raw mouse position for the SVG arrow
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let currentX = -100;
    let currentY = -100;

    const updateMousePosition = (e: MouseEvent) => {
      currentX = e.clientX;
      currentY = e.clientY;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", updateMousePosition);

    // Particle system for the fading golden tail
    class GoldenParticle {
      x: number;
      y: number;
      size: number;
      life: number;
      maxLife: number;
      vx: number;
      vy: number;
      hue: number;

      constructor(x: number, y: number) {
        this.x = x + (Math.random() - 0.5) * 8; // Small scatter around the cursor
        this.y = y + (Math.random() - 0.5) * 8;
        this.size = 1 + Math.random() * 3;
        this.life = 0;
        this.maxLife = 30 + Math.random() * 40; // Tail length duration
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5 + 0.5; // Slight drift downwards
        // Mix of gold, yellow, and orange
        this.hue = 40 + Math.random() * 15;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        // Shrink as it dies
        this.size = Math.max(0, this.size - 0.05);
      }

      draw() {
        if (!ctx) return;
        const opacity = 1 - this.life / this.maxLife;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${this.hue}, 100%, 60%, ${opacity})`;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsla(${this.hue}, 100%, 50%, ${opacity * 0.5})`;
      }
    }

    let particles: GoldenParticle[] = [];
    let animationFrame: number;

    const animate = () => {
      // Clear canvas each frame
      ctx.clearRect(0, 0, width, height);

      // Emit new particles if mouse is on screen
      if (currentX > 0 && currentY > 0) {
        // Emit 2 particles per frame for a dense, long tail
        particles.push(new GoldenParticle(currentX, currentY));
        particles.push(new GoldenParticle(currentX, currentY));
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      // Remove dead particles
      particles = particles.filter(p => p.life < p.maxLife && p.size > 0);

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrame);
    };
  }, [isMounted, mouseX, mouseY]);

  if (!isMounted) return null;

  return (
    <>
      {/* Particle Canvas for the tail */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998] hidden sm:block"
      />
      
      {/* Golden Arrow SVG exactly at the mouse pointer */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden sm:block"
        style={{
          x: mouseX,
          y: mouseY,
          // Offset slightly so the tip of the arrow aligns with the actual click point
          translateX: "-4px",
          translateY: "-4px",
        }}
      >
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]"
        >
          {/* Custom Fantasy Golden Arrow */}
          <path 
            d="M3.5 3.5L10.5 21.5L13.5 13.5L21.5 10.5L3.5 3.5Z" 
            fill="url(#goldGradient)" 
            stroke="#FEF08A" 
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="goldGradient" x1="3.5" y1="3.5" x2="21.5" y2="21.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#EAB308" />
              <stop offset="1" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </>
  );
}
