import { ShieldCheck, Target, Users } from "lucide-react";

import Reveal from "../common/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { TRUST_PILLARS } from "../../data/homepageContent";
import "./TrustStatement.css";

const iconMap = {
  target: Target,
  people: Users,
  shield: ShieldCheck,
};

export default function TrustStatement() {
  return (
    <section
      className="trust-statement section-block"
      aria-labelledby="trust-statement-title"
    >
      <div className="container trust-statement__layout">
        <Reveal className="trust-statement__intro">
          <SectionHeader
            eyebrow="Our operating principle"
            title="We do not begin with content. We begin with clarity."
            description="Before the first post, speech, website or campaign asset is produced, we establish what the campaign must achieve, who it must serve, what it must say and how trust will be protected."
            titleId="trust-statement-title"
          />

          <p className="trust-statement__promise">
            Turning vision into public trust means replacing scattered activity with a
            disciplined communication system.
          </p>
        </Reveal>

        <Reveal className="trust-statement__panel" delay={0.08}>
          <p className="trust-statement__panel-label">How trust is built</p>
          <ul className="trust-statement__pillars">
            {TRUST_PILLARS.map(({ icon, title, description }) => {
              const Icon = iconMap[icon];

              return (
                <li key={title} className="trust-statement__pillar">
                  <span className="trust-statement__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
