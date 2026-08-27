import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import "./CraftMethodCTA.css";

export default function CraftMethodCTA() {
  return (
    <section
      className="craft-method-cta section-block"
      aria-labelledby="craft-method-cta-title"
    >
      <div className="container">
        <Reveal className="craft-method-cta__panel">
          <div className="craft-method-cta__letters" aria-hidden="true">
            <span>C</span>
            <span>R</span>
            <span>A</span>
            <span>F</span>
            <span>T</span>
          </div>

          <div className="craft-method-cta__content">
            <p className="eyebrow">Begin with clarity</p>
            <h2 id="craft-method-cta-title">
              Give your next campaign a mandate, a method and a standard people
              can trust.
            </h2>
            <p>
              The Campaign Clarity Audit identifies the strategic, messaging,
              platform, reputation, technology and measurement priorities that
              should shape the first application of the CRAFT Method™.
            </p>
          </div>

          <div className="craft-method-cta__actions">
            <Link className="button button--accent" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link className="button craft-method-cta__secondary" to={ROUTES.contact}>
              <MessageCircle aria-hidden="true" size={18} />
              Speak with our team
            </Link>
          </div>

          <p className="craft-method-cta__tagline">Strategy. Stories. Trust.</p>
        </Reveal>
      </div>
    </section>
  );
}
