import { ArrowRight, MessageSquareText, SearchCheck } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import "./EthicsCTA.css";

export default function EthicsCTA() {
  return (
    <section className="ethics-cta section-block" aria-labelledby="ethics-cta-title">
      <div className="container">
        <Reveal className="ethics-cta__panel" amount={0.12}>
          <div className="ethics-cta__copy">
            <p className="eyebrow">Begin with clarity</p>
            <h2 id="ethics-cta-title">
              Build a campaign system you can explain, defend and trust.
            </h2>
            <p>
              The Campaign Clarity Audit examines strategy, messaging,
              reputation, technology, data and decision readiness before
              high-intensity activity begins.
            </p>
          </div>

          <div className="ethics-cta__actions">
            <Link className="button button--accent" to={ROUTES.campaignAudit}>
              <SearchCheck aria-hidden="true" size={18} />
              Request a Campaign Clarity Audit
            </Link>
            <Link className="ethics-cta__contact" to={ROUTES.contact}>
              <MessageSquareText aria-hidden="true" size={18} />
              Discuss an Ethics or Suitability Question
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
