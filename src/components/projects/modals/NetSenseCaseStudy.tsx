import type { ReactNode } from "react";
import { Activity, Cpu, Lock, Network, ShieldAlert } from "lucide-react";

const METRICS = [
  { value: "< 15 ms", label: "L3 route switching" },
  { value: "3", label: "WAN uplinks" },
  { value: "18 / 18", label: "Passing tests" },
  { value: "₹75,000", label: "Graviton 1st prize" },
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
    title: "Multi-WAN Interface Control",
    icon: <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Unites Gigabit Ethernet, 5G USB tethering, and Wi-Fi behind one software-defined routing gateway.",
      "Updates Windows Layer 3 routing tables via PowerShell automation, achieving sub-15 ms route switching in hardware failover testing.",
    ],
  },
  {
    index: "02",
    title: "Health Scoring & Captive Detection",
    icon: <Activity className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Probes uplinks continuously across latency, jitter, and packet loss rather than waiting for full link disconnect.",
      "Verifies real internet reachability to catch captive portals that look connected locally while silently dropping traffic.",
    ],
  },
  {
    index: "03",
    title: "Hysteresis & Anti-Flapping",
    icon: <Network className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Applies score delta thresholds and hold-down timers before triggering a route switch during brief jitter bursts.",
      "Prevents rapid ping-ponging between borderline wireless and cellular connections.",
    ],
  },
  {
    index: "04",
    title: "WebSocket Telemetry & Fault Injection",
    icon: <ShieldAlert className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "FastAPI backend streams live per-interface health scores, active route state, and switch events over WebSockets.",
      "Built-in fault injection triggers controlled degradation to validate recovery behavior repeatably during demos and testing.",
    ],
  },
];

const VALIDATION_ITEMS = [
  {
    label: "Test Suite & Verification",
    detail:
      "Validated with 18 passing unit tests covering health-scoring formulas, hysteresis guards, and route decision logic.",
  },
  {
    label: "Graviton 2026 Recognition",
    detail:
      "Awarded 1st Prize and ₹75,000 team prize at Graviton 2026 (CGC University) for live hardware failover execution.",
  },
  {
    label: "Measurement Scope",
    detail:
      "Sub-15 ms reflects measured Layer 3 route switching; transport session continuity and tunnel-bonded IP persistence are next steps.",
  },
];

export function NetSenseCaseStudy() {
  return (
    <div className="space-y-9">
      <section aria-label="Performance metrics">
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
          Measured during hardware failover testing at Graviton 2026.
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-secondary/35 p-6 md:p-7">
        <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
          Why It Was Built
        </h4>
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Default OS network managers only switch uplinks after an interface drops completely. In
            practice, calls, streams, and remote sessions break long before disconnection through
            packet loss spikes, Wi-Fi brownouts, or captive portals that appear online locally.
          </p>
          <p>
            NetSense replaces passive single-link fallback with active probe scoring and fast Layer
            3 route updates across Ethernet, 5G USB tethering, and Wi-Fi before degradation turns
            into a dropped session.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <div className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
            Core Architecture
          </div>
          <h4 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            How NetSense handles failover.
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

        <div className="rounded-2xl border border-border bg-secondary/35 p-5 sm:p-6">
          <h4 className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Team &amp; Access
          </h4>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Co-developed as a team hackathon engineering build focused on reproducible Windows
            networking failover rather than theoretical diagrams. Source repository is kept private;
            planned follow-on work targets Linux/embedded router targets and tunnel-bonded session
            persistence.
          </p>
        </div>
      </section>
    </div>
  );
}
