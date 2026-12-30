import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import type { Project } from "@/data/projects";
import Magnetic from "@/components/Magnetic";
import { VIEWPORT_BLOCK, cardReveal } from "@/lib/motion";

export function CompactProjectCard({
  project,
  index,
  staggerIndex = 0,
  onOpenModal,
}: {
  project: Project;
  index: number;
  staggerIndex?: number;
  onOpenModal: () => void;
}) {
  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_BLOCK}
      custom={staggerIndex}
      variants={cardReveal}
      whileHover={{ y: -3, transition: { type: "spring", stiffness: 300, damping: 24 } }}
      className="group flex flex-col justify-between rounded-2xl border border-border bg-card/65 p-5 backdrop-blur-xl transition-colors hover:border-primary/40 sm:p-6"
    >
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border/60 pb-3">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary-ink">
            {String(index).padStart(2, "0")} · {project.tag}
          </span>
          {project.headerMeta && (
            <span
              className={`font-mono text-[11px] ${
                project.proprietaryLabel ? "font-medium text-emerald-700" : "text-muted-foreground"
              }`}
            >
              {project.headerMeta}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{project.pitch}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <Magnetic>
          <motion.button
            type="button"
            onClick={onOpenModal}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110"
          >
            View Details
          </motion.button>
        </Magnetic>
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <Code2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            View Code
          </a>
        )}
      </div>
    </motion.article>
  );
}
