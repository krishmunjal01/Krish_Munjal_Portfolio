import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import { EXPERIENCE } from "@/data/experience";
import { ACHIEVEMENTS, CERTIFICATIONS } from "@/data/achievements";
import {
  VIEWPORT_BLOCK,
  cardReveal,
  fadeUp,
  stagger,
  timelineDot,
  timelineItem,
  timelineLine,
} from "@/lib/motion";

export function ExperienceRecognition() {
  return (
    <section
      id="experience"
      className="relative border-t border-border bg-background px-6 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_BLOCK}
            variants={stagger}
            className="mb-9"
          >
            <motion.div
              variants={fadeUp}
              className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-primary"
            >
              Experience
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight sm:text-4xl">
              Leadership &amp; delivery.
            </motion.h2>
          </motion.div>

          <div className="relative ml-2 space-y-8 pl-6">
            <motion.span
              aria-hidden="true"
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_BLOCK}
              variants={timelineLine}
              className="absolute inset-y-0 left-0 w-px origin-top bg-border"
            />
            {EXPERIENCE.map((item) => {
              const isCurrent = item.period.includes("Present");
              return (
                <motion.div
                  key={`${item.role}-${item.org}`}
                  initial="hidden"
                  whileInView="show"
                  viewport={VIEWPORT_BLOCK}
                  variants={stagger}
                  className="relative"
                >
                  <motion.span
                    aria-hidden="true"
                    variants={timelineDot}
                    className={
                      isCurrent
                        ? "absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary ring-4 ring-primary/15"
                        : "absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background"
                    }
                  />
                  <motion.div variants={timelineItem}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-lg font-bold tracking-tight text-foreground">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-foreground/80">
                      {item.org}
                      {item.meta ? ` · ${item.meta}` : ""}
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div id="recognition">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_BLOCK}
            variants={stagger}
            className="mb-9"
          >
            <motion.div
              variants={fadeUp}
              className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-primary"
            >
              Recognition
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight sm:text-4xl">
              Honors &amp; awards.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_BLOCK}
            variants={stagger}
            className="divide-y divide-border border-t border-border"
          >
            {ACHIEVEMENTS.map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="text-base font-semibold tracking-tight text-foreground">
                    {item.title}
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{item.date}</span>
                </div>
                <div className="mt-0.5 text-sm text-muted-foreground">{item.detail}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-6xl border-t border-border pt-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_BLOCK}
          variants={stagger}
          className="mb-6"
        >
          <motion.div
            variants={fadeUp}
            className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-primary"
          >
            Certifications
          </motion.div>
          <motion.h3 variants={fadeUp} className="text-2xl font-bold tracking-tight">
            Verified cloud &amp; AI credentials.
          </motion.h3>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.title}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_BLOCK}
              custom={idx}
              variants={cardReveal}
              whileHover={{ y: -2, transition: { type: "spring", stiffness: 300, damping: 24 } }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card/85 p-5 shadow-[var(--shadow-card)] transition-colors hover:border-primary/40 sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border/60 pb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary-ink">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.issuer}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">{cert.date}</span>
                </div>
                <h4 className="mt-3.5 text-lg font-bold tracking-tight text-foreground">
                  {cert.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{cert.scope}</p>
              </div>

              <div className="mt-5">
                <Magnetic>
                  <motion.a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    Verify Credential
                  </motion.a>
                </Magnetic>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
