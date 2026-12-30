import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/skills";
import { VIEWPORT_BLOCK, chipReveal, fadeUp, stagger, staggerTight } from "@/lib/motion";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-border bg-background px-6 py-20 sm:py-24"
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
            Technical Toolkit
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tools I build and ship with.
          </motion.h2>
        </motion.div>

        <div className="divide-y divide-border border-y border-border">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.label}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_BLOCK}
              variants={staggerTight}
              className="grid gap-3 py-5 sm:grid-cols-[230px_1fr] sm:items-baseline sm:gap-8"
            >
              <motion.div
                variants={fadeUp}
                className="font-mono text-xs uppercase tracking-[0.16em] text-foreground/85"
              >
                <span className="mr-2.5 text-primary-ink">{String(idx + 1).padStart(2, "0")}</span>
                {group.label}
              </motion.div>
              <motion.div
                variants={staggerTight}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5"
              >
                {group.items.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    variants={chipReveal}
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-foreground/90 transition-colors hover:text-primary-ink sm:text-[15px]"
                  >
                    <span>{skill}</span>
                    {skillIdx < group.items.length - 1 && (
                      <span aria-hidden="true" className="select-none text-muted-foreground/45">
                        ·
                      </span>
                    )}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
