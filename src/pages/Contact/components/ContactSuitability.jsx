import {
  CheckCircle2,
  ClipboardList,
  ShieldX,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import {
  CONTACT_GOOD_FIT,
  CONTACT_NOT_SUITABLE,
  CONTACT_PREPARATION,
} from "../../../data/contactContent";
import { ROUTES } from "../../../data/siteNavigation";
import "./ContactSuitability.css";

export default function ContactSuitability() {
  return (
    <section
      className="contact-suitability section-block"
      aria-labelledby="contact-suitability-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Suitability guidance"
            title="A productive conversation starts with fit and preparation."
            description="We work best with lawful, identifiable mandates where the client values evidence, responsible communication and clear decision-making."
            titleId="contact-suitability-title"
          />
        </Reveal>

        <div className="contact-suitability__grid">
          <Reveal className="contact-suitability__panel" amount={0.1}>
            <div className="contact-suitability__panel-heading">
              <span aria-hidden="true">
                <CheckCircle2 size={23} />
              </span>
              <div>
                <p className="eyebrow">A good fit</p>
                <h3>What makes an enquiry ready for review.</h3>
              </div>
            </div>

            <ul className="contact-suitability__fit-list">
              {CONTACT_GOOD_FIT.map((item) => (
                <li key={item.title}>
                  <CheckCircle2 aria-hidden="true" size={18} />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            className="contact-suitability__panel contact-suitability__panel--preparation"
            delay={0.06}
            amount={0.1}
          >
            <div className="contact-suitability__panel-heading">
              <span aria-hidden="true">
                <ClipboardList size={23} />
              </span>
              <div>
                <p className="eyebrow">Before you write</p>
                <h3>Prepare the information that supports a clear decision.</h3>
              </div>
            </div>

            <ol className="contact-suitability__preparation-list">
              {CONTACT_PREPARATION.map((item, index) => (
                <li key={item}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="contact-suitability__boundary" amount={0.1}>
          <div className="contact-suitability__boundary-heading">
            <span aria-hidden="true">
              <ShieldX size={24} />
            </span>
            <div>
              <p className="eyebrow">When we will not proceed</p>
              <h3>Some requests fall outside our ethical and professional mandate.</h3>
            </div>
          </div>

          <ul>
            {CONTACT_NOT_SUITABLE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <Link to={ROUTES.ethics}>Review our complete Ethics and Standards</Link>
        </Reveal>
      </div>
    </section>
  );
}
