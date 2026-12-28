import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/skills";
import { EASE_EDITORIAL, fadeUp, stagger } from "@/lib/motion";

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28 sm:py-32">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={fadeUp} className="mb-14 max-w-2xl sm:mb-16">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            Toolkit
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Built with sharp tools.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Core technologies I use to design, build, and ship products.
          </p>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <motion.div
              key={group.label}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-border bg-card/80 p-8 backdrop-blur-xl transition-all hover:border-primary/40"
            >
              <div className="mb-6 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {group.label}
              </div>
              <motion.ul
                className="space-y-3"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
                }}
              >
                {group.items.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.35, ease: EASE_EDITORIAL },
                      },
                    }}
                    className="group/item flex items-center justify-between border-b border-border/60 pb-3 text-foreground transition-colors last:border-0 last:pb-0 hover:text-primary"
                  >
                    <span className="font-medium">{skill}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary transition-transform group-hover/item:scale-150" />
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
