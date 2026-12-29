import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Calendar, Code2, Layers, MessageSquare, ScanText } from "lucide-react";
import Magnetic from "@/components/Magnetic";

const METRICS = [
  { value: "3", label: "Role portals" },
  { value: "~80%", label: "Est. effort saved" },
  { value: "school_id", label: "Tenant isolation" },
  { value: "Human Gate", label: "Verified OCR" },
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
    title: "Multi-Tenant Isolation & Identity",
    icon: <Layers className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Runs independent school workspaces from a single deployment with queries scoped strictly by school_id.",
      "Assigns global student IDs (SCHOOLCODE_0001) and enforces JWT role scopes across Admin, Teacher, and Parent portals.",
    ],
  },
  {
    index: "02",
    title: "Human-Verified OCR Pipeline",
    icon: <ScanText className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Teachers upload test sheet photos; preprocessing and OCR extract roll numbers and marks and map them to student rows.",
      "Requires explicit review and roll-number confirmation before marks are saved or queued for parents (~80% less manual effort).",
    ],
  },
  {
    index: "03",
    title: "Timetables, Attendance & Leave",
    icon: <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Auto-generates conflict-checked schedules alongside date-scoped substitutions that never overwrite the permanent timetable.",
      "Pairwise daily attendance (with admin correction workflows) and structured approval queues for student and teacher leave.",
    ],
  },
  {
    index: "04",
    title: "Parent Messaging & Audit Logs",
    icon: <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Composes personalized parent messages using student marks, section tags, and AI feedback tokens with live preview and delivery retry tracking.",
      "Records result uploads, attendance adjustments, and leave decisions in a central audit log for accountability.",
    ],
  },
];

const GUARANTEES = [
  {
    label: "No Blind Auto-Send",
    detail:
      "OCR extractions remain editable in a teacher verification queue until validated against student roll numbers.",
  },
  {
    label: "Non-Destructive Substitutions",
    detail:
      "Teacher substitutions apply strictly to a chosen date, keeping the base weekly schedule intact.",
  },
  {
    label: "Strict Tenant Scoping",
    detail:
      "School queries, teacher sections, and parent views stay isolated by school_id and JWT role boundaries.",
  },
];

export function EduAutoCaseStudy() {
  return (
    <div className="space-y-9">
      <section aria-label="Platform highlights">
        <div className="grid grid-cols-2 gap-4 border-y border-border/70 py-4 sm:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="sm:text-center">
              <div className="text-lg font-bold tracking-tight text-foreground sm:text-2xl">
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
            Most schools still piece together daily operations across Excel marksheets, paper
            attendance registers, hand-built timetables, and ad-hoc WhatsApp updates. Re-keying
            scores by hand introduces transcription mistakes and leaves parents waiting with no
            shared record.
          </p>
          <p>
            EduAuto treats school administration as connected workflows rather than isolated forms.
            When a teacher verifies an uploaded test sheet or marks attendance, records, leave
            queues, parent message templates, and audit logs update in one flow.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <div className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
            Core Architecture
          </div>
          <h4 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            How EduAuto connects school workflows.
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
            Workflow Safeguards
          </h4>
          <div className="grid gap-4 md:grid-cols-3">
            {GUARANTEES.map((item) => (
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
              Live Demo &amp; Source
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Built end to end with React, TypeScript, Node.js, Prisma, and PostgreSQL. Both the
              hosted workspace (with the demo admin account above) and full source code are open to
              explore.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Magnetic>
              <motion.a
                href="https://edu-auto.vercel.app/"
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
              href="https://github.com/krishmunjal01/EduAuto"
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
