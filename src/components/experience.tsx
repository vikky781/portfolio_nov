"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./section-header";

export function Experience() {
  return (
    <section id="experience" className="py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="07" title="Experience" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {experience.map((exp) => (
            <motion.div
              key={exp.org}
              variants={fadeUp}
              className="group border border-neutral-800/60 rounded-2xl p-8 hover:border-neutral-700 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {exp.org}
                  </h3>
                  <p className="text-sm text-neutral-500 mt-1">{exp.role}</p>
                </div>
                <span className="text-xs font-mono text-neutral-600 shrink-0">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-3">
                {exp.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="text-sm text-neutral-400 leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-neutral-700 mt-1.5 shrink-0">•</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
