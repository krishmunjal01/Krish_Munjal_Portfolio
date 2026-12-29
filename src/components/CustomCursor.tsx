import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CURSOR_SIZE = 12;

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTextField, setIsTextField] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothOptions = { damping: 22, stiffness: 320, mass: 0.45 };
  const smoothX = useSpring(mouseX, smoothOptions);
  const smoothY = useSpring(mouseY, smoothOptions);

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }

    const style = document.createElement("style");
    style.dataset.customCursor = "true";
    style.textContent = `
      body { cursor: none; }
      a, button, [role="button"] { cursor: none !important; }
      input, textarea, select, [contenteditable="true"] { cursor: text !important; }
      .cursor-zoom-in { cursor: zoom-in !important; }
    `;
    document.head.appendChild(style);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - CURSOR_SIZE / 2);
      mouseY.set(e.clientY - CURSOR_SIZE / 2);
      if (!visible) setVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const inInput = Boolean(
        target.closest('input, textarea, select, [contenteditable="true"], .cursor-zoom-in'),
      );
      setIsTextField(inInput);
      setIsHovered(
        !inInput && Boolean(target.closest('a, button, [role="button"], .magnetic-btn')),
      );
    };

    const handleMouseLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      style.remove();
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const isVisible = visible && !isTextField;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        left: smoothX,
        top: smoothY,
        width: CURSOR_SIZE,
        height: CURSOR_SIZE,
      }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isHovered ? 3.5 : 1,
        backgroundColor: isHovered ? "transparent" : "var(--primary)",
        borderWidth: isHovered ? 0.45 : 0,
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="pointer-events-none fixed z-[9999] rounded-full border-solid border-primary"
    />
  );
}
