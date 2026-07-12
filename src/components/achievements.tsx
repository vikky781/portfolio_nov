"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { achievements } from "@/lib/data";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./section-header";

export function Achievements() {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  return (
    <section id="achievements" className="py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="04" title="Achievements" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16 relative"
        >
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-neutral-800/60 hidden sm:block" />

          <div className="space-y-8" onMouseLeave={() => setHoveredIndex(0)}>
            {achievements.map((achievement, idx) => {
              const isActive = hoveredIndex === idx;
              
              return (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className="group flex gap-6 sm:gap-8"
                  onMouseEnter={() => setHoveredIndex(idx)}
                >
                  {/* Timeline dot */}
                  <div className="hidden sm:flex flex-col items-center pt-2 shrink-0 relative">
                    <div
                      className="w-[15px] h-[15px] rounded-full border-2 border-neutral-700 bg-neutral-900 group-hover:border-neutral-500 transition-colors"
                    />
                    {isActive && (
                      <motion.div
                        layoutId="active-timeline-dot"
                        className="absolute w-[15px] h-[15px] rounded-full border-2 border-blue-500 bg-blue-500/20"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`flex-1 border rounded-2xl p-6 transition-colors duration-300 ${
                    isActive ? "border-neutral-700 bg-neutral-800/10" : "border-neutral-800/60"
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h3
                        className={`text-lg font-semibold font-mono transition-colors duration-300 ${
                          isActive ? "text-blue-400" : "text-white"
                        }`}
                      >
                        {achievement.title}
                      </h3>
                      <span className={`text-xs font-mono shrink-0 transition-colors duration-300 ${
                        isActive ? "text-blue-400/80" : "text-neutral-600"
                      }`}>
                        {achievement.date}
                      </span>
                    </div>
                    <p className={`text-sm font-mono mb-2 transition-colors duration-300 ${
                      isActive ? "text-neutral-300" : "text-neutral-500"
                    }`}>
                      {achievement.event}
                    </p>
                    <p className={`text-sm leading-relaxed transition-colors duration-300 ${
                      isActive ? "text-neutral-300" : "text-neutral-400"
                    }`}>
                      {achievement.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
