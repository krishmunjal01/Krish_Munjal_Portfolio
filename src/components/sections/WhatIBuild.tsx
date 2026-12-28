import { motion } from "framer-motion";
import { Layers, Sparkles, Workflow } from "lucide-react";
import { CAPABILITIES, type CapabilityItem } from "@/data/skills";
import { fadeUp, stagger } from "@/lib/motion";

function CapabilityIcon({ icon }: { icon: CapabilityItem["icon"] }) {
  switch (icon) {
    case "sparkles":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "workflow":
      return <Workflow className="h-5 w-5" aria-hidden="true" />;
  }
}

export function WhatIBuild() {
  return (
    <section id="build" className="relative border-y border-border bg-card/40 px-6 py-28 sm:py-32">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={fadeUp} className="mb-14 sm:mb-16">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            What I Build
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Focused on building systems that create real impact.
          </h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="group rounded-2xl border border-border bg-card/80 p-8 backdrop-blur-xl transition-all hover:border-primary/40"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 220, damping: 16 }}
                className="mb-6 grid h-12 w-12 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-transform group-hover:scale-110"
              >
                <CapabilityIcon icon={item.icon} />
              </motion.div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
