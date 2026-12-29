import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Code2, Eye, Globe, Layers, Radio } from "lucide-react";
import Magnetic from "@/components/Magnetic";

const METRICS = [
  { value: "12", label: "Simulated buses" },
  { value: "4", label: "Road corridors" },
  { value: "YOLOv8", label: "Hazard detection" },
  { value: "Top 5", label: "Code Yudh 2026" },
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
    title: "Distributed Fleet Telemetry",
    icon: <Radio className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Treats public transit buses as recurring mobile sensing nodes covering major city arteries daily without dedicated inspection fleets.",
      "Streams live coordinates, road events, and bus state over Socket.IO into a FastAPI and Node.js ingestion pipeline.",
    ],
  },
  {
    index: "02",
    title: "YOLOv8 & Cross-Bus Consensus",
    icon: <Eye className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Detects surface defects and road hazards from bus camera feeds via a YOLOv8 inference pipeline.",
      "Correlates detections spatially across overlapping bus trips so isolated false positives are filtered before escalating an incident.",
    ],
  },
  {
    index: "03",
    title: "3D Corridor Digital Twin",
    icon: <Globe className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Built an interactive React 19 interface powered by Deck.gl and MapLibre GL across 4 real road corridors.",
      "Displays 12 moving buses live alongside corridor road-health scores, verified incidents, and spatial history.",
    ],
  },
  {
    index: "04",
    title: "Incident & Repair Prioritization",
    icon: <Layers className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Clusters repeated hazard sightings along the same corridor segment into actionable municipal incidents.",
      "Pairs segment health scores with maintenance guidance so city operators can triage high-severity roads first.",
    ],
  },
];

const VALIDATION_ITEMS = [
  {
    label: "Code Yudh 2026",
    detail:
      "Placed Top 5 among competing teams at Chandigarh University for Bharat Electronics problem statement SIH26124.",
  },
  {
    label: "Simulation Scope",
    detail:
      "Built and demonstrated as a co-developed prototype with 12 buses simulated across 4 real corridors to test ingestion and correlation.",
  },
  {
    label: "Field Deployment Path",
    detail:
      "Next milestones target edge deployment on live transit dashcams, night/rain calibration, and municipal ticketing integration.",
  },
];

export function UrbanEyeCaseStudy() {
  return (
    <div className="space-y-9">
      <section aria-label="Prototype metrics">
        <div className="grid grid-cols-2 gap-4 border-y border-border/70 py-4 sm:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="sm:text-center">
              <div className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {m.value}
              </div>
              <div className="text-[11px] text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>
        <p className="mt-2 font-mono text-[10px] text-muted-foreground sm:text-center">
          Co-developed simulated prototype for BEL (SIH26124).
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-secondary/35 p-6 md:p-7">
        <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
          Why It Was Built
        </h4>
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Dedicated road-survey vehicles are expensive to operate and only cover city corridors
            occasionally, leaving fast-forming potholes and surface hazards unmapped between manual
            inspections while isolated dashcam models suffer from high false positives.
          </p>
          <p>
            Urban Eye models an alternative where everyday city buses act as passive sensing nodes:
            multiple buses crossing the same corridor confirm real defects geospatially and feed a
            live 3D road-health map for maintenance crews.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <div className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
            Core Architecture
          </div>
          <h4 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            How Urban Eye processes road telemetry.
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
            Validation &amp; Scope
          </h4>
          <div className="grid gap-4 md:grid-cols-3">
            {VALIDATION_ITEMS.map((item) => (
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
              Live Prototype &amp; Source
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The interactive 3D simulation and public repository are open to explore, running 12
              simulated buses across 4 mapped road corridors.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Magnetic>
              <motion.a
                href="https://urban-eye-by-n2i.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                View Live App
              </motion.a>
            </Magnetic>
            <a
              href="https://github.com/krishmunjal01/Urban_Eye"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <Code2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              View Code
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
