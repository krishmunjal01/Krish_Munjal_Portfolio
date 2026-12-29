import { Check, FileSpreadsheet, Package, Receipt, Trophy } from "lucide-react";
import {
  CaseStudyCard,
  CaseStudyFooterTakeaway,
  CaseStudyPillList,
  CaseStudyProblemBox,
} from "../CaseStudyUI";

export function DukaanDostCaseStudy() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-primary/25 bg-primary/5 p-5">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
          <Trophy className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Selected for the State-Level OpenAI Buildathon</span>
        </div>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Early Python prototype designed to reduce manual bookkeeping for local kirana stores.
        </p>
      </section>

      <CaseStudyProblemBox
        eyebrow="Problem Context"
        intro="Many small kirana stores manage daily operations with handwritten registers and phone calls:"
        causes={[
          "Errors in manual billing and total calculation",
          "Missed or misread customer orders",
          "No simple view of remaining stock",
        ]}
        consequencesIntro="Result:"
        consequences={[
          "Time lost on repetitive daily bookkeeping",
          "Stockouts and inaccurate pricing records",
        ]}
      />

      <section className="grid gap-5 md:grid-cols-3">
        <CaseStudyCard
          title={
            <>
              <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />
              Python + CSV Core
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Lightweight Python application (<code>app.py</code>) backed by Pandas and flat CSV data
            (<code>products.csv</code>, <code>orders.csv</code>, <code>offers.csv</code>) for zero
            database setup.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Receipt className="h-4 w-4 text-primary" aria-hidden="true" />
              Orders &amp; Billing
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Supports structured WhatsApp-oriented ordering flows and itemized bill calculation for
            daily customer orders.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Package className="h-4 w-4 text-primary" aria-hidden="true" />
              Inventory Tracking
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Tracks available stock quantities and basic low-inventory awareness without complex ERP
            overhead.
          </p>
        </CaseStudyCard>
      </section>

      <section className="rounded-2xl border border-border bg-card/60 p-5 text-sm text-muted-foreground">
        <p className="flex items-start gap-2">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <strong className="text-foreground">Scope note:</strong> This repo is an early Python
            prototype. Automatic offer application, cash/UPI payment handling, and AI intent
            automation are planned future additions and are intentionally listed under the roadmap.
          </span>
        </p>
      </section>

      <CaseStudyPillList
        title="Future Roadmap"
        items={[
          "Automatic offer and discount rules",
          "Cash and UPI payment handling",
          "AI-based natural-language order parsing",
          "Persistent database and owner web dashboard",
        ]}
      />

      <CaseStudyFooterTakeaway
        title="Summary"
        summary="A simple, practical early prototype built around tools small shopkeepers already understand."
        quote="Simple automation beats software nobody uses."
      />
    </div>
  );
}
