import { CheckCircle2 } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { AUDIT_PROCESS } from "../../../data/auditContent";
import "./AuditProcess.css";

export default function AuditProcess() {
  return (
    <section
      className="audit-process section-block"
      aria-labelledby="audit-process-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="How the audit works"
            title="A disciplined path from qualification to implementation."
            description="The workflow protects the quality of the evidence, the independence of the findings and the client's ability to act on the recommendations."
            titleId="audit-process-title"
          />
        </Reveal>

        <ol className="audit-process__list">
          {AUDIT_PROCESS.map((step, index) => (
            <Reveal
              className="audit-process__item"
              key={step.number}
              delay={(index % 2) * 0.05}
              amount={0.16}
            >
              <div className="audit-process__marker" aria-hidden="true">
                <span>{step.number}</span>
              </div>
              <div className="audit-process__copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="audit-process__output">
                  <CheckCircle2 aria-hidden="true" size={17} />
                  <span>Output: {step.output}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
