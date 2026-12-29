import { Check, Eye, Globe, Layers, Radio } from "lucide-react";
import {
  CaseStudyCard,
  CaseStudyFooterTakeaway,
  CaseStudyPillList,
  CaseStudyProblemBox,
} from "../CaseStudyUI";

export function UrbanEyeCaseStudy() {
  return (
    <div className="space-y-10">
      <section className="grid gap-3 rounded-2xl border border-border bg-secondary/40 p-4 sm:grid-cols-3">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">12</div>
          <div className="text-[11px] text-muted-foreground">Simulated fleet buses</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">4</div>
          <div className="text-[11px] text-muted-foreground">Real road corridors</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">Top 5</div>
          <div className="text-[11px] text-muted-foreground">Code Yudh 2026</div>
        </div>
      </section>

      <CaseStudyProblemBox
        eyebrow="Problem Context (BEL SIH26124)"
        intro="Manual road inspection surveys are expensive, slow, and miss fast-developing hazards:"
        causes={[
          "Dedicated survey vehicles only cover routes occasionally",
          "Single-camera detections produce frequent false positives",
          "Municipal teams lack a live spatial view of corridor health",
        ]}
        consequencesIntro="Result:"
        consequences={[
          "Delayed maintenance and unsafe road segments",
          "No prioritized data to guide repair crews",
        ]}
      />

      <section className="grid gap-5 md:grid-cols-2">
        <CaseStudyCard
          title={
            <>
              <Radio className="h-4 w-4 text-primary" aria-hidden="true" />
              Distributed Fleet Sensing
            </>
          }
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            Designed around repurposing existing public transport fleets as mobile sensing nodes,
            streaming detections and telemetry over Socket.IO into a FastAPI and Node.js backend.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Eye className="h-4 w-4 text-primary" aria-hidden="true" />
              Verification &amp; Health Scoring
            </>
          }
        >
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• YOLOv8-based hazard detection pipeline</li>
            <li>• Geospatial event correlation across overlapping trips</li>
            <li>• Cross-bus verification reduces isolated false positives</li>
          </ul>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
              3D Digital Twin
            </>
          }
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            Interactive Deck.gl and MapLibre GL interface visualizing 12 simulated buses moving
            across 4 real road corridors, surfacing live events, road-health scores, and incident
            history.
          </p>
        </CaseStudyCard>

        <CaseStudyCard
          title={
            <>
              <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
              Incident &amp; Maintenance Workflow
            </>
          }
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            Aggregates repeated reports into prioritized corridor incidents alongside AI-assisted
            maintenance recommendations for city operators.
          </p>
        </CaseStudyCard>
      </section>

      <section className="rounded-2xl border border-primary/20 bg-primary/5 p-5 text-sm text-muted-foreground">
        <p className="flex items-start gap-2">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <strong className="text-foreground">Prototype transparency:</strong> The 12 buses run as
            a simulation across 4 real road corridors to demonstrate ingestion, correlation, and
            visualization. It is a co-developed prototype, not a city-wide deployment.
          </span>
        </p>
      </section>

      <CaseStudyPillList
        title="Future Roadmap"
        items={[
          "Edge deployment on live bus dashcams",
          "Field calibration across night and rain conditions",
          "Municipal work-order ticketing integration",
        ]}
      />

      <CaseStudyFooterTakeaway
        title="Recognition"
        summary="Co-developed for BEL's SIH26124 problem statement and placed Top 5 at Code Yudh 2026, Chandigarh University."
        quote="Turning everyday transit fleets into road-health sensors."
      />
    </div>
  );
}
