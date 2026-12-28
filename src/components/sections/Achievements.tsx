import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/achievements";
import { EASE_EDITORIAL, fadeUp, stagger } from "@/lib/motion";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-border bg-card/40 px-6 py-28 sm:py-32"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={fadeUp} className="mb-14 max-w-2xl sm:mb-16">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            Recognition
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Achievements & experience.
          </h2>
        </motion.div>
        <div className="flex max-w-3xl flex-col gap-4">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: EASE_EDITORIAL }}
              whileHover={{ scale: 1.01, x: 4 }}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card/75 p-5 backdrop-blur-xl transition-[border-color,background-color] hover:border-primary/45 hover:bg-card"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-secondary/70 font-mono text-xs font-medium text-primary transition-all group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <div className="font-semibold text-foreground">{item.title}</div>
                <div className="text-sm text-muted-foreground">{item.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
