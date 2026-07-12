"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportConfig } from "@/lib/animations";

interface SectionHeaderProps {
  label: string;
  title: string;
}

export function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="flex items-center gap-4"
    >
      <span className="text-xs font-mono text-neutral-600">{label}</span>
      <div className="h-px flex-1 bg-neutral-800/60" />
      <h2 className="text-sm uppercase tracking-[0.2em] text-neutral-500 font-mono">
        {title}
      </h2>
    </motion.div>
  );
}
