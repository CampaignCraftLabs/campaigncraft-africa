import { ArrowDownRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import { ROUTES } from "../../../data/siteNavigation";
import { CRAFT_PHASES } from "../../../data/craftMethodContent";
import "./CraftMethodHero.css";

export default function CraftMethodHero() {
  return (
    <section className="craft-page-hero" aria-labelledby="craft-page-title">
      <div className="container craft-page-hero__grid">
        <div className="craft-page-hero__content">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", to: ROUTES.home },
              { label: "CRAFT Method™" },
            ]}
          />

          <Reveal>
            <p className="eyebrow craft-page-hero__eyebrow">
              Our signature methodology
            </p>
            <h1 id="craft-page-title">
              A disciplined method for turning public vision into trusted
              action.
            </h1>
            <p className="craft-page-hero__lead">
              The CRAFT Method™ gives every CampaignCraft Africa engagement a
              clear path from mandate and evidence to strategy, execution,
              learning and client capability.
            </p>
          </Reveal>

          <Reveal className="craft-page-hero__actions" delay={0.08}>
            <a className="button button--accent" href="#five-phases">
              Explore the five phases
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <Link className="craft-page-hero__text-link" to={ROUTES.campaignAudit}>
              Begin with a Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>

          <Reveal className="craft-page-hero__standard" delay={0.12}>
            <ShieldCheck aria-hidden="true" size={21} />
            <p>
              Trust is not a final-stage check. It is the operating standard
              applied across every phase.
            </p>
          </Reveal>
        </div>

        <Reveal className="craft-page-hero__framework" delay={0.12} amount={0.1}>
          <div className="craft-page-hero__framework-header">
            <p>CRAFT Method™</p>
            <span>Strategy. Stories. Trust.</span>
          </div>

          <ol className="craft-page-hero__phase-list">
            {CRAFT_PHASES.map((phase) => (
              <li key={phase.id}>
                <a href={`#${phase.id}`}>
                  <span className="craft-page-hero__letter" aria-hidden="true">
                    {phase.letter}
                  </span>
                  <span>
                    <small>{phase.number}</small>
                    <strong>{phase.title}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ol>

          <div className="craft-page-hero__trust-line">
            <span aria-hidden="true" />
            <p>Trust is the standard across C · R · A · F · T</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
