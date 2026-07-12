"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["700"] });
import { ScrambleText } from "./scramble-text";
import { MagneticButton } from "./magnetic-button";
import { MinecraftTerminalNodes } from "./minecraft-terminal-nodes";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Minecraft & Terminal Floating Elements */}
      <MinecraftTerminalNodes />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto text-center pt-16 sm:pt-24"
      >

        {/* Name — large typographic element */}
        <motion.h1
          variants={fadeUp}
          className={`${spaceGrotesk.className} text-5xl sm:text-7xl md:text-9xl font-bold tracking-tighter text-white leading-[0.9] mb-6 pb-2 inline-block drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]`}
        >
          {personal.name.split(" ").map((word, i) => (
            <span key={i} className="block">
              <ScrambleText text={word} delay={i * 300} />
            </span>
          ))}
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={fadeUp}
          className="text-lg sm:text-xl text-neutral-400 font-mono mb-4"
        >
          {personal.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="text-base sm:text-lg text-neutral-500 max-w-xl mx-auto leading-relaxed mb-12"
        >
          {personal.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center gap-6"
        >
          <MagneticButton>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 text-sm text-white border border-white/20 rounded-full px-6 py-3 hover:bg-white hover:text-black transition-all duration-300"
            >
              View Work
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-y-0.5 transition-transform"
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </a>
          </MagneticButton>
          
          <MagneticButton>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-500 hover:text-white transition-colors underline underline-offset-4 decoration-neutral-700 hover:decoration-neutral-400"
            >
              GitHub →
            </a>
          </MagneticButton>
        </motion.div>
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-emerald-500/30 flex items-start justify-center p-1.5 shadow-[0_0_10px_rgba(52,211,153,0.1)]"
          >
            <div className="w-0.5 h-1.5 rounded-full bg-emerald-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
