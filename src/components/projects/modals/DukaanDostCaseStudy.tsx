import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { BarChart3, Code2, FileSpreadsheet, KeyRound, ShoppingBag } from "lucide-react";
import Magnetic from "@/components/Magnetic";

const METRICS = [
  { value: "State-Level", label: "OpenAI Buildathon" },
  { value: "2 Modes", label: "Customer + Owner" },
  { value: "3 CSVs", label: "Zero-DB setup" },
  { value: "P&L + Charts", label: "Store insights" },
];

type ModuleBlock = {
  index: string;
  title: string;
  icon: ReactNode;
  points: string[];
};

const MODULES: ModuleBlock[] = [
  {
    index: "01",
    title: "Customer Ordering & Offer Flow",
    icon: <ShoppingBag className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Supports structured multi-item cart flows via simple chat commands like 'order rice 4', 'add', and 'checkout' alongside product lists and active daily deals.",
      "Computes itemized order summaries, applies active discounts (such as 10% off on items), and guides customers through cash or UPI confirmation.",
    ],
  },
  {
    index: "02",
    title: "PIN-Gated Owner Admin Mode",
    icon: <KeyRound className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Switching into admin mode with an owner PIN unlocks inventory and store management commands inside the exact same chat thread.",
      "Lets shopkeepers run restock commands (restock product,qty) and add or remove promotional offers immediately without opening a separate app.",
    ],
  },
  {
    index: "03",
    title: "Sales Charts & Daily P&L",
    icon: <BarChart3 className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Generates today's Revenue, Cost, and Profit breakdown alongside current stock-level checks directly inside chat.",
      "Renders all-time product demand bar charts with Matplotlib so store owners can spot fast-moving staples visually.",
    ],
  },
  {
    index: "04",
    title: "Zero-Setup Pandas & CSV Store",
    icon: <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Backed by a lightweight Python application (app.py) using Pandas over structured CSV files (products.csv, orders.csv, offers.csv).",
      "Eliminates database provisioning or cloud setup overhead so a small shop prototype can run immediately on local hardware.",
    ],
  },
];

const PRINCIPLES = [
  {
    label: "Chat-Native UX",
    detail:
      "Built around messaging patterns small shopkeepers and neighborhood customers already understand without training.",
  },
  {
    label: "Zero-DB Portability",
    detail:
      "Clean CSV persistence via Pandas keeps deployment trivial while isolating catalog, order, and offer state cleanly.",
  },
  {
    label: "OpenAI Buildathon Selection",
    detail:
      "Recognized for state-level selection at the OpenAI Buildathon as a focused workflow prototype for kirana stores.",
  },
];

export function DukaanDostCaseStudy() {
  return (
    <div className="space-y-9">
      <section aria-label="Prototype highlights">
        <div className="grid grid-cols-2 gap-4 border-y border-border/70 py-4 sm:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="sm:text-center">
              <div className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {m.value}
              </div>
              <div className="text-[11px] text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-secondary/35 p-6 md:p-7">
        <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
          Why It Was Built
        </h4>
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Most neighborhood kirana stores still run daily billing and inventory through paper
            notebooks and quick chat messages. Traditional desktop POS software is often too heavy,
            expensive, or rigid for owners managing rapid over-the-counter orders.
          </p>
          <p>
            Dukaan Dost puts both customer ordering and store bookkeeping inside one familiar
            chat-style workflow, pairing multi-item cart totals and offers with instant owner profit
            summaries and restocking commands.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <div className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
            Core Architecture
          </div>
          <h4 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            How Dukaan Dost runs store workflows.
          </h4>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {MODULES.map((mod) => (
            <div key={mod.index} className="rounded-2xl border border-border bg-card/60 p-6">
              <div className="mb-3.5 flex items-center justify-between gap-3 border-b border-border/60 pb-3">
                <h5 className="flex items-center gap-2 font-semibold text-foreground">
                  {mod.icon}
                  <span>{mod.title}</span>
                </h5>
                <span className="font-mono text-[11px] text-muted-foreground">{mod.index}</span>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                {mod.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6 border-t border-border/70 pt-7">
        <div>
          <h4 className="mb-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
            Design Principles
          </h4>
          <div className="grid gap-4 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-card/55 p-4 sm:p-5"
              >
                <div className="mb-1.5 text-sm font-semibold text-foreground">{item.label}</div>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-secondary/35 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="max-w-xl">
            <h4 className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
              Source &amp; Next Steps
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Open-source Python, Pandas, and Matplotlib prototype. Planned evolutions target
              natural-language order parsing alongside a persistent database and web owner
              dashboard.
            </p>
          </div>

          <div className="shrink-0">
            <Magnetic>
              <motion.a
                href="https://github.com/krishmunjal01/Dukaan-Dost"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <Code2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                View Code
              </motion.a>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
