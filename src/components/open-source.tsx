"use client";

import { motion } from "framer-motion";
import { openSource } from "@/lib/data";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./section-header";

export function OpenSource() {
  return (
    <section id="open-source" className="py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="06" title="Open Source" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {openSource.map((contrib) => (
            <motion.div
              key={contrib.project}
              variants={fadeUp}
              className="group border border-neutral-800/60 rounded-2xl p-8 hover:border-neutral-700 transition-colors"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {contrib.project}
                  </h3>
                  <p className="text-xs font-mono text-neutral-600 mt-1">
                    {contrib.org}
                  </p>
                </div>
                <a
                  href={contrib.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-600 hover:text-white transition-colors shrink-0 mt-1"
                  aria-label={`View ${contrib.project} contribution`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </svg>
                </a>
              </div>

              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                {contrib.description}
              </p>

              {/* Contributions list */}
              <ul className="space-y-2">
                {contrib.contributions.map((c) => (
                  <li
                    key={c}
                    className="text-xs font-mono text-neutral-500 flex items-start gap-2"
                  >
                    <span className="text-blue-400/60 mt-0.5 shrink-0">→</span>
                    {c}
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
