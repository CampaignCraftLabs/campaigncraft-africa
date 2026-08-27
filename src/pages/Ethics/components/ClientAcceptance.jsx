import { AlertCircle, CheckCircle2, ShieldCheck, X } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import {
  CLIENT_ACCEPTANCE_CRITERIA,
  ENGAGEMENT_DECISIONS,
} from "../../../data/ethicsContent";
import "./ClientAcceptance.css";

const DECISION_ICONS = [CheckCircle2, ShieldCheck, AlertCircle, X];

export default function ClientAcceptance() {
  return (
    <section
      id="client-acceptance"
      className="client-acceptance section-block"
      aria-labelledby="client-acceptance-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Client acceptance rules"
            title="Not every mandate should become an engagement."
            description="Before work begins, CampaignCraft Africa reviews authority, purpose, conflicts, evidence, data provenance, operational readiness and ethical compatibility."
            titleId="client-acceptance-title"
          />
        </Reveal>

        <div className="client-acceptance__criteria">
          {CLIENT_ACCEPTANCE_CRITERIA.map((criterion, index) => (
            <Reveal
              key={criterion.title}
              className="client-acceptance__criterion"
              delay={index * 0.025}
              amount={0.1}
            >
              <span aria-hidden="true">
                <CheckCircle2 size={20} />
              </span>
              <div>
                <h3>{criterion.title}</h3>
                <p>{criterion.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="client-acceptance__decision-section">
          <Reveal className="client-acceptance__decision-intro">
            <p className="eyebrow">Possible screening decisions</p>
            <h3>A clear decision—with reasons and conditions where needed.</h3>
            <p>
              Acceptance is not automatic. A prospect may be approved, limited,
              referred for specialist review or declined before commercial work
              begins.
            </p>
          </Reveal>

          <div className="client-acceptance__decisions">
            {ENGAGEMENT_DECISIONS.map((decision, index) => {
              const Icon = DECISION_ICONS[index] ?? ShieldCheck;

              return (
                <Reveal
                  key={decision.status}
                  className={`client-acceptance__decision client-acceptance__decision--${index + 1}`}
                  delay={index * 0.04}
                  amount={0.1}
                >
                  <span aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h4>{decision.status}</h4>
                    <p>{decision.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
