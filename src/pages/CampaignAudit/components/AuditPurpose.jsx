import { SearchCheck, ShieldCheck, Workflow } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { AUDIT_PURPOSE_PILLARS } from "../../../data/auditContent";
import "./AuditPurpose.css";

const PURPOSE_ICONS = Object.freeze({
  evidence: SearchCheck,
  independence: ShieldCheck,
  decisions: Workflow,
});

export default function AuditPurpose() {
  return (
    <section
      className="audit-purpose section-block"
      aria-labelledby="audit-purpose-title"
    >
      <div className="container audit-purpose__grid">
        <Reveal>
          <SectionHeader
            eyebrow="Why the audit exists"
            title="Replace campaign assumptions with evidence, priorities and accountable decisions."
            description="The audit is designed to show what is working, what is exposed, what leadership must decide and what should happen next—before more money, content or technology is committed."
            titleId="audit-purpose-title"
          />
        </Reveal>

        <div className="audit-purpose__content">
          <Reveal className="audit-purpose__statement" delay={0.05}>
            <p className="audit-purpose__statement-label">The operating principle</p>
            <blockquote>
              “Record evidence before assigning a score. Do not use memory or
              unsupported impressions as the only basis for a rating.”
            </blockquote>
            <p>
              This separates verified fact, client claim, observation and
              recommendation, giving leadership a clearer basis for action.
            </p>
          </Reveal>

          <div className="audit-purpose__pillars">
            {AUDIT_PURPOSE_PILLARS.map((pillar, index) => {
              const Icon = PURPOSE_ICONS[pillar.id];

              return (
                <Reveal
                  className="audit-purpose__pillar"
                  key={pillar.id}
                  delay={0.08 + index * 0.05}
                >
                  <span className="audit-purpose__pillar-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
