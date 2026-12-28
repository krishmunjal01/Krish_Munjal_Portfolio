import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import { EASE_EDITORIAL, fadeUp, stagger } from "@/lib/motion";

const TYPING_WORDS = ["AI-powered systems", "automation workflows", "SaaS products"];

function TypingRotator() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(TYPING_WORDS[0]);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const word = TYPING_WORDS[wordIndex];
    if (!deleting && text === word) {
      const t = window.setTimeout(() => setDeleting(true), 1700);
      return () => window.clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % TYPING_WORDS.length);
      return;
    }
    const delay = deleting ? 38 : 72;
    const t = window.setTimeout(() => {
      setText((cur) => (deleting ? word.slice(0, cur.length - 1) : word.slice(0, cur.length + 1)));
    }, delay);
    return () => window.clearTimeout(t);
  }, [text, deleting, wordIndex, reducedMotion]);

  if (reducedMotion) {
    return <span className="font-medium text-primary">AI-powered systems</span>;
  }

  return (
    <>
      <span className="sr-only">AI-powered systems, automation workflows, and SaaS products</span>
      <span
        aria-hidden="true"
        className="relative inline-flex items-baseline font-medium text-primary"
      >
        <span>{text}</span>
        <span className="ml-0.5 inline-block h-[0.88em] w-[2px] translate-y-[2px] bg-primary animate-caret motion-reduce:animate-none" />
      </span>
    </>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 800], [0, 120]);
  const yImage = useTransform(scrollY, [0, 800], [0, -80]);
  const yBg = useTransform(scrollY, [0, 1000], [0, 180]);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] items-center overflow-hidden px-6 pb-16 pt-24"
    >
      <div className="absolute inset-0 bg-background" />
      <motion.div
        style={{ y: yBg }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
      />
      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger}
        className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16"
      >
        <motion.div style={{ y: yText }} className="order-2 text-center lg:order-1 lg:text-left">
          <motion.h1
            variants={fadeUp}
            className="text-balance text-5xl font-black leading-[1.02] tracking-tight text-foreground sm:text-7xl md:text-8xl"
          >
            <motion.span
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="inline-block cursor-default"
            >
              Krish <span className="font-serif italic tracking-normal text-primary">Munjal</span>
            </motion.span>
          </motion.h1>

          <motion.h2
            variants={fadeUp}
            className="mx-auto mt-5 min-h-[2.6em] max-w-3xl text-balance text-2xl font-semibold leading-tight text-foreground/95 sm:text-3xl md:text-4xl lg:mx-0"
          >
            I build <TypingRotator /> that replace manual work with automation.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-3 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg lg:mx-0"
          >
            Focused on building real-world SaaS products, AI tools, and automation systems used in
            practical environments.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Magnetic>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                href="#work"
                className="group relative inline-flex items-center overflow-hidden rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground premium-shadow transition-all duration-300 hover:brightness-110"
              >
                View My Work
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </motion.a>
            </Magnetic>
            <Magnetic>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                href="#contact"
                className="inline-flex items-center rounded-full border border-border bg-transparent px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/60 hover:bg-primary/10"
              >
                Let's Build Something
              </motion.a>
            </Magnetic>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm lg:justify-start"
          >
            <span className="text-foreground/85">Oracle Certified</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary/70" />
            <span className="text-foreground/85">3 Real-world Products</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary/70" />
            <span className="text-foreground/85">IEEE CIS Core Team</span>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yImage }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL, delay: 0.15 }}
          className="group relative order-1 mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:order-2 lg:max-w-none"
        >
          <motion.div
            initial={{ rotate: -2 }}
            whileHover={{ scale: 1.02, rotate: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="relative overflow-hidden rounded-[1.5rem] border border-border/60 bg-card shadow-[0_24px_50px_-12px_rgba(0,0,0,0.16)] transition-shadow duration-500 hover:shadow-[0_32px_60px_-15px_rgba(0,0,0,0.22)]"
          >
            {imgFailed ? (
              <div className="grid aspect-[4/5] w-full place-items-center bg-secondary/70">
                <span className="font-serif text-7xl italic text-primary">KM</span>
              </div>
            ) : (
              <img
                src="/krish-converted.jpg"
                alt="Portrait of Krish Munjal"
                width={480}
                height={640}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
                onError={() => setImgFailed(true)}
              />
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
