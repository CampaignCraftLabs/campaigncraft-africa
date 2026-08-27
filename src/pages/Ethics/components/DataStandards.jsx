import {
  AlertCircle,
  CheckCircle2,
  Layers3,
  SearchCheck,
  ShieldCheck,
  Target,
  UsersRound,
  Workflow,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { DATA_STANDARDS } from "../../../data/ethicsContent";
import "./DataStandards.css";

const ICONS = {
  ownership: Layers3,
  lawful: CheckCircle2,
  minimum: Target,
  access: ShieldCheck,
  choice: UsersRound,
  retention: Workflow,
  incident: AlertCircle,
  targeting: SearchCheck,
};

export default function DataStandards() {
  return (
    <section
      id="data-and-privacy"
      className="data-standards section-block"
      aria-labelledby="data-standards-title"
    >
      <div className="container">
        <div className="data-standards__intro">
          <Reveal>
            <SectionHeader
              eyebrow="Data, privacy and technology"
              title="Campaign data must remain lawful, controlled and explainable."
              description="Responsible digital campaigning begins with ownership, purpose, access discipline and respect for the people behind every record."
              titleId="data-standards-title"
            />
          </Reveal>

          <Reveal className="data-standards__ownership" delay={0.08}>
            <span className="data-standards__ownership-icon" aria-hidden="true">
              <ShieldCheck size={26} />
            </span>
            <p className="eyebrow">Default ownership position</p>
            <h3>Client-owned infrastructure. Role-based agency access.</h3>
            <p>
              Official accounts, domains, contact systems, analytics and
              recovery methods should remain under client control with a
              documented handover path.
            </p>
          </Reveal>
        </div>

        <div className="data-standards__grid">
          {DATA_STANDARDS.map((standard, index) => {
            const Icon = ICONS[standard.icon] ?? ShieldCheck;

            return (
              <Reveal
                key={standard.title}
                className="data-standards__card"
                delay={index * 0.03}
                amount={0.1}
              >
                <span className="data-standards__icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <div>
                  <h3>{standard.title}</h3>
                  <p>{standard.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="data-standards__safety-note" delay={0.1}>
          <p>
            <strong>Do not send:</strong> passwords, secret recovery codes,
            banking credentials, unlawfully obtained databases or unnecessary
            sensitive personal information through public website forms.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
