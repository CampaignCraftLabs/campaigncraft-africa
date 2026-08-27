import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import "./ServicesCTA.css";

export default function ServicesCTA() {
  return (
    <section className="services-cta section-block" aria-labelledby="services-cta-title">
      <div className="container">
        <Reveal className="services-cta__panel">
          <div className="services-cta__copy">
            <p className="eyebrow">The recommended first step</p>
            <h2 id="services-cta-title">
              Diagnose the campaign before choosing the solution.
            </h2>
            <p>
              A Campaign Clarity Audit identifies current strengths, urgent
              risks, practical opportunities and the service pathway most
              appropriate for the next 30 and 90 days.
            </p>
          </div>

          <div className="services-cta__actions">
            <Link className="button button--accent" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link className="services-cta__secondary" to={ROUTES.contact}>
              <MessageCircle aria-hidden="true" size={18} />
              Start a conversation
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
