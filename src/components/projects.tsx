"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./section-header";
import { ProjectCard } from "./project-card";

export function Projects() {
  return (
    <section id="projects" className="py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="02" title="Projects" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16 space-y-6"
        >
          {projects.map((project, idx) => (
            <motion.div key={project.id} variants={fadeUp}>
              <ProjectCard project={project} index={idx} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
