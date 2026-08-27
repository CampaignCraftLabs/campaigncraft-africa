import {
  Flag,
  Layers3,
  MessageSquareText,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import {
  AUDIT_DELIVERABLES,
  READINESS_SCALE,
} from "../../../data/auditContent";
import "./AuditDeliverables.css";

const DELIVERABLE_ICONS = Object.freeze({
  "executive-findings": MessageSquareText,
  "readiness-score": Target,
  "evidence-risk": ShieldCheck,
  "priority-matrix": Layers3,
  "thirty-day-plan": Flag,
  "ninety-day-roadmap": Workflow,
});

export default function AuditDeliverables() {
  return (
    <section
      className="audit-deliverables section-block"
      aria-labelledby="audit-deliverables-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="What you receive"
            title="A decision system—not a folder of observations."
            description="The final audit package connects evidence, readiness, risk and implementation so leadership can decide what to correct, what to build and what to defer."
            titleId="audit-deliverables-title"
            theme="dark"
          />
        </Reveal>

        <div className="audit-deliverables__layout">
          <div className="audit-deliverables__grid">
            {AUDIT_DELIVERABLES.map((deliverable, index) => {
              const Icon = DELIVERABLE_ICONS[deliverable.id];

              return (
                <Reveal
                  className="audit-deliverables__card"
                  key={deliverable.id}
                  delay={(index % 2) * 0.05}
                >
                  <span className="audit-deliverables__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3>{deliverable.title}</h3>
                  <p>{deliverable.description}</p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="audit-deliverables__scale" delay={0.08} amount={0.12}>
            <p className="audit-deliverables__scale-eyebrow">
              Overall readiness interpretation
            </p>
            <h3>One score. Four clear decision states.</h3>
            <p className="audit-deliverables__scale-copy">
              Scores are meaningful only when supported by evidence and the
              underlying risks are explained.
            </p>

            <ol>
              {READINESS_SCALE.map((level) => (
                <li key={level.label}>
                  <span>{level.range}</span>
                  <div>
                    <strong>{level.label}</strong>
                    <p>{level.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
