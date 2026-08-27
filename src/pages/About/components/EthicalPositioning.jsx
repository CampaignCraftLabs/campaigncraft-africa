import { ArrowRight, Check, Shield, X } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import {
  ETHICAL_REFUSALS,
  ETHICAL_STANDARDS,
} from "../../../data/aboutContent";
import { ROUTES } from "../../../data/siteNavigation";
import "./EthicalPositioning.css";

export default function EthicalPositioning() {
  return (
    <section
      className="ethical-positioning section-block"
      aria-labelledby="ethical-positioning-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Ethical positioning"
            title="We help lawful clients communicate their vision and evidence. We do not support winning at all costs."
            description="Public communication carries public responsibility. Our standards protect truthfulness, human dignity, participation, client ownership and honest learning throughout the engagement."
            titleId="ethical-positioning-title"
            theme="dark"
          />
        </Reveal>

        <div className="ethical-positioning__layout">
          <Reveal className="ethical-positioning__panel" delay={0.06}>
            <div className="ethical-positioning__panel-heading">
              <span className="ethical-positioning__icon ethical-positioning__icon--positive" aria-hidden="true">
                <Shield size={22} strokeWidth={1.8} />
              </span>
              <div>
                <p>Standards we protect</p>
                <h3>Responsible communication by design</h3>
              </div>
            </div>

            <ul className="ethical-positioning__standards">
              {ETHICAL_STANDARDS.map((item) => (
                <li key={item.title}>
                  <Check aria-hidden="true" size={18} />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ethical-positioning__panel" delay={0.12}>
            <div className="ethical-positioning__panel-heading">
              <span className="ethical-positioning__icon ethical-positioning__icon--negative" aria-hidden="true">
                <X size={22} strokeWidth={1.8} />
              </span>
              <div>
                <p>Clear red lines</p>
                <h3>Practices we will not support</h3>
              </div>
            </div>

            <ul className="ethical-positioning__refusals">
              {ETHICAL_REFUSALS.map((item) => (
                <li key={item}>
                  <X aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="ethical-positioning__footer" delay={0.08}>
          <p>
            CampaignCraft Africa does not guarantee election victory, virality,
            public acceptance or media coverage. We provide disciplined strategy,
            responsible execution, secure systems and honest reporting.
          </p>
          <Link to={ROUTES.ethics}>
            Read our complete Ethics and Standards
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
