import { motion } from "framer-motion";
import { CountUpMetric } from "@/components/CountUpMetric";
import { ACIT_PAPER, ONGOING_RESEARCH, PUBLISHED_PATENT } from "@/data/research";
import { VIEWPORT_BLOCK, cardReveal, fadeUp, stagger } from "@/lib/motion";

export function Research() {
  return (
    <section
      id="research"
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
            Research &amp; Patents
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight sm:text-4xl">
            Applied research &amp; inventions.
          </motion.h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.article
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_BLOCK}
            custom={0}
            variants={cardReveal}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card/85 p-6 shadow-[var(--shadow-card)] sm:p-7"
          >
            <div>
              <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary-ink">
                {ACIT_PAPER.status}
              </span>
              <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight">
                {ACIT_PAPER.title}
              </h3>
              <p className="mt-2 text-xs font-medium text-foreground/80">
                {ACIT_PAPER.venue} · {ACIT_PAPER.date}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {ACIT_PAPER.summary}
              </p>
            </div>

            <div className="mt-6">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-background/60 p-4 sm:grid-cols-4">
                {ACIT_PAPER.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-base font-bold tracking-tight text-foreground">
                      <CountUpMetric value={m.value} />
                    </div>
                    <div className="text-[10px] text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>
              <p className="mt-2 font-mono text-[10px] text-muted-foreground">{ACIT_PAPER.note}</p>
            </div>
          </motion.article>

          <motion.article
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_BLOCK}
            custom={1}
            variants={cardReveal}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card/85 p-6 shadow-[var(--shadow-card)] sm:p-7"
          >
            <div>
              <span className="inline-block rounded-full border border-border bg-secondary/70 px-3 py-0.5 text-xs font-medium text-muted-foreground">
                {PUBLISHED_PATENT.status}
              </span>
              <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight">
                {PUBLISHED_PATENT.title}
              </h3>
              <p className="mt-2 text-xs font-medium text-foreground/80">{PUBLISHED_PATENT.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {PUBLISHED_PATENT.summary}
              </p>
            </div>

            <p className="mt-6 border-t border-border/70 pt-4 font-mono text-[10px] text-muted-foreground">
              {PUBLISHED_PATENT.note}
            </p>
          </motion.article>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_BLOCK}
          variants={stagger}
          className="mt-10 border-t border-border pt-7"
        >
          <motion.div
            variants={fadeUp}
            className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
          >
            Currently Exploring
          </motion.div>
          <div className="grid gap-5 md:grid-cols-3">
            {ONGOING_RESEARCH.map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="space-y-1">
                <div className="text-sm font-semibold text-foreground">{item.title}</div>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
                <p className="font-mono text-[10px] font-medium text-primary-ink">{item.status}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
