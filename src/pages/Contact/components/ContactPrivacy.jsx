import {
  ArrowUpRight,
  Database,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { CONTACT_PRIVACY_POINTS } from "../../../data/contactContent";
import { ROUTES } from "../../../data/siteNavigation";
import "./ContactPrivacy.css";

const PRIVACY_ICONS = [Database, ShieldCheck, LockKeyhole, KeyRound];

export default function ContactPrivacy() {
  return (
    <section
      className="contact-privacy section-block"
      aria-labelledby="contact-privacy-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Privacy before submission"
            title="Share enough for assessment—not more than necessary."
            description="The public contact form is for initial qualification and routing. It is not a secure evidence room, legal channel or repository for confidential campaign records."
            titleId="contact-privacy-title"
            theme="dark"
          />
        </Reveal>

        <div className="contact-privacy__grid">
          {CONTACT_PRIVACY_POINTS.map((point, index) => {
            const Icon = PRIVACY_ICONS[index] ?? ShieldCheck;

            return (
              <Reveal
                key={point.title}
                as="article"
                className="contact-privacy__card"
                delay={index * 0.04}
                amount={0.1}
              >
                <span aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="contact-privacy__warning" amount={0.1}>
          <div>
            <p className="eyebrow">Do not submit through this form</p>
            <h3>Sensitive credentials, protected evidence or unlawfully obtained data.</h3>
            <p>
              Do not include passwords, recovery codes, banking information,
              identity documents, hacked material, stolen databases, privileged
              legal records or sensitive personal data. If an engagement is
              accepted, an appropriate secure transfer method can be agreed.
            </p>
          </div>

          <Link to={ROUTES.privacy}>
            Read the Privacy Policy
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </Reveal>
      </div>

      <div className="contact-privacy__orb" aria-hidden="true" />
    </section>
  );
}
