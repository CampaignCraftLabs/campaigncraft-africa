import { ArrowRight, Check, ShieldCheck, X } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../common/Reveal";
import SectionHeader from "../ui/SectionHeader";
import {
  ETHICAL_COMMITMENTS,
  ETHICAL_RED_LINES,
} from "../../data/homepageContent";
import { ROUTES } from "../../data/siteNavigation";
import "./EthicalCommitment.css";

export default function EthicalCommitment() {
  return (
    <section
      className="ethical-commitment section-block"
      aria-labelledby="ethical-commitment-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Ethics and standards"
            title="Trust is not a campaign tactic. It is the standard."
            description="CampaignCraft Africa supports lawful, truthful and responsible public communication. We will not trade credibility, public safety or democratic integrity for reach, pressure or short-term advantage."
            titleId="ethical-commitment-title"
            theme="dark"
          />
        </Reveal>

        <div className="ethical-commitment__layout">
          <Reveal className="ethical-commitment__red-lines" delay={0.06}>
            <div className="ethical-commitment__panel-heading">
              <div className="ethical-commitment__heading-icon" aria-hidden="true">
                <X size={22} />
              </div>
              <div>
                <p>Clear red lines</p>
                <h3>Practices we do not support</h3>
              </div>
            </div>

            <ul>
              {ETHICAL_RED_LINES.map((item) => (
                <li key={item}>
                  <X aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ethical-commitment__standards" delay={0.12}>
            <div className="ethical-commitment__panel-heading">
              <div
                className="ethical-commitment__heading-icon ethical-commitment__heading-icon--positive"
                aria-hidden="true"
              >
                <ShieldCheck size={22} />
              </div>
              <div>
                <p>How we work</p>
                <h3>Standards built into delivery</h3>
              </div>
            </div>

            <ul>
              {ETHICAL_COMMITMENTS.map((item) => (
                <li key={item.title}>
                  <Check aria-hidden="true" size={18} />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="ethical-commitment__note">
              <p>
                We do not guarantee election victory, virality, public acceptance
                or media coverage. We provide disciplined strategy, responsible
                execution and honest reporting.
              </p>
              <Link to={ROUTES.ethics}>
                Read our full ethical standards
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
