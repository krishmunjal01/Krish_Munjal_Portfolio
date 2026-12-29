import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Bot, Database, Lock, QrCode, ShieldCheck } from "lucide-react";
import Magnetic from "@/components/Magnetic";

const METRICS = [
  { value: "1,559", label: "Accounts" },
  { value: "12", label: "Access roles" },
  { value: "3", label: "Events run" },
  { value: "880+", label: "Attendees" },
  { value: "500+", label: "Certificates" },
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
    title: "12-Role RBAC & PostgreSQL Security",
    icon: <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Distinct dashboards and permission tiers spanning student members up to the Branch Counselor.",
      "Shared hierarchy guards enforced in server functions alongside PostgreSQL row-level security (RLS) and Zod validation.",
      "Multi-stage event proposal approvals, membership ID verification, and action audit trails.",
    ],
  },
  {
    index: "02",
    title: "Event Lifecycle & Certification",
    icon: <QrCode className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Managed registrations and live mobile check-in/check-out across 3 events serving 880+ attendees.",
      "Issued personal entry passes in member dashboards and reconciled guest check-ins automatically on account signup.",
      "Wired CertifyAI directly into post-event workflows, generating and emailing 500+ personalized certificates.",
    ],
  },
  {
    index: "03",
    title: "Search, Caching & Realtime Ops",
    icon: <Database className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Server-side paginated directories using PostgreSQL pg_trgm fuzzy matching and custom RPCs.",
      "Short-lived server TTL caching on frequently read views to handle live event traffic smoothly.",
      "Supabase Realtime team channels, task assignments, announcements, and automated notifications.",
    ],
  },
  {
    index: "04",
    title: "Embedded SOP RAG Assistant",
    icon: <Bot className="h-4 w-4 text-primary" aria-hidden="true" />,
    points: [
      "Indexed branch standard operating procedures into pgvector with MiniLM embeddings for semantic lookup.",
      "Integrated directly inside the portal so officers and members can query branch policies and workflows in context.",
    ],
  },
];

const IMPACT_ITEMS = [
  {
    label: "Branch Consolidation",
    detail:
      "Replaced scattered public forms, attendance sheets, and chat approvals with one system used across the branch.",
  },
  {
    label: "Events & Certification",
    detail:
      "Supported 3 branch events with 880+ attendees and 500+ automated certificates from registration through delivery.",
  },
  {
    label: "Live Operations",
    detail:
      "Actively maintained in production as Branch Webmaster across 12 hierarchical access roles.",
  },
];

export function IEEECusbCaseStudy() {
  return (
    <div className="space-y-9">
      <section aria-label="Platform scale">
        <div className="grid grid-cols-2 gap-4 border-y border-border/70 py-4 sm:grid-cols-5">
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
          Statistics as of December 24, 2026.
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-secondary/35 p-6 md:p-7">
        <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
          Why It Was Built
        </h4>
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            IEEE Chandigarh University Student Branch previously coordinated public outreach, event
            registrations, attendance sheets, certificate delivery, and executive approvals across
            disconnected forms, spreadsheets, and group chats.
          </p>
          <p>
            I built one full-stack operating platform to bring public workflows and day-to-day
            branch governance into the same system, backed by shared database policies instead of ad
            hoc manual handoffs.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <div className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
            Core Architecture
          </div>
          <h4 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            How the platform is structured.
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
            Operational Impact
          </h4>
          <div className="grid gap-4 md:grid-cols-3">
            {IMPACT_ITEMS.map((item) => (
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
          <div className="max-w-2xl">
            <h4 className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-ink">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Ownership &amp; Access
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Designed to hold up under real branch operations, from public event traffic down to
              role-gated internal workflows. The codebase stays private to protect active member
              accounts and organizational data.
            </p>
          </div>

          <div className="shrink-0">
            <Magnetic>
              <motion.a
                href="https://ieeecusb.in/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                Visit ieeecusb.in
              </motion.a>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
