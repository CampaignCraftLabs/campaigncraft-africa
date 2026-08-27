import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import { ROUTES } from "../../../data/siteNavigation";
import "./ContactHero.css";

const CONVERSATION_SIGNALS = [
  {
    icon: Compass,
    label: "Mandate",
    text: "What are you trying to achieve?",
  },
  {
    icon: MessageCircle,
    label: "Context",
    text: "What is happening and where is clarity missing?",
  },
  {
    icon: CheckCircle2,
    label: "Decision",
    text: "What needs to happen next, and by when?",
  },
];

export default function ContactHero() {
  return (
    <section className="contact-hero" aria-labelledby="contact-page-title">
      <div className="container contact-hero__grid">
        <div className="contact-hero__content">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", to: ROUTES.home },
              { label: "Contact" },
            ]}
          />

          <Reveal>
            <p className="eyebrow contact-hero__eyebrow">
              Contact CampaignCraft Africa
            </p>
            <h1 id="contact-page-title">Begin with the right conversation.</h1>
            <p className="contact-hero__lead">
              Tell us what you are trying to achieve, what is at stake and where
              clarity is missing. We will route your enquiry to the appropriate
              next step—subject to fit, authority, conflicts and ethical
              screening.
            </p>
          </Reveal>

          <Reveal className="contact-hero__actions" delay={0.08}>
            <a className="button button--accent" href="#enquiry-pathways">
              Choose an Enquiry Path
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <Link className="contact-hero__text-link" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>

          <Reveal className="contact-hero__notice" delay={0.12}>
            <ShieldCheck aria-hidden="true" size={21} />
            <p>
              A form submission does not create a client relationship or
              confidentiality obligation. Please do not send sensitive evidence,
              passwords or unlawfully obtained information.
            </p>
          </Reveal>
        </div>

        <Reveal className="contact-hero__conversation" delay={0.12} amount={0.1}>
          <div className="contact-hero__conversation-header">
            <span className="contact-hero__conversation-icon" aria-hidden="true">
              <MessageCircle size={28} />
            </span>
            <div>
              <p>Prepare a useful first message</p>
              <span>Three signals help us understand your enquiry.</span>
            </div>
          </div>

          <ol className="contact-hero__signals">
            {CONVERSATION_SIGNALS.map(({ icon: Icon, label, text }, index) => (
              <li key={label}>
                <span className="contact-hero__signal-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="contact-hero__signal-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <h2>{label}</h2>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="contact-hero__conversation-note">
            Clear context helps us assess the right pathway without asking you to
            overshare.
          </p>
        </Reveal>
      </div>

      <div className="contact-hero__orb contact-hero__orb--gold" aria-hidden="true" />
      <div className="contact-hero__orb contact-hero__orb--green" aria-hidden="true" />
    </section>
  );
}
