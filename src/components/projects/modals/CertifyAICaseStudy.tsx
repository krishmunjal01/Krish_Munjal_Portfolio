import { Check, Lock, Mail, Rocket, Settings2 } from "lucide-react";
import {
  CaseStudyCard,
  CaseStudyDot,
  CaseStudyFooterTakeaway,
  CaseStudyPillList,
  CaseStudyProblemBox,
} from "../CaseStudyUI";

export function CertifyAICaseStudy() {
  return (
    <div className="space-y-10">
      <CaseStudyProblemBox
        eyebrow="Problem Context"
        intro="In most college and professional events:"
        causes={[
          "Certificates are edited one by one in design tools",
          "Bulk exports often produce one giant PDF where participants search for their own name",
          "Distribution happens manually via individual emails",
        ]}
        consequencesIntro="This causes:"
        consequences={[
          "Hours of repetitive work for event volunteers",
          "Spelling, alignment, and duplicate-entry errors",
          "Delayed delivery after events conclude",
        ]}
      />

      <section>
        <h4 className="mb-5 text-xl font-bold tracking-tight">How the Workflow Runs</h4>
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
          <div className="relative ml-4 space-y-6 border-l-2 border-primary/20 pl-6">
            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-1 font-semibold text-primary-ink">
                1. Upload Template &amp; Save Fields Once
              </h5>
              <p className="text-sm text-muted-foreground">
                Upload a certificate template, visually place the Name and UID fields once, and save
                the layout so future batches stay perfectly aligned.
              </p>
            </div>
            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-1 font-semibold text-primary-ink">
                2. Import Excel Participant Sheet
              </h5>
              <p className="text-sm text-muted-foreground">
                Import participant rows containing Name, UID, and Email.
              </p>
            </div>
            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-1 font-semibold text-primary-ink">
                3. Generate &amp; Manually Review
              </h5>
              <p className="text-sm text-muted-foreground">
                Auto-generate every certificate, then review and adjust individual names or UIDs if
                anything needs fine-tuning.
              </p>
            </div>
            <div className="relative">
              <CaseStudyDot />
              <h5 className="mb-1 font-semibold text-primary-ink">
                4. Download ZIP or Email Individually
              </h5>
              <p className="text-sm text-muted-foreground">
                Export all certificates as a ZIP, or type a custom subject and email body so each
                participant receives only their own certificate.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <CaseStudyCard
          title={
            <>
              <Rocket className="h-4 w-4 text-primary" aria-hidden="true" />
              Live Usage Inside IEEE CUSB
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Integrated directly into the IEEE CUSB Digital Operations Platform, generating and
            emailing <strong>500+ personalized certificates</strong> for real branch events.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Settings2 className="h-4 w-4 text-primary" aria-hidden="true" />
              Why Manual Review Matters
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Long names and typos break rigid scripts. Keeping a fast manual adjustment step ensures
            every certificate looks clean before dispatch.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
              Private Individual Delivery
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Participants receive only their own certificate file via customizable email templates,
            never a shared folder or full ZIP.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Lock className="h-4 w-4 text-primary" aria-hidden="true" />
              Codebase Status
            </>
          }
        >
          <p className="text-sm text-muted-foreground">
            Kept private as an internal IEEE CIS CUSB tool powering live student-branch events.
          </p>
        </CaseStudyCard>
      </section>

      <section className="rounded-2xl border border-border bg-card/60 p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "Reusable saved field positions",
            "Excel batch imports",
            "Manual name & UID verification",
            "500+ personalized deliveries",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2.5 text-sm text-foreground/85">
              <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <CaseStudyPillList
        title="Future Roadmap"
        items={[
          "QR-based public verification portal",
          "Bounce & delivery retry dashboard",
          "Additional dynamic field types",
        ]}
      />

      <CaseStudyFooterTakeaway
        title="Summary"
        summary="Built to remove a painful multi-hour post-event bottleneck reliably inside live IEEE events."
        quote="Automating operations end-to-end, not just file exports."
      />
    </div>
  );
}
