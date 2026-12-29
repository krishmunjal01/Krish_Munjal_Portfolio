import { Bell, Calendar, Check, FileText, MapPin, ShieldCheck, UserCheck } from "lucide-react";
import {
  CaseStudyCard,
  CaseStudyDot,
  CaseStudyFooterTakeaway,
  CaseStudyPillList,
  CaseStudyProblemBox,
} from "../CaseStudyUI";

export function EduAutoCaseStudy() {
  return (
    <div className="space-y-10">
      <CaseStudyProblemBox
        eyebrow="Problem Context (Real-World Gap)"
        intro="Most schools still operate on disconnected systems:"
        causes={[
          "Marks stored in Excel or calculated manually",
          "Attendance maintained in paper registers",
          "Timetables managed manually",
          "Parent communication done via ad-hoc messages or paper notices",
        ]}
        consequencesIntro="This creates:"
        consequences={[
          "High administrative overhead",
          "Frequent human transcription errors",
          "Zero real-time visibility for parents",
          "No centralized academic data intelligence",
        ]}
      />

      <section>
        <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary-ink">
          System Approach
        </h4>
        <p className="mb-5 text-base leading-relaxed text-muted-foreground">
          EduAuto is built as a <strong>workflow-driven academic platform</strong>, not isolated
          CRUD forms. A single teacher action triggers validation, persistence, and role-based
          notifications automatically.
        </p>
        <blockquote className="border-l-4 border-primary py-2 pl-6 text-lg font-medium italic text-foreground">
          "Not built as a project. Built as a product."
        </blockquote>
      </section>

      <section>
        <h4 className="mb-5 text-xl font-bold tracking-tight">Core Architecture</h4>
        <div className="grid gap-5 md:grid-cols-3">
          <CaseStudyCard title="Multi-Tenant SaaS Design">
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>• Each school operates as an independent tenant</li>
              <li>
                • Data scoped by <code className="text-foreground">school_id</code>
              </li>
              <li>• Multiple institutions on a single deployment</li>
            </ul>
          </CaseStudyCard>

          <CaseStudyCard title="Role-Based Access">
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">Admin</strong> - Full system control
              </li>
              <li>
                <strong className="text-foreground">Teacher</strong> - Section-level operations
              </li>
              <li>
                <strong className="text-foreground">Parent</strong> - Child-linked read access
              </li>
            </ul>
          </CaseStudyCard>

          <CaseStudyCard title="API-Driven Backend">
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>• Node.js + Express REST API</li>
              <li>• Prisma ORM + PostgreSQL</li>
              <li>• React, TypeScript &amp; React Query sync</li>
            </ul>
          </CaseStudyCard>
        </div>
      </section>

      <section>
        <h4 className="mb-5 text-xl font-bold tracking-tight">OCR Result Processing Pipeline</h4>
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
          <div className="relative ml-4 space-y-5 border-l-2 border-primary/20 pl-6">
            {[
              "Teacher uploads test sheet image",
              "Image preprocessing and OCR extraction of roll numbers and marks",
              "Mapping against student database records",
              "Editable verification UI (no auto-send before teacher approval)",
              "Approved results saved and notifications dispatched to parents",
            ].map((step) => (
              <div key={step} className="relative">
                <CaseStudyDot />
                <p className="text-sm font-medium text-foreground/85">{step}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-border/60 bg-background/70 p-4 text-sm font-medium text-foreground">
            Estimated manual processing effort{" "}
            <span className="font-semibold text-primary-ink">reduced by ~80%</span> with human
            verification built in.
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <CaseStudyCard
          title={
            <>
              <UserCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Global Student Identity
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Unique IDs (<code>SCHOOLCODE_0001</code>) prevent duplicates, link parents cleanly, and
            preserve student records across academic years.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
              Smart Timetable Engine
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Auto-generated schedules with conflict detection and date-scoped substitutions that
            never corrupt the base timetable.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              Attendance &amp; Alerts
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Daily single-entry attendance with "Mark All Present", admin correction controls, and
            parent alerts on absences.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
              Leave Workflows
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Parents apply for student leave, teachers apply for personal leave, and admins approve
            or reject with status tracking.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Bell className="h-4 w-4 text-primary" aria-hidden="true" />
              Role-Based Notifications
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Targeted alerts for parents (results, attendance), teachers (approvals, schedule
            changes), and admins (system events).
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Audit Logging
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Tracks result uploads, attendance changes, and administrative actions for accountability
            and debugging.
          </p>
        </CaseStudyCard>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          "Multi-tenant isolation",
          "JWT & role-based security",
          "Human-verified OCR pipeline",
          "Connected academic workflows",
          "Audit trail coverage",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-card/60 p-3.5"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Check className="h-3 w-3" aria-hidden="true" />
            </span>
            <span className="text-sm font-medium text-foreground/85">{item}</span>
          </div>
        ))}
      </section>

      <CaseStudyPillList
        title="Future Roadmap"
        items={[
          "WhatsApp API delivery integration",
          "AI-based performance analytics",
          "Companion mobile apps",
          "Expanded school dashboards",
        ]}
      />

      <CaseStudyFooterTakeaway
        title="Summary"
        summary="Independently developed school management SaaS built around real institutional workflows."
        quote="Built as a product, not a classroom CRUD app."
      />
    </div>
  );
}
