import { Check, Lock, Rocket, Settings2, TrendingUp } from "lucide-react";
import {
  CaseStudyCard,
  CaseStudyDot,
  CaseStudyFooterTakeaway,
  CaseStudyPillList,
  CaseStudyProblemBox,
} from "../CaseStudyUI";

export function CertifyAICaseStudy() {
  return (
    <div className="space-y-12">
      <CaseStudyProblemBox
        eyebrow="Problem Context (Operational Gap)"
        intro="In most academic and professional events:"
        causes={[
          "Certificates are created manually in design tools",
          "Names are edited individually (or exported into one massive PDF participants must search)",
          "Distribution is handled one-by-one over email",
        ]}
        consequencesIntro="This leads to:"
        consequences={[
          "High repetitive manual effort",
          "Frequent spelling, formatting, and duplicate-entry errors",
          "Delays in post-event certificate delivery",
          "Poor scalability as participant counts grow",
        ]}
      />

      <section>
        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          System Approach & Architecture
        </h4>
        <p className="mb-6 text-base leading-relaxed text-muted-foreground">
          CertifyAI replaces that fragmented process with a{" "}
          <strong>structured automation pipeline</strong> where clean participant CSV input triggers
          batch generation and automated delivery across four modular stages:
        </p>
        <div className="grid gap-3 md:grid-cols-4">
          {[
            "1. Input Layer",
            "2. Validation Layer",
            "3. Generation Engine",
            "4. Distribution System",
          ].map((stage) => (
            <div
              key={stage}
              className="rounded-xl border border-border bg-card/60 p-4 text-center text-sm font-semibold text-foreground/85"
            >
              {stage}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h4 className="mb-6 text-xl font-bold tracking-tight">Core Workflow Pipeline</h4>
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
          <div className="relative ml-4 space-y-8 border-l-2 border-primary/20 pl-6">
            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-2 font-semibold text-primary">1. Data Ingestion</h5>
              <ul className="space-y-1.5 text-sm text-foreground/85">
                <li>• Event organizers upload structured participant CSV data</li>
                <li>• Includes name, email, role, and event details</li>
              </ul>
            </div>

            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-2 font-semibold text-primary">2. Validation Layer</h5>
              <ul className="space-y-1.5 text-sm text-foreground/85">
                <li>• Missing required field checks</li>
                <li>• Duplicate entry detection</li>
                <li>• Consistent formatting before rendering begins</li>
              </ul>
            </div>

            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-2 font-semibold text-primary">3. Certificate Generation Engine</h5>
              <ul className="space-y-1.5 text-sm text-foreground/85">
                <li>• Reusable certificate templates with placeholder mapping</li>
                <li>• Dynamic name, role, and event binding</li>
                <li>• Programmatic bulk rendering to PDF/image files</li>
              </ul>
            </div>

            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-2 font-semibold text-primary">4. Automated Distribution</h5>
              <ul className="space-y-1.5 text-sm text-foreground/85">
                <li>• Individual certificate attachments sent via batch email</li>
                <li>• Handles large recipient lists reliably with minimal manual input</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <CaseStudyCard
          title={
            <>
              <Settings2 className="h-4 w-4 text-primary" aria-hidden="true" />
              Engineering Decisions
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Automated script pipeline instead of manual design workflows</li>
            <li>• Validation-first gate to stop bad data before rendering</li>
            <li>• Reusable templates across multiple event formats</li>
          </ul>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Rocket className="h-4 w-4 text-primary" aria-hidden="true" />
              Deployment Context
            </>
          }
        >
          <p className="mb-2 text-sm font-medium text-foreground">
            Used in live IEEE CIS CUSB events:
          </p>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Bulk certificate generation across participant rosters</li>
            <li>• Automated email dispatch without manual attachment sorting</li>
          </ul>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <TrendingUp className="h-4 w-4 text-primary" aria-hidden="true" />
              Impact
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Eliminates repetitive one-by-one editing</li>
            <li>• Reduces delivery time from hours to minutes</li>
            <li>• Guarantees consistent formatting on every certificate</li>
          </ul>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Lock className="h-4 w-4 text-primary" aria-hidden="true" />
              System Constraints & Choices
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Codebase kept private due to internal event usage</li>
            <li>• Prioritized deterministic reliability over complex ML models</li>
          </ul>
        </CaseStudyCard>
      </section>

      <section className="rounded-2xl border border-primary/20 bg-card p-6 md:p-8">
        <h4 className="mb-4 text-xl font-bold tracking-tight">
          How CertifyAI Differs from Design Tools (e.g., Canva)
        </h4>
        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
          Design tools automate <em>file creation</em>, but still leave validation, duplicate
          checks, and individual email delivery to organizers. CertifyAI automates the entire
          post-event operations pipeline end-to-end.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "Validation-first input pipeline",
            "Programmatic bulk generation",
            "Integrated batch email distribution",
            "Proven in live student-chapter events",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3.5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-foreground/85">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <CaseStudyPillList
        title="Future Roadmap"
        items={[
          "QR-based certificate verification portal",
          "AI/ML anomaly & tamper detection",
          "Organizer analytics dashboard",
          "One-click template editor",
        ]}
      />

      <CaseStudyFooterTakeaway
        title="Final Take"
        summary="CertifyAI focuses on real operational reliability, turning a tedious multi-hour event bottleneck into a clean, repeatable automation pipeline."
        quote="“Designed to automate processes at scale, not just generate files.”"
      />
    </div>
  );
}
