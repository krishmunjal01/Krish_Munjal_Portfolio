import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";

type ParsedMetric = {
  prefix: string;
  target: number;
  decimals: number;
  useCommas: boolean;
  suffix: string;
};

function parseMetric(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^\d.-]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  if (/\d/.test(suffix)) return null;

  const target = Number(numStr.replace(/,/g, ""));
  if (!Number.isFinite(target)) return null;

  const decimalPart = numStr.split(".")[1];
  return {
    prefix,
    target,
    decimals: decimalPart ? decimalPart.length : 0,
    useCommas: numStr.includes(","),
    suffix,
  };
}

function formatMetric(value: number, parsed: ParsedMetric): string {
  const fixed = value.toFixed(parsed.decimals);
  if (!parsed.useCommas) {
    return `${parsed.prefix}${fixed}${parsed.suffix}`;
  }
  const [intPart, decPart] = fixed.split(".");
  const withCommas = Number(intPart).toLocaleString("en-US");
  return `${parsed.prefix}${decPart ? `${withCommas}.${decPart}` : withCommas}${parsed.suffix}`;
}

export function CountUpMetric({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    const parsed = parseMetric(value);
    if (!parsed) return;

    const controls = animate(0, parsed.target, {
      duration: 0.85,
      ease: EASE_EDITORIAL,
      onUpdate: (latest) => {
        setDisplay(formatMetric(latest, parsed));
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [inView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={className ? `tabular-nums ${className}` : "tabular-nums"}>
      {display}
    </span>
  );
}
