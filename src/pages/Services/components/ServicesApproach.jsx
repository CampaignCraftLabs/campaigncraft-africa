import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { ROUTES } from "../../../data/siteNavigation";
import { SERVICE_CRAFT_STAGES } from "../../../data/servicesContent";
import "./ServicesApproach.css";

export default function ServicesApproach() {
  return (
    <section
      className="services-approach section-block"
      aria-labelledby="services-approach-title"
    >
      <div className="container">
        <div className="services-approach__header">
          <Reveal>
            <SectionHeader
              eyebrow="One delivery method"
              title="Every service follows the CRAFT Method™."
              description="The deliverables change, but the discipline remains the same: clarify the mandate, research the landscape, architect the system, forge the work, then track, adapt and transfer."
              titleId="services-approach-title"
            />
          </Reveal>
          <Reveal className="services-approach__action" delay={0.08}>
            <Link className="button button--secondary" to={ROUTES.craftMethod}>
              View the CRAFT Method™
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>
        </div>

        <ol className="services-approach__stages">
          {SERVICE_CRAFT_STAGES.map((stage, index) => (
            <li key={stage.letter}>
              <Reveal delay={Math.min(index * 0.05, 0.2)}>
                <span className="services-approach__letter" aria-hidden="true">
                  {stage.letter}
                </span>
                <div>
                  <h2>{stage.title}</h2>
                  <p>{stage.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="services-approach__trust" delay={0.1}>
          <ShieldCheck aria-hidden="true" size={24} />
          <div>
            <h2>Trust is the operating standard.</h2>
            <p>
              Recommendations are tested for truthfulness, evidence, respect,
              legal and ethical defensibility, data responsibility and public
              credibility.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
