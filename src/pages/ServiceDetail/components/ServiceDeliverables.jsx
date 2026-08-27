import { CheckCircle2, Layers3 } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import "./ServiceDeliverables.css";

export default function ServiceDeliverables({ service }) {
  return (
    <section
      className="service-deliverables section-block"
      aria-labelledby="service-deliverables-title"
    >
      <div className="container service-deliverables__layout">
        <Reveal className="service-deliverables__main">
          <SectionHeader
            eyebrow="Typical deliverables"
            title="A documented system the client can use."
            description="Final scope depends on the engagement, but deliverables are structured for clarity, client ownership and practical handover."
            titleId="service-deliverables-title"
          />

          <ul className="service-deliverables__list">
            {service.deliverables.map((deliverable) => (
              <li key={deliverable}>
                <CheckCircle2 aria-hidden="true" size={19} />
                <span>{deliverable}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="service-deliverables__engagement" delay={0.08}>
          <span className="service-deliverables__engagement-icon" aria-hidden="true">
            <Layers3 size={23} strokeWidth={1.8} />
          </span>
          <p className="eyebrow">Available engagement models</p>
          <h2>Commission the work at the right level.</h2>
          <p>
            This service can be delivered through one or more approved
            engagement models, depending on readiness, urgency and complexity.
          </p>
          <ul>
            {service.engagementOptions.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
