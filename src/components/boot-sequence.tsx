"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function BootSequence({ children }: { children: React.ReactNode }) {
  const [isBooted, setIsBooted] = useState(false);
  const [lines, setLines] = useState<string[]>([]);
  const [showChildren, setShowChildren] = useState(false);

  useEffect(() => {
    // Check if we've already booted in this session to avoid annoyance
    if (sessionStorage.getItem("hasBooted")) {
      setIsBooted(true);
      setShowChildren(true);
      return;
    }

    const bootLines = [
      "> Booting VG-OS v2.0...",
      "> Initializing AI context...",
      "> Loading LangGraph states...",
      "> Establishing neural links...",
      "> System Ready."
    ];

    let currentLine = 0;
    
    const interval = setInterval(() => {
      setLines((prev) => [...prev, bootLines[currentLine]]);
      currentLine++;
      
      if (currentLine >= bootLines.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsBooted(true);
          sessionStorage.setItem("hasBooted", "true");
          setTimeout(() => setShowChildren(true), 500); // Give fade out time
        }, 800); // Pause on success
      }
    }, 250); // Typing speed

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AnimatePresence>
        {!isBooted && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#0A0A0A] flex flex-col justify-end p-8 sm:p-12 font-mono text-sm sm:text-base text-emerald-500"
          >
            <div className="flex flex-col gap-2 max-w-2xl">
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2"
                >
                  <span>{line}</span>
                </motion.div>
              ))}
              <motion.div
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2 h-4 bg-emerald-500 mt-1"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Hide children until boot finishes to prevent layout flashes */}
      <div className={`transition-opacity duration-1000 ${showChildren ? "opacity-100" : "opacity-0"}`}>
        {children}
      </div>
    </>
  );
}
