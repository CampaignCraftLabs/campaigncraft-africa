import {
  ArrowUpRight,
  ClipboardCheck,
  GraduationCap,
  Layers3,
  RadioTower,
  Repeat2,
  Waypoints,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { ENGAGEMENT_MODELS } from "../../../data/servicesContent";
import "./ServicesEngagementModels.css";

const iconMap = {
  audit: ClipboardCheck,
  foundation: Layers3,
  retainer: Repeat2,
  command: RadioTower,
  technology: Waypoints,
  training: GraduationCap,
};

export default function ServicesEngagementModels() {
  return (
    <section
      className="engagement-models section-block"
      aria-labelledby="engagement-models-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="How clients engage us"
            title="Start at the level that matches your readiness and campaign complexity."
            description="The service pathway defines the capability. The engagement model defines how the work is commissioned, delivered and transferred to the client team."
            titleId="engagement-models-title"
          />
        </Reveal>

        <ul className="engagement-models__grid">
          {ENGAGEMENT_MODELS.map((model, index) => {
            const Icon = iconMap[model.icon];

            return (
              <li key={model.title}>
                <Reveal delay={Math.min(index * 0.04, 0.2)}>
                  <article className="engagement-model-card">
                    <span className="engagement-model-card__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <h2>{model.title}</h2>
                    <dl>
                      <div>
                        <dt>Best for</dt>
                        <dd>{model.bestFor}</dd>
                      </div>
                      <div>
                        <dt>Typical outcome</dt>
                        <dd>{model.outcome}</dd>
                      </div>
                    </dl>
                    <Link to={model.to}>
                      Explore starting point
                      <ArrowUpRight aria-hidden="true" size={17} />
                    </Link>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
