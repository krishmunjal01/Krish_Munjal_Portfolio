import { ArrowDown } from "lucide-react";
import type { ProjectId } from "@/data/projects";

function Node({
  children,
  highlight = false,
  subtle = false,
}: {
  children: React.ReactNode;
  highlight?: boolean;
  subtle?: boolean;
}) {
  if (highlight) {
    return (
      <div className="rounded-lg border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-center text-[11px] font-semibold text-primary-ink shadow-sm">
        {children}
      </div>
    );
  }
  if (subtle) {
    return (
      <div className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-center text-[10px] font-medium text-muted-foreground transition-colors hover:border-primary/40">
        {children}
      </div>
    );
  }
  return (
    <div className="rounded-md border border-border bg-card px-3 py-1.5 text-center text-[10px] font-medium text-foreground shadow-sm transition-colors hover:border-primary/40">
      {children}
    </div>
  );
}

function Connector() {
  return <div aria-hidden="true" className="h-3 w-px bg-primary/35" />;
}

export function ArchitectureDiagram({ projectId }: { projectId: ProjectId }) {
  if (projectId === "ieee-cusb") {
    const domainPipelines = [
      {
        title: "Event & Certification Engine",
        detail: "Registration Lifecycle · Attendance Reconciliation · Batch Email Dispatch",
      },
      {
        title: "Governance & Workflow Engine",
        detail: "Multi-Stage Approvals · Membership Verification · Audit Trails",
      },
      {
        title: "SOP Knowledge Pipeline (RAG)",
        detail: "Document Embeddings · Vector Similarity Retrieval · Grounded Answers",
      },
    ];

    return (
      <div
        className="mx-auto flex w-full max-w-md flex-col items-center justify-center px-3.5 py-4"
        aria-label="IEEE CUSB platform architecture diagram"
      >
        <div className="grid w-full grid-cols-2 gap-2">
          <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-center shadow-sm">
            <div className="text-[11px] font-semibold text-foreground">Public Web Routes</div>
            <div className="text-[9.5px] text-muted-foreground">
              SSR discovery &amp; registrations
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-center shadow-sm">
            <div className="text-[11px] font-semibold text-foreground">
              12-Role Operations Portal
            </div>
            <div className="text-[9.5px] text-muted-foreground">
              Scoped officer &amp; advisor views
            </div>
          </div>
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-primary-ink">
            TanStack Start SSR &amp; Type-Safe Server Functions
          </div>
          <div className="mt-0.5 text-[9.5px] text-foreground/75">
            Session Verification · Hierarchy RBAC Guards · Zod · Server TTL Cache
          </div>
        </div>

        <Connector />

        <div className="flex w-full flex-col gap-1.5">
          {domainPipelines.map((pipeline) => (
            <div
              key={pipeline.title}
              className="rounded-lg border border-border/80 bg-card/80 px-3 py-1.5 text-center"
            >
              <div className="text-[10.5px] font-semibold text-foreground">{pipeline.title}</div>
              <div className="text-[9.5px] text-muted-foreground">{pipeline.detail}</div>
            </div>
          ))}
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-border bg-card px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-foreground">Supabase PostgreSQL</div>
          <div className="mt-0.5 text-[9.5px] text-muted-foreground">
            Row-Level Security (RLS) · pg_trgm Indexing · pgvector · Paginated RPCs · Realtime
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "netsense") {
    return (
      <div
        className="flex w-full flex-col items-center justify-center px-3 py-4"
        aria-label="NetSense multi-WAN architecture diagram"
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Node>Gigabit Ethernet</Node>
          <Node>5G USB Tethering</Node>
          <Node>Wi-Fi</Node>
        </div>
        <Connector />
        <Node highlight>Health Scoring &amp; Anti-Flap Engine</Node>
        <Connector />
        <Node>Layer 3 Route Switching (&lt;15 ms)</Node>
        <Connector />
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Node subtle>FastAPI + WebSockets</Node>
          <Node subtle>Telemetry &amp; Fault Injection</Node>
        </div>
      </div>
    );
  }

  if (projectId === "urban-eye") {
    return (
      <div
        className="flex w-full flex-col items-center justify-center px-3 py-4"
        aria-label="Urban Eye architecture diagram"
      >
        <Node>12 Simulated Buses · 4 Real Road Corridors</Node>
        <Connector />
        <Node highlight>Telemetry Ingestion + YOLOv8 Detection</Node>
        <Connector />
        <div className="flex max-w-xs flex-wrap items-center justify-center gap-1.5">
          <Node subtle>Geospatial Correlation</Node>
          <Node subtle>Cross-Bus Verification</Node>
          <Node subtle>Health Scoring</Node>
        </div>
        <Connector />
        <Node>3D Digital Twin (Deck.gl · MapLibre · Socket.IO)</Node>
      </div>
    );
  }

  if (projectId === "eduauto") {
    return (
      <div
        className="flex w-full flex-col items-center justify-center px-3 py-4"
        aria-label="EduAuto system architecture diagram"
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Node>Admin</Node>
          <Node>Teacher</Node>
          <Node>Parent</Node>
        </div>
        <Connector />
        <Node highlight>React Frontend + React Query</Node>
        <Connector />
        <Node>Node.js + Express REST API</Node>
        <Connector />
        <div className="flex max-w-xs flex-wrap items-center justify-center gap-1.5">
          <Node subtle>OCR</Node>
          <Node subtle>Attendance</Node>
          <Node subtle>Results</Node>
          <Node subtle>Timetable</Node>
          <Node subtle>Audit Logs</Node>
        </div>
        <Connector />
        <Node>Prisma ORM + PostgreSQL</Node>
      </div>
    );
  }

  if (projectId === "certifyai") {
    const steps = [
      { label: "Upload Template + Place Name / UID Fields", highlight: false },
      { label: "Import Excel Participant Sheet", highlight: false },
      { label: "Auto-Generate + Manual Review", highlight: true },
      { label: "ZIP Export or Individual Email Dispatch", highlight: false },
      { label: "500+ Delivered via IEEE CUSB", highlight: false },
    ];
    return (
      <div
        className="flex w-full flex-col items-center justify-center px-3 py-4"
        aria-label="CertifyAI automation pipeline diagram"
      >
        {steps.map((step, idx) => (
          <div key={step.label} className="flex w-full max-w-[260px] flex-col items-center">
            <div
              className={`w-full rounded-lg border px-3 py-1.5 text-center text-[10px] font-medium shadow-sm ${
                step.highlight
                  ? "border-primary/40 bg-primary/10 font-semibold text-primary-ink"
                  : "border-border bg-card text-foreground"
              }`}
            >
              {step.label}
            </div>
            {idx < steps.length - 1 && (
              <ArrowDown className="my-0.5 h-3.5 w-3.5 text-primary/60" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="flex w-full flex-col items-center justify-center px-3 py-4"
      aria-label="Dukaan Dost architecture diagram"
    >
      <Node>Store Owner / WhatsApp Order Input</Node>
      <Connector />
      <Node highlight>Python Application (app.py)</Node>
      <Connector />
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Node subtle>products.csv</Node>
        <Node subtle>orders.csv</Node>
        <Node subtle>offers.csv</Node>
      </div>
      <Connector />
      <Node>Pandas Processing · Itemized Billing · Stock Tracking</Node>
    </div>
  );
}
