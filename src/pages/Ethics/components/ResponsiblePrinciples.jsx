import {
  CheckCircle2,
  MessageSquareText,
  SearchCheck,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { RESPONSIBLE_COMMUNICATION_PRINCIPLES } from "../../../data/ethicsContent";
import "./ResponsiblePrinciples.css";

const ICONS = {
  truth: ShieldCheck,
  evidence: SearchCheck,
  identity: MessageSquareText,
  dignity: Users,
  participation: Target,
  measurement: CheckCircle2,
};

export default function ResponsiblePrinciples() {
  return (
    <section
      id="responsible-communication"
      className="responsible-principles section-block"
      aria-labelledby="responsible-principles-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Responsible communication principles"
            title="Credible communication has a discipline behind it."
            description="These principles guide how CampaignCraft Africa researches, advises, creates, publishes, measures and responds on behalf of clients."
            titleId="responsible-principles-title"
          />
        </Reveal>

        <div className="responsible-principles__grid">
          {RESPONSIBLE_COMMUNICATION_PRINCIPLES.map((principle, index) => {
            const Icon = ICONS[principle.icon] ?? ShieldCheck;

            return (
              <Reveal
                key={principle.title}
                className="responsible-principles__card"
                delay={index * 0.035}
                amount={0.12}
              >
                <div className="responsible-principles__card-top">
                  <span className="responsible-principles__icon" aria-hidden="true">
                    <Icon size={23} />
                  </span>
                  <span className="responsible-principles__number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
                <div className="responsible-principles__standard">
                  <span>Working standard</span>
                  <p>{principle.standard}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
