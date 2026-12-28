import { BarChart3, Check, Layers, Package, Zap } from "lucide-react";
import {
  CaseStudyCard,
  CaseStudyDot,
  CaseStudyFooterTakeaway,
  CaseStudyPillList,
  CaseStudyProblemBox,
} from "../CaseStudyUI";

export function DukaanDostCaseStudy() {
  return (
    <div className="space-y-12">
      <CaseStudyProblemBox
        eyebrow="Problem Context (Operational Gap)"
        intro="Small businesses heavily rely on WhatsApp for customer interaction, but replies are typically:"
        causes={[
          "Fully manual and time-consuming",
          "Repetitive (answering the same catalog and order queries daily)",
          "Inconsistent across staff and busy hours",
          "Hard to scale as order volume grows",
        ]}
        consequencesIntro="Resulting issues:"
        consequences={[
          "Delayed responses → lost customers",
          "High manual workload for shop owners",
          "No structured order capture or tracking",
          "Zero visibility into product demand trends",
        ]}
      />

      <section>
        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          System Approach
        </h4>
        <p className="mb-6 text-base leading-relaxed text-muted-foreground">
          Dukaan Dost transforms WhatsApp into a <strong>structured interaction system</strong>:
        </p>
        <blockquote className="mb-6 border-l-4 border-primary py-2 pl-6 text-lg font-medium italic text-foreground">
          "Every conversation follows a deterministic workflow instead of ad-hoc manual replies."
        </blockquote>
        <div className="grid gap-4 md:grid-cols-2">
          <CaseStudyCard title="Menu-Driven Architecture">
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>• Predictable numbered navigation</li>
              <li>• Fast responses with low user friction</li>
              <li>• Clear fallback prompts with no dead-end chats</li>
            </ul>
          </CaseStudyCard>
          <CaseStudyCard title="Why Deterministic Flows">
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>• Lower latency and predictable behavior</li>
              <li>• Easier debugging and maintenance</li>
              <li>• Ideal reliability for neighborhood retail workflows</li>
            </ul>
          </CaseStudyCard>
        </div>
      </section>

      <section>
        <h4 className="mb-6 text-xl font-bold tracking-tight">Core Interaction Pipeline</h4>
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
          <div className="relative ml-4 space-y-8 border-l-2 border-primary/20 pl-6">
            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-2 font-semibold text-primary">1. Main Menu Engine</h5>
              <p className="mb-3 text-sm text-foreground/85">
                Numeric options keep discovery simple across every device and literacy level.
              </p>
              <div className="rounded-lg border border-border bg-card p-3.5 font-mono text-xs leading-relaxed text-muted-foreground">
                Welcome to [Store Name]
                <br />
                Please choose an option:
                <br />
                1. View Products
                <br />
                2. Place an Order
                <br />
                3. Track an Order
                <br />
                4. Contact Support
              </div>
            </div>

            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-2 font-semibold text-primary">2. Product Browsing Flow</h5>
              <p className="text-sm text-muted-foreground">
                Customers browse categories and receive name, price, and availability directly
                inside chat, with zero app downloads needed.
              </p>
            </div>

            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-2 font-semibold text-primary">3. Order Placement Flow</h5>
              <p className="mb-3 text-sm text-foreground/85">
                Step-by-step checkout: select product → enter quantity → provide details → confirm.
              </p>
              <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-600/25 bg-emerald-600/10 px-3 py-2 font-mono text-xs font-medium text-emerald-800">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Order placed successfully (Order ID: #1234)
              </div>
            </div>

            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-2 font-semibold text-primary">4. Fallback & Recovery Logic</h5>
              <p className="text-sm text-muted-foreground">
                Invalid messages return guided help and redirect users back to the main menu
                cleanly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-primary/20 bg-card p-6 md:p-8">
        <h4 className="mb-4 text-xl font-bold tracking-tight">
          Shop Owner Dashboard & Control System
        </h4>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          Beyond customer messaging, Dukaan Dost gives store owners a centralized view of daily
          operations and demand:
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-secondary/40 p-5">
            <h5 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-foreground">
              <Package className="h-4 w-4 text-primary" aria-hidden="true" />
              Order Management
            </h5>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>• Today's orders with ID, customer, items, and status</li>
              <li>• Searchable history filtered by date or status</li>
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-secondary/40 p-5">
            <h5 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-foreground">
              <BarChart3 className="h-4 w-4 text-primary" aria-hidden="true" />
              Demand Insights
            </h5>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>• Highlights most-demanded and slow-moving items</li>
              <li>• Tracks product demand patterns over time</li>
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-secondary/40 p-5">
            <h5 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-foreground">
              <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
              Architecture
            </h5>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>• Node.js backend aggregates WhatsApp orders</li>
              <li>• Dashboard surfaces live operational views</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <CaseStudyCard
          title={
            <>
              <Zap className="h-4 w-4 text-primary" aria-hidden="true" />
              Business Impact
            </>
          }
        >
          <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <li>• Near-instant responses to routine customer queries</li>
            <li>• Reduced manual workload for store owners</li>
            <li>• Consistent ordering experience inside WhatsApp</li>
            <li>• Clearer inventory & demand decisions</li>
          </ul>
        </CaseStudyCard>
      </section>

      <CaseStudyPillList
        title="Future Roadmap"
        items={[
          "AI-based natural language intent detection",
          "UPI / online payment integration",
          "Automated delivery & dispatch alerts",
          "Multi-store inventory syncing",
        ]}
      />

      <CaseStudyFooterTakeaway
        title="Final Positioning"
        summary="Dukaan Dost is a two-sided system combining customer-facing WhatsApp automation with owner-facing operational visibility."
        quote="“Not just automating replies - enabling smarter business decisions.”"
      />
    </div>
  );
}
