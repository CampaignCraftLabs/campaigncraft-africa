import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../common/Reveal";
import { ROUTES } from "../../data/siteNavigation";
import "./FinalCTA.css";

export default function FinalCTA() {
  return (
    <section className="final-cta section-block" aria-labelledby="final-cta-title">
      <div className="container">
        <Reveal className="final-cta__panel">
          <div className="final-cta__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="final-cta__content">
            <p className="eyebrow">Build from clarity</p>
            <h2 id="final-cta-title">
              Turn your communication challenge into a clear strategic mandate.
            </h2>
            <p>
              Begin with a Campaign Clarity Audit or speak with our team about
              the objective, audience, risks and systems behind your next public
              campaign.
            </p>
          </div>

          <div className="final-cta__actions">
            <Link className="button button--accent" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link className="button final-cta__secondary" to={ROUTES.contact}>
              <MessageCircle aria-hidden="true" size={18} />
              Start a conversation
            </Link>
          </div>

          <p className="final-cta__tagline">Strategy. Stories. Trust.</p>
        </Reveal>
      </div>
    </section>
  );
}
