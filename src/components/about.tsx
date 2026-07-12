"use client";

import { motion } from "framer-motion";
import { about } from "@/lib/data";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./section-header";

export function About() {
  return (
    <section id="about" className="py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="01" title="About" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 lg:grid-cols-5 gap-16 mt-16"
        >
          {/* Left — prose */}
          <motion.div variants={fadeUp} className="lg:col-span-3 space-y-6">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-lg text-neutral-400 leading-relaxed"
              >
                {p}
              </p>
            ))}

            {/* Interests tags */}
            <div className="pt-4 flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <span
                  key={interest}
                  className="text-xs font-mono text-neutral-500 border border-neutral-800 rounded-full px-3 py-1.5"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — stats */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-2 grid grid-cols-2 gap-6 content-start"
          >
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-neutral-800/60 rounded-2xl p-6 group hover:border-neutral-700 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white font-mono mb-2 group-hover:text-blue-400 transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs text-neutral-500 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
