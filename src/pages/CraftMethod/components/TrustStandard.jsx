import { ShieldCheck } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { TRUST_STANDARD } from "../../../data/craftMethodContent";
import CraftIcon from "./CraftIcon";
import "./TrustStandard.css";

export default function TrustStandard() {
  return (
    <section
      className="trust-standard section-block"
      aria-labelledby="trust-standard-title"
    >
      <div className="container">
        <div className="trust-standard__header">
          <Reveal>
            <SectionHeader
              eyebrow="The Trust Standard"
              title="Every recommendation must protect credibility—not only performance."
              description="Across all five phases, CampaignCraft Africa tests strategy, content, technology and measurement against six non-negotiable standards."
              titleId="trust-standard-title"
            />
          </Reveal>

          <Reveal className="trust-standard__statement" delay={0.08}>
            <ShieldCheck aria-hidden="true" size={28} />
            <div>
              <p>Trust is the operating standard.</p>
              <span>
                It shapes what we recommend, what we refuse, what we measure and
                what we are willing to defend publicly.
              </span>
            </div>
          </Reveal>
        </div>

        <div className="trust-standard__grid">
          {TRUST_STANDARD.map((standard, index) => (
            <Reveal
              className="trust-standard__card"
              key={standard.title}
              delay={(index % 3) * 0.05}
            >
              <span className="trust-standard__icon">
                <CraftIcon name={standard.icon} size={22} />
              </span>
              <div>
                <p className="trust-standard__number">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3>{standard.title}</h3>
                <p>{standard.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="trust-standard__boundary" delay={0.08}>
          <p>
            The method does not support misinformation, deepfakes,
            impersonation, intimidation, identity-based attacks, fake polls,
            manipulated public support, unlawful data use or guaranteed-election
            claims.
          </p>
          <span>
            CampaignCraft Africa does not guarantee election victory, virality,
            public acceptance or media coverage.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
