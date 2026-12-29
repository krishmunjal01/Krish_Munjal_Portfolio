import { motion } from "framer-motion";
import { CLIENT_WORK } from "@/data/projects";
import { VIEWPORT_BLOCK, cardReveal, fadeUp, stagger } from "@/lib/motion";

export function ClientWork() {
  return (
    <section
      id="clients"
      className="relative border-t border-border bg-card/30 px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_BLOCK}
          variants={stagger}
          className="mb-10 max-w-2xl"
        >
          <motion.div
            variants={fadeUp}
            className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-primary"
          >
            Built for People
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight sm:text-4xl">
            Software built for causes that matter.
          </motion.h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {CLIENT_WORK.map((client, idx) => (
            <motion.article
              key={client.title}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_BLOCK}
              custom={idx}
              variants={cardReveal}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card/55 p-6 transition-colors hover:border-primary/40 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border/60 pb-3">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary-ink">
                    {client.subtitle}
                  </span>
                  <a
                    href={client.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {client.domainLabel}
                  </a>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight">{client.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {client.description}
                </p>
                {client.note && (
                  <p className="mt-2 text-xs font-medium text-primary-ink">{client.note}</p>
                )}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {client.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={client.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  View Website
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
