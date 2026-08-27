import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import "./AboutCTA.css";

export default function AboutCTA() {
  return (
    <section className="about-cta section-block" aria-labelledby="about-cta-title">
      <div className="container">
        <Reveal className="about-cta__panel">
          <div className="about-cta__copy">
            <p className="eyebrow">The recommended first step</p>
            <h2 id="about-cta-title">Clarity is the first act of credible leadership.</h2>
            <p>
              Begin with a Campaign Clarity Audit to understand your current
              position, urgent risks, strongest opportunities and the practical
              steps required for the next 30 and 90 days.
            </p>
          </div>

          <div className="about-cta__actions">
            <Link className="button button--accent" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link className="about-cta__conversation" to={ROUTES.contact}>
              Start a Conversation
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
