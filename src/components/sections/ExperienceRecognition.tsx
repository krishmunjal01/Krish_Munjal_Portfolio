import { motion } from "framer-motion";
import { EXPERIENCE } from "@/data/experience";
import { ACHIEVEMENTS } from "@/data/achievements";
import {
  VIEWPORT_BLOCK,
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
            {EXPERIENCE.map((item) => (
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
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary"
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
            ))}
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
              Awards &amp; certs.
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
              <motion.div
                key={item.title}
                variants={fadeUp}
                className={`py-4 ${item.tier === "supporting" ? "opacity-80" : ""}`}
              >
                <div
                  className={`font-semibold tracking-tight ${
                    item.tier === "supporting"
                      ? "text-sm text-foreground/85"
                      : "text-base text-foreground"
                  }`}
                >
                  {item.title}
                </div>
                <div className="mt-0.5 text-sm text-muted-foreground">{item.detail}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
