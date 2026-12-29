import { useState } from "react";
import { motion } from "framer-motion";
import { FEATURED_PROJECTS, FLAGSHIP_PROJECT, MORE_PROJECTS, type Project } from "@/data/projects";
import { FlagshipProjectCard } from "@/components/projects/FlagshipProjectCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CompactProjectCard } from "@/components/projects/CompactProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { VIEWPORT_BLOCK, fadeUp, stagger } from "@/lib/motion";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="relative px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_BLOCK}
          variants={stagger}
          className="mb-10 max-w-2xl sm:mb-12"
        >
          <motion.div
            variants={fadeUp}
            className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary"
          >
            Selected Work
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold tracking-tight sm:text-5xl">
            Built to run in the real world.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-muted-foreground">
            Production platforms, systems projects, and tools shipped from problem to deployment.
          </motion.p>
        </motion.div>

        <div className="space-y-6">
          <FlagshipProjectCard
            project={FLAGSHIP_PROJECT}
            onOpenModal={() => setSelectedProject(FLAGSHIP_PROJECT)}
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECTS.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx + 2}
                onOpenModal={() => setSelectedProject(project)}
              />
            ))}
          </div>

          <div className="pt-4">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_BLOCK}
              variants={fadeUp}
              className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
            >
              More Work
            </motion.div>
            <div className="grid gap-5 md:grid-cols-2">
              {MORE_PROJECTS.map((project, idx) => (
                <CompactProjectCard
                  key={project.id}
                  project={project}
                  index={idx + 5}
                  staggerIndex={idx}
                  onOpenModal={() => setSelectedProject(project)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
