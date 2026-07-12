"use client";

import { useEffect, useRef } from "react";

function GlobalCyberCraftBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track scroll velocity for parallax effect
    let scrollY = window.scrollY;
    let scrollVelocity = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollVelocity = currentScrollY - scrollY;
      scrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Terminal characters for Matrix Rain
    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%\"'#&_(),.;:?!\\|{}<>[]^~";
    const fontSize = 16;
    const columns = Math.floor(width / fontSize);

    // Array to hold the Y-coordinate of each column's drop
    const drops: number[] = [];
    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -100; // Start at random negative heights
    }

    // Minecraft XP Orbs floating upwards
    class XpOrb {
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 500;
        this.size = 2 + Math.random() * 4;
        this.speed = 0.5 + Math.random() * 1.5;
        this.opacity = 0.3 + Math.random() * 0.7;
        this.color = Math.random() > 0.5 ? "#22c55e" : "#a3e635"; // Emerald or Lime
      }

      update() {
        this.y -= this.speed;
        
        // Add scroll velocity to orb Y position for parallax
        this.y -= scrollVelocity * 0.2;

        if (this.y < -50) {
          this.y = height + Math.random() * 100;
          this.x = Math.random() * width;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        // Glowing XP Orb
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Orb Core
        ctx.beginPath();
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = this.opacity * 0.8;
        ctx.arc(this.x, this.y, this.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }
    }

    const xpOrbs: XpOrb[] = [];
    const orbCount = Math.min(Math.floor((width * height) / 20000), 50); 
    for (let i = 0; i < orbCount; i++) xpOrbs.push(new XpOrb());

    let animationFrame: number;
    let frameCount = 0;

    const animate = () => {
      // Semi-transparent black to create trailing effect for digital rain
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, width, height);

      // Draw Matrix Digital Rain
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        // Random character
        const text = charset[Math.floor(Math.random() * charset.length)];

        // Draw character (Terminal Green)
        ctx.fillStyle = "#22c55e";
        
        // Sometimes draw a bright white head of the drop
        if (Math.random() > 0.95) {
          ctx.fillStyle = "#ffffff";
        }
        
        const xPos = i * fontSize;
        const yPos = drops[i] * fontSize;

        ctx.fillText(text, xPos, yPos);

        // Reset drop to top randomly, or move it down
        // Incorporate scroll velocity into drop speed
        const speedModifier = scrollVelocity > 0 ? (scrollVelocity * 0.05) : 0;
        
        if (yPos > height && Math.random() > 0.975) {
          drops[i] = 0;
        } else {
          // Slow down the matrix rain slightly so it's not overwhelming
          if (frameCount % 2 === 0) {
             drops[i] += 1 + speedModifier;
          }
        }
      }

      // Draw XP Orbs
      xpOrbs.forEach(orb => {
        orb.update();
        orb.draw();
      });

      // Decay scroll velocity smoothly
      scrollVelocity *= 0.95; 
      frameCount++;

      animationFrame = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      // Re-initialize columns on resize
    };

    window.addEventListener("resize", handleResize);
    animate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-[0.15]" />;
}

export function ScrollBackground() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#000000]">
      {/* Obsidian/Terminal Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-green-900/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/5 rounded-full blur-[120px]" />
      
      <GlobalCyberCraftBackground />
    </div>
  );
}
