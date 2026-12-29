import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { CountUpMetric } from "@/components/CountUpMetric";
import Magnetic from "@/components/Magnetic";
import { VIEWPORT_BLOCK, cardReveal } from "@/lib/motion";
import { ProjectPreviewFrame } from "./ProjectPreviewFrame";

const FLAGSHIP_STATS = [
  { value: "1,559", label: "Active accounts" },
  { value: "880+", label: "Attendees" },
  { value: "500+", label: "Certificates" },
  { value: "12", label: "Access roles" },
];

export function FlagshipProjectCard({
  project,
  onOpenModal,
}: {
  project: Project;
  onOpenModal: () => void;
}) {
  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_BLOCK}
      variants={cardReveal}
      className="group relative overflow-hidden rounded-3xl border border-border bg-card/85 p-6 shadow-[var(--shadow-card)] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-primary/45 hover:shadow-[0_24px_60px_-28px_color-mix(in_oklab,var(--primary)_40%,transparent)] sm:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:items-start lg:gap-10">
        <div className="flex flex-col">
          <button
            type="button"
            onClick={onOpenModal}
            aria-label={`Open ${project.title} case study`}
            className="block w-full text-left"
          >
            {project.thumbnail ? (
              <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-secondary/40 shadow-sm">
                <img
                  src={project.thumbnail}
                  alt={project.thumbnailAlt ?? project.title}
                  width={1722}
                  height={921}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            ) : project.previewMotif ? (
              <ProjectPreviewFrame motif={project.previewMotif} compact />
            ) : null}
          </button>

          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-border bg-background/60 p-4 sm:p-5">
            {FLAGSHIP_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  <CountUpMetric value={stat.value} />
                </div>
                <div className="text-[11px] text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="mt-2 font-mono text-[10px] text-muted-foreground">
            Platform metrics as of Dec 24, 2026
          </p>
        </div>

        <div className="flex flex-col">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border/60 pb-3.5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
              01 · {project.tag}
            </span>
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                ieeecusb.in
              </a>
            )}
          </div>

          <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{project.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.pitch}
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
              <span>
                Replaced fragmented forms, spreadsheets, and chats with one SSR platform bridging
                public outreach and executive operations.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
              <span>
                Secured multi-tier branch administration with server-side RBAC guards, PostgreSQL
                row-level policies, multi-stage approvals, and audit trails.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
              <span>
                Engineered end-to-end event and certification pipelines alongside indexed database
                search and an SOP assistant built with pgvector and Groq.
              </span>
            </li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveLink && (
              <Magnetic>
                <motion.a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center rounded-full border border-border bg-card/60 px-6 py-2.5 text-xs font-semibold text-foreground transition-all hover:bg-secondary sm:text-sm"
                >
                  View Project
                </motion.a>
              </Magnetic>
            )}
            <Magnetic>
              <motion.button
                type="button"
                onClick={onOpenModal}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full bg-primary px-7 py-2.5 text-center text-xs font-semibold text-primary-foreground transition-all hover:brightness-110 hover:premium-shadow sm:text-sm"
              >
                View Details
              </motion.button>
            </Magnetic>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
