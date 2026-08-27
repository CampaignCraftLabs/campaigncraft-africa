import { AlertCircle, Layers3, Shield, X } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { PROHIBITED_PRACTICE_GROUPS } from "../../../data/ethicsContent";
import "./ProhibitedPractices.css";

const ICONS = {
  fabrication: AlertCircle,
  synthetic: Layers3,
  abuse: Shield,
  inauthentic: X,
};

export default function ProhibitedPractices() {
  return (
    <section
      className="prohibited-practices section-block"
      aria-labelledby="prohibited-practices-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Non-negotiable red lines"
            title="Practices we will not design, distribute or defend."
            description="CampaignCraft Africa may pause, refuse or end work where a request creates material ethical, legal, safety, data or reputational risk."
            titleId="prohibited-practices-title"
            theme="dark"
          />
        </Reveal>

        <div className="prohibited-practices__grid">
          {PROHIBITED_PRACTICE_GROUPS.map((group, index) => {
            const Icon = ICONS[group.icon] ?? X;

            return (
              <Reveal
                key={group.title}
                className="prohibited-practices__card"
                delay={index * 0.045}
                amount={0.1}
              >
                <div className="prohibited-practices__heading">
                  <span className="prohibited-practices__icon" aria-hidden="true">
                    <Icon size={24} />
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <ul>
                  {group.practices.map((practice) => (
                    <li key={practice}>{practice}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="prohibited-practices__notice" delay={0.1}>
          <Shield aria-hidden="true" size={23} />
          <p>
            A client instruction, political urgency or competitive pressure does
            not override these standards. Where necessary, we will require
            correction, specialist review, a narrower scope or disengagement.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
