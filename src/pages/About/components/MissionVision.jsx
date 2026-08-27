import { Flag, Sparkles, Telescope } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { ABOUT_FOUNDATIONS } from "../../../data/aboutContent";
import "./MissionVision.css";

const iconMap = {
  mission: Flag,
  vision: Telescope,
  promise: Sparkles,
};

export default function MissionVision() {
  return (
    <section
      className="mission-vision section-block"
      aria-labelledby="mission-vision-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Our foundation"
            title="A clear mission, a long-term vision and a promise we must earn."
            description="Our identity is built around responsible public communication: useful strategy, credible storytelling, modern systems and measurable public value."
            titleId="mission-vision-title"
            theme="dark"
          />
        </Reveal>

        <div className="mission-vision__grid">
          {ABOUT_FOUNDATIONS.map((item, index) => {
            const FoundationIcon = iconMap[item.icon];

            return (
              <Reveal
                className="mission-vision__card"
                delay={Math.min(index * 0.07, 0.16)}
                key={item.label}
              >
                <div className="mission-vision__icon" aria-hidden="true">
                  <FoundationIcon size={23} strokeWidth={1.8} />
                </div>
                <p className="mission-vision__label">{item.label}</p>
                <h3>{item.title}</h3>
                <p className="mission-vision__description">{item.description}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mission-vision__guiding-idea" delay={0.08}>
          <span aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <div>
            <p>Our guiding idea</p>
            <strong>
              Strategy gives the campaign direction. Stories make it human.
              Trust makes it credible.
            </strong>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
