import { motion } from "framer-motion";
import { Code2, Lock } from "lucide-react";
import type { Project } from "@/data/projects";
import Magnetic from "@/components/Magnetic";
import { EASE_EDITORIAL, VIEWPORT_BLOCK, cardReveal } from "@/lib/motion";
import { ProjectPreviewFrame } from "./ProjectPreviewFrame";

export function ProjectCard({
  project,
  index,
  onOpenModal,
}: {
  project: Project;
  index: number;
  onOpenModal: () => void;
}) {
  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_BLOCK}
      custom={Math.max(0, index - 2)}
      variants={cardReveal}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 24 } }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/80 p-6 shadow-[var(--shadow-card)] backdrop-blur-xl transition-[border-color,box-shadow,transform] duration-300 hover:border-primary/45 hover:shadow-[0_24px_60px_-28px_color-mix(in_oklab,var(--primary)_40%,transparent)] sm:p-7"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex flex-1 flex-col">
        <button
          type="button"
          onClick={onOpenModal}
          aria-label={`Open ${project.title} case study`}
          className="relative mb-6 block w-full text-left"
        >
          {project.thumbnail ? (
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-secondary/40">
              <img
                src={project.thumbnail}
                alt={project.thumbnailAlt ?? project.title}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ) : project.previewMotif ? (
            <ProjectPreviewFrame motif={project.previewMotif} />
          ) : null}
        </button>

        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border/60 pb-3">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary-ink">
            {String(index).padStart(2, "0")} · {project.tag}
          </span>
          {project.headerMeta && (
            <span className="font-mono text-[11px] text-muted-foreground">
              {project.headerMeta}
            </span>
          )}
        </div>

        <h3 className="mt-5 text-2xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{project.pitch}</p>

        <div className="mt-5 flex-1 space-y-3 text-sm">
          {project.problem && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-ink">
                Problem
              </div>
              <p className="mt-1 text-muted-foreground">{project.problem}</p>
            </div>
          )}
          {project.solution && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-ink">
                Solution
              </div>
              <p className="mt-1 text-muted-foreground">{project.solution}</p>
            </div>
          )}
          {project.impact && project.impact.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-ink">
                Impact
              </div>
              <ul className="mt-2 space-y-1.5">
                {project.impact.map((it) => (
                  <li key={it.text} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>
                      {it.highlight && (
                        <strong className="font-semibold text-foreground">{it.highlight} </strong>
                      )}
                      {it.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <motion.div
          className="mt-5 flex flex-wrap gap-1.5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.03, delayChildren: 0.08 } },
          }}
        >
          {project.tech.map((t) => (
            <motion.span
              key={t}
              variants={{
                hidden: { opacity: 0, y: 6 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3, ease: EASE_EDITORIAL },
                },
              }}
              className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors group-hover:border-primary/30"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            {project.proprietaryLabel ? (
              <div className="col-span-2 flex cursor-default items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-[11px] font-medium text-emerald-500 sm:text-xs">
                🔒 {project.proprietaryLabel}
              </div>
            ) : project.privateRepoLabel && !project.liveLink ? (
              <div className="col-span-2 flex h-[38px] items-center justify-center gap-2 font-mono text-[11px] text-muted-foreground">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.privateRepoLabel}</span>
              </div>
            ) : (
              <>
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center rounded-full border border-border bg-card/60 px-4 py-2.5 text-[11px] font-semibold text-foreground transition-all hover:bg-secondary sm:text-xs"
                  >
                    View Project
                  </a>
                ) : (
                  <div className="flex cursor-not-allowed items-center justify-center rounded-full border border-border/40 bg-card/20 px-4 py-2.5 text-[11px] font-medium text-muted-foreground opacity-50 sm:text-xs">
                    No Live Demo
                  </div>
                )}

                {project.githubLink ? (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card/60 px-4 py-2.5 text-[11px] font-semibold text-foreground transition-all hover:bg-secondary sm:text-xs"
                  >
                    <Code2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    View Code
                  </a>
                ) : (
                  <div className="flex cursor-not-allowed items-center justify-center rounded-full border border-border/40 bg-card/20 px-4 py-2.5 text-[11px] font-medium text-muted-foreground opacity-50 sm:text-xs">
                    Private Repo
                  </div>
                )}
              </>
            )}
          </div>

          <Magnetic className="block w-full">
            <motion.button
              type="button"
              onClick={onOpenModal}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full rounded-full bg-primary py-3 text-center text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:premium-shadow"
            >
              View Details
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </motion.article>
  );
}
