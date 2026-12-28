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
      <div className="rounded-lg border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-center text-[11px] font-semibold text-primary shadow-sm">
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
  return <div aria-hidden="true" className="h-3 w-px bg-primary/30" />;
}

export function ArchitectureDiagram({ projectId }: { projectId: ProjectId }) {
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
        <Node highlight>React Frontend</Node>
        <Connector />
        <Node>Node.js + Express API</Node>
        <Connector />
        <div className="flex max-w-xs flex-wrap items-center justify-center gap-1.5">
          <Node subtle>OCR</Node>
          <Node subtle>Attendance</Node>
          <Node subtle>Results</Node>
          <Node subtle>Timetable</Node>
          <Node subtle>Notifications</Node>
        </div>
        <Connector />
        <Node>Prisma ORM + Database</Node>
      </div>
    );
  }

  if (projectId === "certifyai") {
    const steps = [
      { label: "CSV Upload", highlight: false },
      { label: "Validation Layer", highlight: false },
      { label: "Generation Engine", highlight: true },
      { label: "PDF Output + Batch Email", highlight: false },
      { label: "Participants Receive Certificates", highlight: false },
    ];
    return (
      <div
        className="flex w-full flex-col items-center justify-center px-3 py-4"
        aria-label="CertifyAI automation pipeline diagram"
      >
        {steps.map((step, idx) => (
          <div key={step.label} className="flex w-full max-w-[220px] flex-col items-center">
            <div
              className={`w-full rounded-lg border px-3 py-1.5 text-center text-[11px] font-medium shadow-sm ${
                step.highlight
                  ? "border-primary/40 bg-primary/10 font-semibold text-primary"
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
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>Customer</Node>
        <Node>Shop Owner</Node>
      </div>
      <Connector />
      <Node highlight>WhatsApp API Gateway</Node>
      <Connector />
      <Node>Node.js Backend</Node>
      <Connector />
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Node subtle>Menu</Node>
        <Node subtle>Order Flow</Node>
        <Node subtle>Tracking</Node>
      </div>
      <Connector />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>Database</Node>
        <Node>Owner Dashboard</Node>
      </div>
    </div>
  );
}
