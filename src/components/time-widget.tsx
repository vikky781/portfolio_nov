"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function TimeWidget() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setTime(formatter.format(new Date()));
    };
    
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null; // Avoid hydration mismatch by waiting for mount

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 pointer-events-none"
    >
      <div className="flex flex-col bg-[#050505]/80 backdrop-blur-md border border-neutral-800/80 p-3 shadow-2xl rounded-sm">
        {/* Top border accent line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neutral-600 to-transparent opacity-50" />
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col border-r border-neutral-800 pr-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex h-1.5 w-1.5 bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.6)]"></span>
              </span>
              <span className="text-[9px] font-mono text-emerald-500/90 tracking-widest uppercase">System Online</span>
            </div>
            <span className="text-[9px] font-mono text-neutral-500 tracking-widest uppercase">Location: Sri City</span>
          </div>

          <div className="flex flex-col justify-center min-w-[70px]">
             <span className="text-sm font-mono font-medium text-neutral-200 tabular-nums tracking-wider text-right">{time}</span>
             <span className="text-[8px] font-mono text-neutral-600 tracking-widest uppercase text-right mt-0.5">IST</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
