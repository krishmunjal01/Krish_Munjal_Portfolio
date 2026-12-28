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
    <div className="space-y-12">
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
        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          System Approach
        </h4>
        <p className="mb-6 text-base leading-relaxed text-muted-foreground">
          EduAuto is built as a <strong>complete academic operating system</strong>, not a set of
          isolated forms. Every feature belongs to connected workflows where:
        </p>
        <blockquote className="border-l-4 border-primary py-2 pl-6 text-lg font-medium italic text-foreground">
          "A single action triggers a full automated pipeline across the system."
        </blockquote>
      </section>

      <section>
        <h4 className="mb-6 text-xl font-bold tracking-tight">Core Architecture</h4>
        <div className="grid gap-6 md:grid-cols-3">
          <CaseStudyCard title="Multi-Tenant SaaS Design">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Each school operates as an independent tenant</li>
              <li>
                • All records are scoped by <code className="text-foreground">school_id</code>
              </li>
              <li>• Scales across multiple institutions from a single deployment</li>
            </ul>
          </CaseStudyCard>

          <CaseStudyCard title="Role-Based Access">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">Admin</strong> → Full system control
              </li>
              <li>
                <strong className="text-foreground">Teacher</strong> → Section-level operations
              </li>
              <li>
                <strong className="text-foreground">Parent</strong> → Child-linked read access
              </li>
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Enforced via JWT authentication and server-side RBAC checks.
            </p>
          </CaseStudyCard>

          <CaseStudyCard title="API-Driven Backend">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Node.js + Express REST backend</li>
              <li>• Prisma ORM for typed, structured data access</li>
              <li>• React frontend with real-time cache synchronization</li>
            </ul>
          </CaseStudyCard>
        </div>
      </section>

      <section>
        <h4 className="mb-6 text-xl font-bold tracking-tight">
          End-to-End Result Processing Pipeline
        </h4>
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
          <div className="relative ml-4 space-y-6 border-l-2 border-primary/20 pl-6">
            {[
              "Teacher uploads test sheet image",
              "OCR engine extracts roll numbers and marks",
              "Data is parsed and mapped to student records",
              "Teacher verifies and corrects extracted results",
              "Approved results persist to the database",
              "In-app notifications trigger automatically",
              "Parents receive real-time result updates",
            ].map((step) => (
              <div key={step} className="relative">
                <CaseStudyDot />
                <p className="text-sm font-medium text-foreground/85">{step}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-xl border border-border/60 bg-background/70 p-4 text-sm font-medium text-foreground">
            45-minute manual entry →{" "}
            <span className="text-primary">reduced to minutes (~80% less effort)</span>
          </div>
        </div>
      </section>

      <section>
        <h4 className="mb-6 text-xl font-bold tracking-tight">
          OCR Automation & Human-in-the-Loop Safety
        </h4>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <CaseStudyCard title="Problem">
            <p className="text-sm text-muted-foreground">
              Manual result entry is slow and prone to transcription mistakes.
            </p>
          </CaseStudyCard>
          <CaseStudyCard title="Solution">
            <p className="text-sm text-muted-foreground">
              Image preprocessing + OCR extraction paired with a mandatory verification step.
            </p>
          </CaseStudyCard>
          <CaseStudyCard title="Safety Guardrails">
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>• No notifications sent before teacher approval</li>
              <li>• Roll number validation against roster</li>
              <li>• Editable verification interface</li>
            </ul>
          </CaseStudyCard>
          <CaseStudyCard title="Impact">
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>• ~80% reduction in manual effort</li>
              <li>• Fewer transcription errors</li>
              <li>• Faster parent feedback cycles</li>
            </ul>
          </CaseStudyCard>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <CaseStudyCard
          title={
            <>
              <UserCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Global Student Identity
            </>
          }
        >
          <p className="mb-3 text-sm text-muted-foreground">
            Every student gets a permanent ID (<code>SCHOOLCODE_0001</code>) to prevent duplicates,
            simplify parent linking, and preserve history across academic years.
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
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Auto-generated schedules from subject & teacher constraints</li>
            <li>• Built-in conflict detection</li>
            <li>• Date-scoped substitutions without corrupting base schedules</li>
          </ul>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              Attendance System
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Single daily entry with "Mark All Present" optimization</li>
            <li>• Admin-controlled correction workflow</li>
            <li>• Real-time parent alerts on absences</li>
          </ul>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
              Leave Management
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Parents apply for student leave; teachers apply for personal leave</li>
            <li>• Admin approve/reject workflow with status tracking</li>
          </ul>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Bell className="h-4 w-4 text-primary" aria-hidden="true" />
              Unified Notification Engine
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>
              <strong className="text-foreground">Parents</strong> → results, attendance alerts
            </li>
            <li>
              <strong className="text-foreground">Teachers</strong> → approvals, schedule updates
            </li>
            <li>
              <strong className="text-foreground">Admin</strong> → system-level alerts
            </li>
          </ul>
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
            Tracks critical actions like result uploads and attendance edits for accountability and
            debugging support.
          </p>
        </CaseStudyCard>
      </section>

      <section>
        <h4 className="mb-6 text-xl font-bold tracking-tight">Why This System Stands Out</h4>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {[
            "OCR-based workflow automation",
            "Multi-tenant SaaS architecture",
            "Role-based access enforcement",
            "Real-time parent visibility",
            "End-to-end process design",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-border bg-card/60 p-4"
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
          "WhatsApp API delivery integration",
          "AI-assisted performance analytics",
          "Companion mobile apps",
          "Expanded school-level dashboards",
        ]}
      />

      <CaseStudyFooterTakeaway
        title="Final Take"
        summary="EduAuto is a production-oriented system built around real school operations, demonstrating multi-tenant architecture, workflow automation, and practical engineering discipline."
        quote="“Not built as a project. Built as a product.”"
      />
    </div>
  );
}
