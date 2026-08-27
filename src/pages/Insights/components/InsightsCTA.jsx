import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import "./InsightsCTA.css";

export default function InsightsCTA() {
  return (
    <section className="insights-cta section-block" aria-labelledby="insights-cta-title">
      <div className="container">
        <Reveal className="insights-cta__panel" amount={0.12}>
          <div>
            <p className="eyebrow">From insight to action</p>
            <h2 id="insights-cta-title">Your campaign needs more than good reading.</h2>
            <p>
              A Campaign Clarity Audit turns strategic questions into an
              evidence-based readiness picture, priority decisions and a
              practical action roadmap.
            </p>
          </div>
          <div className="insights-cta__actions">
            <Link className="button button--primary" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link className="button button--secondary" to={ROUTES.contact}>
              <MessageSquareText aria-hidden="true" size={18} />
              Start a conversation
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
