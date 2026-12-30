import type { ReactNode } from "react";
import { FileSpreadsheet, Lock, Mail, Rocket, SlidersHorizontal } from "lucide-react";

const METRICS = [
  { value: "500+", label: "Certificates sent" },
  { value: ".xlsx", label: "Batch sheet import" },
  { value: "X / Y %", label: "Saved field layout" },
  { value: "Private", label: "Per-recipient mail" },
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
    title: "Visual Coordinate Calibration",
    icon: <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Upload any PNG or JPG event certificate template and calibrate exact Name and UID horizontal/vertical percentages and font scale in a live preview.",
      "Saves template coordinates per event so every generated batch stays aligned cleanly without re-adjusting fields manually.",
    ],
  },
  {
    index: "02",
    title: "Excel Ingestion & Batch Rendering",
    icon: <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Imports participant spreadsheets containing Name, UID, and Email columns and renders personalized certificates across the full roster.",
      "Built across React, TypeScript, Node.js, and Python so template layout happens in the browser while batch generation runs reliably server-side.",
    ],
  },
  {
    index: "03",
    title: "Manual Review Before Dispatch",
    icon: <Rocket className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Long names, extra initials, and spreadsheet typos often break blind scripts. Every generated batch supports fast record-by-record review and fine-tuning.",
      "Organizers confirm alignment and spelling before anything leaves as a ZIP export or automated email.",
    ],
  },
  {
    index: "04",
    title: "Individual Emailing & CUSB Integration",
    icon: <Mail className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Supports custom email subjects and message bodies with {name} and {event_name} template variables, sending each attendee strictly their own certificate file.",
      "Integrated directly into the IEEE CUSB Digital Operations Platform, delivering 500+ certificates across branch events.",
    ],
  },
];

const SAFEGUARDS = [
  {
    label: "Saved Reusable Layouts",
    detail:
      "Once calibrated per template, percentage-based X/Y coordinates handle uneven name lengths consistently across batches.",
  },
  {
    label: "Zero Shared Bulk PDFs",
    detail:
      "Participants receive only their individual certificate over email instead of hunting through a shared folder or giant multi-page PDF.",
  },
  {
    label: "Built Into Live Branch Ops",
    detail:
      "Moved from a standalone event utility into the IEEE CUSB portal, eliminating hours of manual volunteer post-event work.",
  },
];

export function CertifyAICaseStudy() {
  return (
    <div className="space-y-9">
      <section aria-label="Automation metrics">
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
      </section>

      <section className="rounded-2xl border border-border bg-secondary/35 p-6 md:p-7">
        <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
          Why It Was Built
        </h4>
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            After college events finish, organizing teams often spend hours editing certificate
            names one by one in design tools, exporting bloated combined PDFs, and attaching files
            manually to individual emails, frequently leaving typos, misaligned UIDs, and weeks of
            delay.
          </p>
          <p>
            CertifyAI automates template rendering, spreadsheet mapping, human review, and private
            dispatch in one pipeline, built to take a multi-hour volunteer chore down to minutes.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <div className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
            Core Architecture
          </div>
          <h4 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            How CertifyAI runs certificate batches.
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
            Operational Safeguards
          </h4>
          <div className="grid gap-4 md:grid-cols-3">
            {SAFEGUARDS.map((item) => (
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
            Access &amp; Evolution
          </h4>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Operates privately as an internal IEEE CIS CUSB tool integrated directly into the branch
            operations portal. Planned additions cover QR-based public verification and delivery
            retry tracking for bounced attendee addresses.
          </p>
        </div>
      </section>
    </div>
  );
}
