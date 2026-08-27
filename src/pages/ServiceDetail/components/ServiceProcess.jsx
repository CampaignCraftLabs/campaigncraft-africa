import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { ROUTES } from "../../../data/siteNavigation";
import "./ServiceProcess.css";

export default function ServiceProcess({ service }) {
  return (
    <section
      className="service-process section-block"
      aria-labelledby="service-process-title"
    >
      <div className="container">
        <div className="service-process__header">
          <Reveal>
            <SectionHeader
              eyebrow="How the work moves"
              title={`How the CRAFT Method™ guides ${service.eyebrow.toLowerCase()}.`}
              description="The method keeps the engagement strategic, evidence-led, organised and transferable from the first decision to the final handover."
              titleId="service-process-title"
            />
          </Reveal>
          <Reveal className="service-process__action" delay={0.08}>
            <Link className="button button--secondary" to={ROUTES.craftMethod}>
              Explore the full method
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>
        </div>

        <ol className="service-process__timeline">
          {service.craftApplication.map((stage, index) => (
            <li key={stage.letter}>
              <Reveal delay={Math.min(index * 0.05, 0.2)}>
                <span className="service-process__letter" aria-hidden="true">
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

        <Reveal className="service-process__standard" delay={0.1}>
          <ShieldCheck aria-hidden="true" size={24} />
          <div>
            <h2>Trust remains the operating standard.</h2>
            <p>
              CampaignCraft Africa does not support misinformation, deepfakes,
              impersonation, intimidation, identity-based attacks, fake polls,
              bot networks, stolen databases or guaranteed-election claims.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
