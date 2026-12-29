import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { ContactModal } from "@/components/ContactModal";
import Magnetic from "@/components/Magnetic";
import { SITE } from "@/lib/constants";
import { VIEWPORT_BLOCK, cardReveal, fadeUp, stagger } from "@/lib/motion";

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-border px-6 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-background" />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_BLOCK}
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
          variants={cardReveal}
          className="text-balance text-5xl font-bold tracking-tight sm:text-6xl"
        >
          Let's build something <span className="font-serif italic text-primary">impactful</span>{" "}
          together.
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          I'm a Computer Science Engineering student at Chandigarh University, open to software
          engineering internships, full-stack products, and applied research collaborations. Have an
          idea or problem worth solving? Let's talk.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <ContactModal>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground premium-shadow transition-all duration-300 hover:brightness-110"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Me an Email
              </motion.button>
            </ContactModal>
          </Magnetic>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border" />
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border" />
          <ContactModal>
            <button
              type="button"
              className="link-underline transition-colors hover:text-foreground"
            >
              Email
            </button>
          </ContactModal>
        </motion.div>
      </motion.div>
    </section>
  );
}
