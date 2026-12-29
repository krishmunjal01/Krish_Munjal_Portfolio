import type { Variants } from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_BLOCK = {
  once: true,
  margin: "0px 0px -60px 0px",
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delayIndex = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: typeof delayIndex === "number" ? delayIndex * 0.08 : 0,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.975 },
  show: (delayIndex = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      delay: typeof delayIndex === "number" ? delayIndex * 0.09 : 0,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export const staggerTight: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03 } },
};

export const chipReveal: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: EASE_EDITORIAL },
  },
};

export const timelineLine: Variants = {
  hidden: { scaleY: 0 },
  show: {
    scaleY: 1,
    transition: { duration: 0.85, ease: EASE_EDITORIAL },
  },
};

export const timelineDot: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 360, damping: 22 },
  },
};

export const timelineItem: Variants = {
  hidden: { opacity: 0, x: -12 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
};
