import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { OTHER_WORK } from "@/data/projects";
import { fadeUp, stagger } from "@/lib/motion";

export function OtherWork() {
  return (
    <section id="other" className="relative px-6 py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={fadeUp} className="mb-10 max-w-2xl">
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Where It Started
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground/90 sm:text-3xl">
            Early Freelance Work.
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {OTHER_WORK.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-xl transition-all hover:border-primary/35"
            >
              <span className="rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {project.tag}
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{project.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="text-foreground/85">{project.solution}</span> {project.problem}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                {project.impact.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-primary/70" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:premium-shadow"
              >
                View Website
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
