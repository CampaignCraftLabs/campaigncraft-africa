import {
  AlertCircle,
  Compass,
  Layers3,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  Workflow,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { AUDIT_ASSESSMENT_AREAS } from "../../../data/auditContent";
import "./AuditAssessmentAreas.css";

const AREA_ICONS = Object.freeze({
  target: Target,
  badge: Sparkles,
  message: MessageCircle,
  layers: Layers3,
  globe: Compass,
  users: UsersRound,
  "shield-alert": AlertCircle,
  lock: ShieldCheck,
  chart: Workflow,
});

export default function AuditAssessmentAreas() {
  return (
    <section
      className="audit-areas section-block"
      id="what-we-review"
      aria-labelledby="audit-areas-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="What we review"
            title="Nine connected dimensions of campaign readiness."
            description="Each dimension is reviewed against available evidence and weighted as part of the overall readiness assessment. The examples below show the focus of each area, not an exhaustive checklist."
            titleId="audit-areas-title"
            align="center"
          />
        </Reveal>

        <div className="audit-areas__grid">
          {AUDIT_ASSESSMENT_AREAS.map((area, index) => {
            const Icon = AREA_ICONS[area.icon];

            return (
              <Reveal
                className="audit-areas__card"
                key={area.id}
                delay={(index % 3) * 0.05}
                amount={0.12}
              >
                <div className="audit-areas__card-topline">
                  <span className="audit-areas__number">{area.number}</span>
                  <span className="audit-areas__weight">
                    Weight <strong>{area.weight}</strong>
                  </span>
                </div>

                <span className="audit-areas__icon" aria-hidden="true">
                  <Icon size={23} />
                </span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>

                <ul aria-label={`${area.title} example checks`}>
                  {area.checks.map((check) => (
                    <li key={check}>{check}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
