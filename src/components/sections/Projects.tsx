import { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { fadeUp, stagger } from "@/lib/motion";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="relative px-6 py-28 sm:py-32">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={fadeUp} className="mb-14 max-w-2xl sm:mb-16">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            Featured Work
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Products, not just projects.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Three things I've built end-to-end, from operational problem to deployed system.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenModal={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </motion.div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
