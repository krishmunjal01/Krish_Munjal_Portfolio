import { Activity, Check, Cpu, ShieldAlert, Trophy } from "lucide-react";
import {
  CaseStudyCard,
  CaseStudyFooterTakeaway,
  CaseStudyPillList,
  CaseStudyProblemBox,
} from "../CaseStudyUI";

export function NetSenseCaseStudy() {
  return (
    <div className="space-y-10">
      <section className="grid gap-3 rounded-2xl border border-border bg-secondary/40 p-4 sm:grid-cols-3">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">&lt; 15 ms</div>
          <div className="text-[11px] text-muted-foreground">Layer 3 route switching</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">18 / 18</div>
          <div className="text-[11px] text-muted-foreground">Passing unit tests</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">₹75,000</div>
          <div className="text-[11px] text-muted-foreground">1st Prize, Graviton 2026</div>
        </div>
      </section>

      <CaseStudyProblemBox
        intro="Relying on a single internet uplink leaves live calls, streams, and critical workflows vulnerable:"
        causes={[
          "Silent packet loss and latency spikes before a link fully disconnects",
          "Captive portals that look connected locally while blocking real traffic",
          "Manual switching between Ethernet, mobile tethering, and Wi-Fi",
        ]}
        consequencesIntro="Result:"
        consequences={[
          "Frequent drops during demos, exams, and remote sessions",
          "No continuous link-health visibility or automated recovery",
        ]}
      />

      <section className="grid gap-5 md:grid-cols-2">
        <CaseStudyCard
          title={
            <>
              <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
              Multi-WAN Architecture
            </>
          }
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            Software-defined edge gateway integrating Gigabit Ethernet, 5G USB tethering, and Wi-Fi.
            Automatically updates Layer 3 routing when the active uplink degrades, achieving sub-15
            ms route switching in hardware failover testing.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Activity className="h-4 w-4 text-primary" aria-hidden="true" />
              Health Scoring &amp; Anti-Flapping
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Continuously measures latency, jitter, and packet loss</li>
            <li>• Detects captive portals before trusting an interface</li>
            <li>• Hysteresis thresholds prevent rapid back-and-forth flapping</li>
          </ul>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <ShieldAlert className="h-4 w-4 text-primary" aria-hidden="true" />
              Telemetry &amp; Fault Injection
            </>
          }
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            FastAPI + WebSocket dashboard streaming live link health, active routes, and switch
            events, paired with a fault-injection interface to verify failover behavior reliably
            during testing and demos.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Trophy className="h-4 w-4 text-primary" aria-hidden="true" />
              Validation &amp; Recognition
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• 18 passing unit tests covering scoring and switch logic</li>
            <li>• Co-developed team project winning 1st Prize at Graviton 2026</li>
            <li>• Awarded ₹75,000 team prize at CGC University</li>
          </ul>
        </CaseStudyCard>
      </section>

      <section className="rounded-2xl border border-primary/20 bg-primary/5 p-5 text-sm text-muted-foreground">
        <p className="flex items-start gap-2">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <strong className="text-foreground">Technical precision:</strong> Sub-15 ms reflects
            measured Layer 3 route switching during hardware failover testing. Application session
            continuity and public IP persistence are future roadmap goals, not claimed here.
          </span>
        </p>
      </section>

      <CaseStudyPillList
        title="Next Steps"
        items={[
          "Session continuity across WAN switches",
          "Public IP persistence via tunnel bonding",
          "Linux / embedded router deployment target",
        ]}
      />

      <CaseStudyFooterTakeaway
        title="Team Project Note"
        summary="Source repository is currently kept private. Focused on measurable failover engineering rather than theoretical diagrams."
        quote="Built to fail over before you notice."
      />
    </div>
  );
}
