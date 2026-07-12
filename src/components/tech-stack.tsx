"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";
import { fadeUp, staggerContainer, staggerSlow, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./section-header";
import { TiltCard } from "./tilt-card";

export function TechStack() {
  return (
    <section id="stack" className="py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="03" title="Tech Stack" />

        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16 space-y-12"
        >
          {techStack.map((category) => (
            <motion.div key={category.name} variants={fadeUp}>
              <h3 className="text-xs font-mono text-neutral-600 uppercase tracking-[0.2em] mb-4">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map((item) => (
                  <TiltCard key={item}>
                    <motion.span
                      whileHover={{ 
                        scale: 1.05,
                        borderColor: "rgba(59, 130, 246, 0.3)",
                        color: "rgba(255, 255, 255, 0.9)" 
                      }}
                      className="text-sm font-mono text-neutral-400 border border-neutral-800/60 
                                 rounded-lg px-4 py-2.5 cursor-default transition-colors hover:bg-neutral-800/30 block"
                    >
                      {item}
                    </motion.span>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
