import { AlertCircle, CheckCircle2, X } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { AUDIT_SUITABILITY } from "../../../data/auditContent";
import "./AuditSuitability.css";

export default function AuditSuitability() {
  return (
    <section
      className="audit-suitability section-block"
      aria-labelledby="audit-suitability-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Is the audit the right starting point?"
            title="Best suited to leaders who are ready for honest evidence and practical decisions."
            description="The audit works when the client can provide authority, context, evidence and responsible access. It is not designed to justify a predetermined narrative or promise an outcome."
            titleId="audit-suitability-title"
            align="center"
          />
        </Reveal>

        <div className="audit-suitability__grid">
          <Reveal className="audit-suitability__panel audit-suitability__panel--fit">
            <div className="audit-suitability__heading">
              <span aria-hidden="true">
                <CheckCircle2 size={24} />
              </span>
              <div>
                <p>Good fit</p>
                <h3>The audit is useful when…</h3>
              </div>
            </div>
            <ul>
              {AUDIT_SUITABILITY.suitable.map((item) => (
                <li key={item}>
                  <CheckCircle2 aria-hidden="true" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            className="audit-suitability__panel audit-suitability__panel--not-fit"
            delay={0.06}
          >
            <div className="audit-suitability__heading">
              <span aria-hidden="true">
                <X size={24} />
              </span>
              <div>
                <p>Not a fit</p>
                <h3>We will not proceed when…</h3>
              </div>
            </div>
            <ul>
              {AUDIT_SUITABILITY.unsuitable.map((item) => (
                <li key={item}>
                  <X aria-hidden="true" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="audit-suitability__notice" delay={0.08}>
          <AlertCircle aria-hidden="true" size={20} />
          <p>
            The Campaign Clarity Audit is a communication and digital-readiness
            assessment. Legal, electoral, security and specialist matters may
            require qualified independent professional advice.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
