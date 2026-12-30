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
    const controlLayers = [
      {
        title: "Hysteresis & Anti-Flapping Controller",
        detail: "Hold-Down Timers · Score Delta Thresholds · Degradation Confirmation",
      },
      {
        title: "Layer 3 Route Switching Engine",
        detail: "Windows Routing Table Updates · Sub-15 ms Hardware Failover",
      },
      {
        title: "FastAPI & WebSocket Control Plane",
        detail: "Real-Time Link Telemetry · Manual Override & Fault Injection",
      },
    ];

    return (
      <div
        className="mx-auto flex w-full max-w-md flex-col items-center justify-center px-3.5 py-4"
        aria-label="NetSense multi-WAN architecture diagram"
      >
        <div className="grid w-full grid-cols-3 gap-2">
          {[
            { name: "Gigabit Ethernet", role: "Primary wired" },
            { name: "5G USB Tethering", role: "Cellular backup" },
            { name: "Wi-Fi", role: "Wireless uplink" },
          ].map((uplink) => (
            <div
              key={uplink.name}
              className="rounded-lg border border-border bg-card px-2 py-1.5 text-center shadow-sm"
            >
              <div className="text-[10.5px] font-semibold text-foreground">{uplink.name}</div>
              <div className="text-[9px] text-muted-foreground">{uplink.role}</div>
            </div>
          ))}
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-primary-ink">
            Multi-Metric Link Health Scoring Engine
          </div>
          <div className="mt-0.5 text-[9.5px] text-foreground/75">
            Latency · Jitter · Packet Loss · Captive Portal Verification
          </div>
        </div>

        <Connector />

        <div className="flex w-full flex-col gap-1.5">
          {controlLayers.map((layer) => (
            <div
              key={layer.title}
              className="rounded-lg border border-border/80 bg-card/80 px-3 py-1.5 text-center"
            >
              <div className="text-[10.5px] font-semibold text-foreground">{layer.title}</div>
              <div className="text-[9.5px] text-muted-foreground">{layer.detail}</div>
            </div>
          ))}
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-border bg-card px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-foreground">
            Windows Networking Stack &amp; Validation
          </div>
          <div className="mt-0.5 text-[9.5px] text-muted-foreground">
            PowerShell Route Automation · 18 Automated Failover &amp; Scoring Tests
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "urban-eye") {
    const opsLayers = [
      {
        title: "Realtime Telemetry Stream",
        detail: "Socket.IO Updates · Live Fleet Positions & Incident Alerts",
      },
      {
        title: "Corridor Maintenance Workflow",
        detail: "Incident Aggregation · Severity Ranking · Repair Guidance",
      },
    ];

    return (
      <div
        className="mx-auto flex w-full max-w-md flex-col items-center justify-center px-3.5 py-4"
        aria-label="Urban Eye architecture diagram"
      >
        <div className="grid w-full grid-cols-2 gap-2">
          <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-center shadow-sm">
            <div className="text-[11px] font-semibold text-foreground">
              Transit Fleet Simulation
            </div>
            <div className="text-[9.5px] text-muted-foreground">12 buses · 4 real corridors</div>
          </div>
          <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-center shadow-sm">
            <div className="text-[11px] font-semibold text-foreground">Road Hazard Inference</div>
            <div className="text-[9.5px] text-muted-foreground">YOLOv8 frame detection</div>
          </div>
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-primary-ink">
            FastAPI + Node.js Correlation Engine
          </div>
          <div className="mt-0.5 text-[9.5px] text-foreground/75">
            Geospatial Snapping · Cross-Bus Verification · Road-Health Scoring
          </div>
        </div>

        <Connector />

        <div className="flex w-full flex-col gap-1.5">
          {opsLayers.map((layer) => (
            <div
              key={layer.title}
              className="rounded-lg border border-border/80 bg-card/80 px-3 py-1.5 text-center"
            >
              <div className="text-[10.5px] font-semibold text-foreground">{layer.title}</div>
              <div className="text-[9.5px] text-muted-foreground">{layer.detail}</div>
            </div>
          ))}
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-border bg-card px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-foreground">
            Interactive 3D Digital Twin
          </div>
          <div className="mt-0.5 text-[9.5px] text-muted-foreground">
            React 19 · Deck.gl Spatial Layers · MapLibre GL Base Maps
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "eduauto") {
    const workflowEngines = [
      {
        title: "Teacher-Verified OCR Pipeline",
        detail: "Image Preprocessing · Roll Mapping · Mandatory Review Gate",
      },
      {
        title: "Scheduling & Attendance Engine",
        detail: "Timetable Conflict Check · Date-Scoped Substitutions · Leave Flows",
      },
      {
        title: "Messaging & Audit Service",
        detail: "Template Variable Binding · Retry Queue · Action Audit Trails",
      },
    ];

    return (
      <div
        className="mx-auto flex w-full max-w-md flex-col items-center justify-center px-3.5 py-4"
        aria-label="EduAuto system architecture diagram"
      >
        <div className="grid w-full grid-cols-3 gap-2">
          {[
            { role: "Admin", scope: "Tenant control" },
            { role: "Teacher", scope: "Class workflows" },
            { role: "Parent", scope: "Child-linked read" },
          ].map((portal) => (
            <div
              key={portal.role}
              className="rounded-lg border border-border bg-card px-2 py-1.5 text-center shadow-sm"
            >
              <div className="text-[10.5px] font-semibold text-foreground">{portal.role}</div>
              <div className="text-[9px] text-muted-foreground">{portal.scope}</div>
            </div>
          ))}
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-primary-ink">
            Node.js REST API &amp; Tenant Isolation
          </div>
          <div className="mt-0.5 text-[9.5px] text-foreground/75">
            JWT Auth · Role Permission Scopes · school_id Request Filtering
          </div>
        </div>

        <Connector />

        <div className="flex w-full flex-col gap-1.5">
          {workflowEngines.map((engine) => (
            <div
              key={engine.title}
              className="rounded-lg border border-border/80 bg-card/80 px-3 py-1.5 text-center"
            >
              <div className="text-[10.5px] font-semibold text-foreground">{engine.title}</div>
              <div className="text-[9.5px] text-muted-foreground">{engine.detail}</div>
            </div>
          ))}
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-border bg-card px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-foreground">PostgreSQL via Prisma ORM</div>
          <div className="mt-0.5 text-[9.5px] text-muted-foreground">
            Tenant-Scoped Schemas · Global Student IDs (SCHOOLCODE_0001)
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "certifyai") {
    const deliveryChannels = [
      {
        title: "Individual Email Dispatch",
        detail: "Dynamic {name} & {event_name} Templates · Private Per-Recipient Files",
      },
      {
        title: "Bulk Archive Export",
        detail: "Batch Certificate Packaging · Single ZIP Download",
      },
    ];

    return (
      <div
        className="mx-auto flex w-full max-w-md flex-col items-center justify-center px-3.5 py-4"
        aria-label="CertifyAI automation pipeline diagram"
      >
        <div className="grid w-full grid-cols-2 gap-2">
          <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-center shadow-sm">
            <div className="text-[11px] font-semibold text-foreground">Visual Layout Editor</div>
            <div className="text-[9.5px] text-muted-foreground">X / Y % &amp; font calibration</div>
          </div>
          <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-center shadow-sm">
            <div className="text-[11px] font-semibold text-foreground">
              Participant Sheet Import
            </div>
            <div className="text-[9.5px] text-muted-foreground">.xlsx Name, UID &amp; Email</div>
          </div>
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-primary-ink">
            Node.js &amp; Python Certificate Engine
          </div>
          <div className="mt-0.5 text-[9.5px] text-foreground/75">
            Coordinate Text Overlay · Saved Layouts · Manual Review Gate
          </div>
        </div>

        <Connector />

        <div className="flex w-full flex-col gap-1.5">
          {deliveryChannels.map((channel) => (
            <div
              key={channel.title}
              className="rounded-lg border border-border/80 bg-card/80 px-3 py-1.5 text-center"
            >
              <div className="text-[10.5px] font-semibold text-foreground">{channel.title}</div>
              <div className="text-[9.5px] text-muted-foreground">{channel.detail}</div>
            </div>
          ))}
        </div>

        <Connector />

        <div className="w-full rounded-xl border border-border bg-card px-3.5 py-2 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-foreground">
            Embedded Inside IEEE CUSB Operations
          </div>
          <div className="mt-0.5 text-[9.5px] text-muted-foreground">
            500+ Personalized Certificates Delivered Across Branch Events
          </div>
        </div>
      </div>
    );
  }

  const workflowEngines = [
    {
      title: "Order, Offer & Billing Engine",
      detail: "Itemized Totals · Offer Application · Cash & UPI Prompting",
    },
    {
      title: "Analytics & Stock Engine",
      detail: "Daily Revenue / Cost / Profit · Matplotlib Charts · Stock Alerts",
    },
  ];

  return (
    <div
      className="mx-auto flex w-full max-w-md flex-col items-center justify-center px-3.5 py-4"
      aria-label="Dukaan Dost architecture diagram"
    >
      <div className="grid w-full grid-cols-2 gap-2">
        <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-foreground">Customer Chat Flow</div>
          <div className="text-[9.5px] text-muted-foreground">Browse, cart, checkout &amp; pay</div>
        </div>
        <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-center shadow-sm">
          <div className="text-[11px] font-semibold text-foreground">PIN-Gated Owner Mode</div>
          <div className="text-[9.5px] text-muted-foreground">
            P&amp;L, sales charts &amp; restock
          </div>
        </div>
      </div>

      <Connector />

      <div className="w-full rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2 text-center shadow-sm">
        <div className="text-[11px] font-semibold text-primary-ink">
          Python Command &amp; State Router (app.py)
        </div>
        <div className="mt-0.5 text-[9.5px] text-foreground/75">
          Command Parsing · Cart State · Discount Rules · Admin PIN Guard
        </div>
      </div>

      <Connector />

      <div className="flex w-full flex-col gap-1.5">
        {workflowEngines.map((engine) => (
          <div
            key={engine.title}
            className="rounded-lg border border-border/80 bg-card/80 px-3 py-1.5 text-center"
          >
            <div className="text-[10.5px] font-semibold text-foreground">{engine.title}</div>
            <div className="text-[9.5px] text-muted-foreground">{engine.detail}</div>
          </div>
        ))}
      </div>

      <Connector />

      <div className="w-full rounded-xl border border-border bg-card px-3.5 py-2 text-center shadow-sm">
        <div className="text-[11px] font-semibold text-foreground">CSV Data Store via Pandas</div>
        <div className="mt-0.5 text-[9.5px] text-muted-foreground">
          products.csv · orders.csv · offers.csv
        </div>
      </div>
    </div>
  );
}
