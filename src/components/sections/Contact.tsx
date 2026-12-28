import { motion } from "framer-motion";
import { ContactModal } from "@/components/ContactModal";
import { SITE } from "@/lib/constants";
import { EASE_EDITORIAL, fadeUp, stagger } from "@/lib/motion";

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="pointer-events-none absolute inset-0 bg-background" />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={stagger}
        className="relative mx-auto max-w-3xl text-center"
      >
        <motion.div
          variants={fadeUp}
          className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary"
        >
          Contact
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="text-balance text-5xl font-bold tracking-tight sm:text-6xl"
        >
          Let's build something <span className="font-serif italic text-primary">impactful</span>{" "}
          together.
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          I'm a software engineer based in India, currently studying at Chandigarh University. I'm
          actively looking for internships and roles where I can build AI automation and real-world
          products. Have an idea or a problem worth solving? Let's talk.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <ContactModal>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground premium-shadow transition-all duration-300 hover:brightness-110"
            >
              Send Me an Email
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </motion.button>
          </ContactModal>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub ↗
          </a>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border" />
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn ↗
          </a>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border" />
          <ContactModal>
            <button type="button" className="transition-colors hover:text-foreground">
              Email ↗
            </button>
          </ContactModal>
        </motion.div>
      </motion.div>
    </section>
  );
}
