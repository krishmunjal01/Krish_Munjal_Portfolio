import type { Project } from "@/data/projects";

type Motif = NonNullable<Project["previewMotif"]>;

export function ProjectPreviewFrame({
  motif,
  compact = false,
}: {
  motif: Motif;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-secondary/45 ${
        compact ? "h-full min-h-[220px]" : "aspect-[16/10] w-full"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:20px_20px] opacity-60"
      />
      <div className="relative flex h-full w-full flex-col items-center justify-center p-5">
        {motif === "ieee-cusb" && (
          <div className="w-full max-w-[300px] space-y-2.5 text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="rounded-md border border-border bg-card px-2.5 py-1 text-[10px] font-semibold text-foreground shadow-sm">
                Public Website
              </span>
              <span className="h-px w-4 bg-primary/50" aria-hidden="true" />
              <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary-ink">
                12-Role Portal
              </span>
            </div>
            <div className="mx-auto h-3 w-px bg-primary/40" aria-hidden="true" />
            <div className="grid grid-cols-3 gap-1.5">
              {["QR Events", "Approvals", "Tasks", "Chat", "CertifyAI", "RAG Copilot"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-card/90 px-1.5 py-1.5 text-[9px] font-medium text-muted-foreground shadow-xs"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
            <div className="mx-auto h-3 w-px bg-primary/40" aria-hidden="true" />
            <div className="inline-block rounded-md border border-border bg-card px-3 py-1 font-mono text-[9px] font-medium text-foreground/85 shadow-sm">
              PostgreSQL · RLS · pgvector · Groq
            </div>
          </div>
        )}

        {motif === "netsense" && (
          <div className="w-full max-w-[230px] space-y-2.5 text-center">
            <div className="grid grid-cols-3 gap-1.5">
              {["Ethernet", "5G USB", "Wi-Fi"].map((wan, idx) => (
                <span
                  key={wan}
                  className={`rounded-md border px-2 py-1 text-[9px] font-semibold ${
                    idx === 0
                      ? "border-primary/45 bg-primary/15 text-foreground"
                      : "border-border bg-card/85 text-muted-foreground"
                  }`}
                >
                  {wan}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-center gap-6" aria-hidden="true">
              <span className="h-3 w-px bg-primary/50" />
              <span className="h-3 w-px bg-border" />
              <span className="h-3 w-px bg-border" />
            </div>
            <div className="rounded-lg border border-primary/40 bg-card px-3 py-2 shadow-sm">
              <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                L3 Failover Engine
              </div>
              <div className="mt-0.5 text-sm font-bold text-foreground">&lt; 15 ms switch</div>
            </div>
            <div className="font-mono text-[9px] text-muted-foreground">
              Captive Check · Anti-Flap Hysteresis
            </div>
          </div>
        )}

        {motif === "urban-eye" && (
          <div className="w-full max-w-[235px] space-y-2.5 text-center">
            <div className="relative rounded-xl border border-border bg-card/90 p-3 shadow-sm">
              <div className="grid grid-cols-4 gap-2">
                {["C1", "C2", "C3", "C4"].map((corridor, idx) => (
                  <div key={corridor} className="flex flex-col items-center gap-1.5">
                    <span className="font-mono text-[8px] text-muted-foreground">{corridor}</span>
                    <span className="h-6 w-px bg-border" aria-hidden="true" />
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        idx === 1 ? "bg-primary ring-4 ring-primary/20" : "bg-foreground/30"
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2.5 border-t border-border/70 pt-2 font-mono text-[9px] text-muted-foreground">
                12 simulated buses · 4 corridors
              </div>
            </div>
            <div className="inline-block rounded-md border border-primary/35 bg-primary/10 px-2.5 py-1 text-[9px] font-semibold text-foreground/85">
              Cross-bus consensus · 3D digital twin
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
