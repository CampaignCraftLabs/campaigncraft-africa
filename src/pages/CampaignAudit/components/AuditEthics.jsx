import { Shield, ShieldCheck } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import {
  ETHICAL_SCREENING_CHECKS,
  SCREENING_OUTCOMES,
} from "../../../data/auditContent";
import "./AuditEthics.css";

export default function AuditEthics() {
  return (
    <section
      className="audit-ethics section-block"
      aria-labelledby="audit-ethics-title"
    >
      <div className="container audit-ethics__grid">
        <Reveal className="audit-ethics__intro">
          <SectionHeader
            eyebrow="Ethical and conflict screening"
            title="Every audit begins with a professional fit decision."
            description="CampaignCraft Africa reviews authority, conflicts, legality, data sources, requested tactics and the client's acceptance of responsible communication standards before evidence collection begins."
            titleId="audit-ethics-title"
            theme="dark"
          />

          <div className="audit-ethics__principle">
            <Shield aria-hidden="true" size={23} />
            <p>
              Ethics before victory means we may approve, approve with
              conditions, require legal review or decline the engagement.
            </p>
          </div>
        </Reveal>

        <Reveal className="audit-ethics__screen" delay={0.06} amount={0.12}>
          <div className="audit-ethics__screen-heading">
            <ShieldCheck aria-hidden="true" size={24} />
            <div>
              <p>Screening standard</p>
              <h3>What must be established</h3>
            </div>
          </div>

          <ul>
            {ETHICAL_SCREENING_CHECKS.map((check) => (
              <li key={check}>
                <span aria-hidden="true" />
                {check}
              </li>
            ))}
          </ul>

          <div className="audit-ethics__outcomes">
            <p>Possible screening outcomes</p>
            <div>
              {SCREENING_OUTCOMES.map((outcome) => (
                <span key={outcome}>{outcome}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
