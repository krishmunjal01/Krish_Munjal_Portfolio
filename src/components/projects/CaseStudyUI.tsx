import type { ReactNode } from "react";

export function CaseStudyDot() {
  return (
    <span
      aria-hidden="true"
      className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-card bg-primary ring-4 ring-background"
    />
  );
}

export function CaseStudyProblemBox({
  eyebrow = "Problem Context",
  intro,
  causes,
  consequencesIntro,
  consequences,
}: {
  eyebrow?: string;
  intro: string;
  causes: string[];
  consequencesIntro: string;
  consequences: string[];
}) {
  return (
    <section>
      <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-6 md:p-8">
        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-destructive">
          {eyebrow}
        </h4>
        <p className="mb-4 text-sm leading-relaxed text-foreground/85 md:text-base">{intro}</p>
        <ul className="mb-6 space-y-2 text-sm text-muted-foreground">
          {causes.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive/60" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-foreground/85 md:text-base">
          {consequencesIntro}
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {consequences.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive/60" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CaseStudyFooterTakeaway({
  title,
  summary,
  quote,
}: {
  title: string;
  summary: string;
  quote: string;
}) {
  return (
    <section className="pb-4 pt-2 text-center">
      <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
        {title}
      </h4>
      <p className="mx-auto mb-6 max-w-2xl text-sm text-muted-foreground">{summary}</p>
      <div className="inline-block rounded-2xl bg-primary px-6 py-4 text-base font-bold tracking-wide text-primary-foreground premium-shadow sm:px-8 sm:text-lg">
        {quote}
      </div>
    </section>
  );
}

export function CaseStudyPillList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary-ink">
        {title}
      </h4>
      <div className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-sm font-medium text-muted-foreground"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

export function CaseStudyCard({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card/60 p-6">
      <h5 className="mb-3 flex items-center gap-2 font-semibold text-foreground">{title}</h5>
      {children}
    </div>
  );
}
