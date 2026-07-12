"use client";

import { useState, MouseEvent } from "react";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";

function highlightPython(code: string) {
  return code
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\b(def|class|return|if|else|elif|import|from)\b/g, '<span class="text-blue-400">$1</span>')
    .replace(/("""[\s\S]*?""")/g, '<span class="text-green-400/80">$1</span>')
    .replace(/(#.*)/g, '<span class="text-neutral-500">$1</span>')
    .replace(/\b(self|nn\.Module|torch\.Tensor|True|False|None)\b/g, '<span class="text-purple-400">$1</span>')
    .replace(/\b([A-Za-z_]+)(?=\()/g, '<span class="text-amber-200">$1</span>');
}
import type { Project } from "@/lib/data";
import { springFast } from "@/lib/animations";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleCopy = (e: MouseEvent) => {
    e.stopPropagation();
    if (!project.codeSnippet) return;
    navigator.clipboard.writeText(project.codeSnippet);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.article
      layout
      onClick={() => setExpanded(!expanded)}
      onMouseMove={handleMouseMove}
      className="group relative border border-neutral-800/60 rounded-2xl p-8 cursor-pointer 
                 transition-colors duration-300 bg-neutral-900/20 overflow-hidden"
      whileHover={{ scale: 1.005 }}
      transition={springFast}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(59, 130, 246, 0.1),
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10">
        {/* Top row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-mono text-neutral-600">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
              {project.title}
            </h3>
          </div>
          <p className="text-sm text-neutral-500 font-mono">
            {project.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="text-xs text-neutral-600 font-mono">
            {project.date}
          </span>
          {project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-neutral-600 hover:text-white transition-colors"
              aria-label={`View ${project.title} on GitHub`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          )}
          <motion.svg
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={springFast}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-neutral-600"
          >
            <path d="M6 9l6 6 6-6" />
          </motion.svg>
        </div>
      </div>

      {/* Context badge */}
      <div className="mb-4">
        <span className="text-xs font-mono text-neutral-600 border border-neutral-800 rounded-full px-3 py-1">
          {project.context}
        </span>
      </div>

      {/* Metrics */}
      <div className="flex flex-wrap gap-4 mb-6">
        {project.metrics.map((metric) => (
          <div
            key={metric}
            className="text-sm text-neutral-300 font-mono"
          >
            <span className="text-blue-400/80">↗</span> {metric}
          </div>
        ))}
      </div>

      {/* Expandable content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-neutral-800/40 space-y-6">
              <p className="text-sm text-neutral-400 leading-relaxed max-w-3xl">
                {project.description}
              </p>

              {project.architecture && (
                <div>
                  <span className="text-xs font-mono text-neutral-600 uppercase tracking-wider mb-3 block">
                    Architecture
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.architecture.split("→").map((node, i, arr) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="px-3 py-1.5 rounded bg-neutral-800/50 border border-neutral-700/50 text-xs font-mono text-neutral-300 whitespace-nowrap">
                          {node.trim()}
                        </div>
                        {i < arr.length - 1 && (
                          <span className="text-neutral-600">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.codeSnippet && (
                <div>
                  <span className="text-xs font-mono text-neutral-600 uppercase tracking-wider mb-3 block">
                    Implementation Snippet
                  </span>
                  <div className="rounded-xl overflow-hidden bg-[#0d0d0d] border border-neutral-800 relative group/code">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-800 bg-[#141414]">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20 border border-amber-500/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
                      </div>
                      
                      <button
                        onClick={handleCopy}
                        className="opacity-0 group-hover/code:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-neutral-800 text-neutral-400"
                        title="Copy code"
                      >
                        {isCopied ? (
                          <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 overflow-x-auto text-[11px] sm:text-xs font-mono leading-relaxed text-neutral-300">
                      <code dangerouslySetInnerHTML={{ __html: highlightPython(project.codeSnippet) }} />
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tech tags — always visible */}
      <div className="flex flex-wrap gap-2 mt-4">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[11px] font-mono text-neutral-600 bg-neutral-800/40 rounded px-2 py-1"
          >
            {t}
          </span>
        ))}
      </div>
      </div>
    </motion.article>
  );
}
