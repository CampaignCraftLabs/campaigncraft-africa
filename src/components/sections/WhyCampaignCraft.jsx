import {
  BarChart3,
  Compass,
  Globe2,
  GraduationCap,
  Layers3,
  ShieldCheck,
} from "lucide-react";

import Reveal from "../common/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { WHY_CAMPAIGNCRAFT } from "../../data/homepageContent";
import "./WhyCampaignCraft.css";

const iconMap = {
  strategy: Compass,
  integrated: Layers3,
  context: Globe2,
  ethics: ShieldCheck,
  evidence: BarChart3,
  transfer: GraduationCap,
};

export default function WhyCampaignCraft() {
  return (
    <section
      className="why-campaigncraft section-block"
      aria-labelledby="why-campaigncraft-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Why CampaignCraft Africa"
            title="A disciplined partner for communication that carries public responsibility."
            description="We combine strategy, storytelling, technology and performance intelligence in one calm, accountable campaign system—without sacrificing ethics for attention."
            titleId="why-campaigncraft-title"
          />
        </Reveal>

        <div className="why-campaigncraft__layout">
          <Reveal className="why-campaigncraft__principle" delay={0.04}>
            <div className="why-campaigncraft__principle-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p className="why-campaigncraft__principle-label">Our operating belief</p>
            <blockquote>
              The strongest campaign communication is not the loudest. It is the
              clearest, most credible and best organised.
            </blockquote>
            <p>
              That belief shapes how we research, advise, create, measure and
              transfer knowledge to every client team.
            </p>
          </Reveal>

          <div className="why-campaigncraft__grid">
            {WHY_CAMPAIGNCRAFT.map((item, index) => {
              const Icon = iconMap[item.icon];

              return (
                <Reveal
                  className="why-campaigncraft__card"
                  delay={Math.min(index * 0.05, 0.25)}
                  key={item.title}
                >
                  <div className="why-campaigncraft__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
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
