import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import "./ServiceDetailCTA.css";

export default function ServiceDetailCTA({ service }) {
  return (
    <section
      className="service-detail-cta section-block"
      aria-labelledby="service-detail-cta-title"
    >
      <div className="container">
        <Reveal className="service-detail-cta__panel">
          <div>
            <p className="eyebrow">Recommended next step</p>
            <h2 id="service-detail-cta-title">
              Confirm the problem before commissioning {service.eyebrow.toLowerCase()}.
            </h2>
            <p>
              A Campaign Clarity Audit reviews the current strategy, messaging,
              platforms, content, community, reputation, technology and data
              practices, then identifies the most useful next move.
            </p>
          </div>

          <div className="service-detail-cta__actions">
            <Link className="button button--accent" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link className="service-detail-cta__contact" to={ROUTES.contact}>
              <MessageCircle aria-hidden="true" size={18} />
              Start a conversation
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
