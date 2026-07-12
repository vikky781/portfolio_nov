"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // Add a spring so the progress bar feels smooth and physics-based
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-50 origin-left"
      style={{ 
        scaleX,
        // Match the emerald/terminal theme
        background: "linear-gradient(to right, #10b981, #059669)",
        boxShadow: "0 0 10px rgba(16, 185, 129, 0.5)"
      }}
    />
  );
}
