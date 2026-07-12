"use client";

import { motion } from "framer-motion";
import { engineeringLogs } from "@/lib/data";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./section-header";

export function EngineeringLogs() {
  return (
    <section id="logs" className="py-16 px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeader label="05" title="Engineering Logs" />
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16 space-y-12 relative before:absolute before:inset-0 before:ml-4 md:before:ml-0 md:before:left-1/2 md:before:-translate-x-1/2 before:h-full before:w-px before:bg-gradient-to-b before:from-transparent before:via-neutral-800 before:to-transparent"
        >
          {engineeringLogs.map((log, index) => (
            <motion.div 
              key={index} 
              variants={fadeUp}
              className="relative flex items-start md:items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline marker */}
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-neutral-800 bg-[#0A0A0A] text-neutral-500 shadow shrink-0 md:order-1 left-0 md:left-1/2 absolute md:-translate-x-1/2 z-10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-40"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500/80 group-hover:bg-blue-400 transition-colors shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
                </span>
              </div>

              {/* Card */}
              <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-auto md:ml-0 p-6 rounded-2xl border border-neutral-800/60 bg-[#0d0d0d] hover:bg-neutral-900/40 transition-colors group-hover:border-neutral-700/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                  <span className="text-xs font-mono text-blue-400/80 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20 w-fit">{log.project}</span>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase">{log.date}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-neutral-200 mb-3 leading-snug">{log.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed font-mono">
                  {log.content}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
