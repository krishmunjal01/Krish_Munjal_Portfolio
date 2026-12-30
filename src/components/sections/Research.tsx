import { motion } from "framer-motion";
import { ACIT_PAPER, PUBLISHED_PATENT } from "@/data/research";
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
            whileHover={{ y: -3, transition: { type: "spring", stiffness: 300, damping: 24 } }}
            className="flex flex-col rounded-2xl border border-border bg-card/85 p-6 shadow-[var(--shadow-card)] transition-colors hover:border-primary/40 sm:p-7"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border/60 pb-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary-ink">
                  {ACIT_PAPER.eyebrow}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {ACIT_PAPER.headerRight}
                </span>
              </div>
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

            <ul className="mt-5 space-y-2 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {ACIT_PAPER.highlights.map((item) => (
                <li key={item.lead} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/75"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-foreground">{item.lead}</strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_BLOCK}
            custom={1}
            variants={cardReveal}
            whileHover={{ y: -3, transition: { type: "spring", stiffness: 300, damping: 24 } }}
            className="flex flex-col rounded-2xl border border-border bg-card/85 p-6 shadow-[var(--shadow-card)] transition-colors hover:border-primary/40 sm:p-7"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border/60 pb-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary-ink">
                  {PUBLISHED_PATENT.eyebrow}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight">
                {PUBLISHED_PATENT.title}
              </h3>
              <p className="mt-2 text-xs font-medium text-foreground/80">{PUBLISHED_PATENT.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {PUBLISHED_PATENT.summary}
              </p>
            </div>

            <ul className="mt-5 space-y-2 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {PUBLISHED_PATENT.highlights.map((item) => (
                <li key={item.lead} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/75"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-foreground">{item.lead}</strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
