import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

type PillState = {
  left: number;
  width: number;
  visible: boolean;
  animatePosition: boolean;
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [pill, setPill] = useState<PillState>({
    left: 0,
    width: 0,
    visible: false,
    animatePosition: false,
  });
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });
  const scaleX = prefersReducedMotion ? scrollYProgress : smoothProgress;

  useEffect(() => {
    const trackedIds = [...NAV_LINKS.map((l) => l.href), "#contact"] as const;

    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      if (y < 40) {
        setActiveId("");
        return;
      }

      const triggerY = Math.min(240, window.innerHeight * 0.32);
      let current = "";

      for (const selector of trackedIds) {
        const el = document.querySelector(selector);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = selector === "#contact" ? "" : selector;
        }
      }

      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const syncPill = () => {
      if (!activeId) {
        setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const el = linkRefs.current[activeId];
      if (!el) return;
      const left = el.offsetLeft;
      const width = el.offsetWidth;
      setPill((prev) => ({
        left,
        width,
        visible: true,
        animatePosition: prev.visible && prev.width > 0,
      }));
    };

    syncPill();
    window.addEventListener("resize", syncPill, { passive: true });
    return () => window.removeEventListener("resize", syncPill);
  }, [activeId]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const navStagger = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.05,
      },
    },
  };

  const navZone = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : -14 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.5,
        ease: EASE_EDITORIAL,
      },
    },
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 motion-reduce:transition-none",
        scrolled || menuOpen
          ? "border-border bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <motion.nav
        aria-label="Primary navigation"
        initial="hidden"
        animate="show"
        variants={navStagger}
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <motion.div variants={navZone}>
          <Magnetic>
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="group flex items-center gap-2.5"
              aria-label={`${SITE.name} - back to top`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-primary/30 bg-primary/10 font-bold text-primary transition-transform group-hover:scale-105 group-hover:border-primary/60">
                KM
              </span>
              <span className="hidden text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground sm:block">
                {SITE.brand}
              </span>
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          variants={navZone}
          className="relative isolate hidden items-center gap-2 text-sm md:flex"
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              left: pill.left,
              width: pill.width,
              opacity: pill.visible ? 1 : 0,
              scale: pill.visible ? 1 : 0.9,
            }}
            transition={{
              left: {
                duration: prefersReducedMotion || !pill.animatePosition ? 0 : 0.36,
                ease: EASE_EDITORIAL,
              },
              width: {
                duration: prefersReducedMotion || !pill.animatePosition ? 0 : 0.36,
                ease: EASE_EDITORIAL,
              },
              opacity: {
                duration: prefersReducedMotion ? 0 : 0.28,
                ease: EASE_EDITORIAL,
              },
              scale: {
                duration: prefersReducedMotion ? 0 : 0.32,
                ease: EASE_EDITORIAL,
              },
            }}
            className="pointer-events-none absolute inset-y-0 z-0 rounded-full border border-primary/25 bg-primary/10"
          />
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                ref={(el) => {
                  linkRefs.current[link.href] = el;
                }}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative z-10 rounded-full px-3 py-1.5 font-medium transition-colors duration-300 ease-out hover:text-foreground",
                  isActive ? "text-primary-ink" : "text-muted-foreground",
                )}
              >
                {link.label}
              </a>
            );
          })}
        </motion.div>

        <motion.div variants={navZone} className="flex items-center gap-4">
          <a
            href={SITE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hidden items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-primary-ink" aria-hidden="true" />
            Resume
          </a>

          <Magnetic>
            <a
              href="#contact"
              className="hidden rounded-full border border-border bg-transparent px-4 py-2 text-sm font-medium text-foreground transition-all hover:scale-105 hover:border-primary/60 hover:bg-primary/10 sm:inline-flex"
            >
              Let's talk
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:bg-secondary md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.div>
      </motion.nav>

      {!menuOpen && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-primary/60 via-primary to-primary"
        />
      )}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-secondary ${
                    activeId === link.href ? "bg-primary/10 text-primary-ink" : "text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SITE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <FileText className="h-4 w-4 text-primary-ink" aria-hidden="true" />
                Resume
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Let's talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
