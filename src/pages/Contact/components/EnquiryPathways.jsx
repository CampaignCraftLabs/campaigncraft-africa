import {
  ArrowUpRight,
  Briefcase,
  ClipboardCheck,
  GraduationCap,
  Handshake,
  MessageSquareText,
  ShieldAlert,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { CONTACT_PATHWAYS } from "../../../data/contactContent";
import "./EnquiryPathways.css";

const PATHWAY_ICONS = {
  clipboard: ClipboardCheck,
  briefcase: Briefcase,
  "shield-alert": ShieldAlert,
  graduation: GraduationCap,
  handshake: Handshake,
  messages: MessageSquareText,
};

export default function EnquiryPathways() {
  return (
    <section
      id="enquiry-pathways"
      className="enquiry-pathways section-block"
      aria-labelledby="enquiry-pathways-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Choose the right pathway"
            title="Different enquiries need different first steps."
            description="Select the pathway that best matches your current need. This helps us route the conversation responsibly and reduces unnecessary back-and-forth."
            titleId="enquiry-pathways-title"
          />
        </Reveal>

        <div className="enquiry-pathways__grid">
          {CONTACT_PATHWAYS.map((pathway, index) => {
            const Icon = PATHWAY_ICONS[pathway.icon] ?? MessageSquareText;
            const descriptionId = `pathway-${pathway.id}-description`;

            return (
              <Reveal
                key={pathway.id}
                as="article"
                className={`enquiry-pathways__card${
                  pathway.featured ? " enquiry-pathways__card--featured" : ""
                }`}
                delay={index * 0.035}
                amount={0.1}
              >
                <div className="enquiry-pathways__card-topline">
                  <span className="enquiry-pathways__icon" aria-hidden="true">
                    <Icon size={23} />
                  </span>
                  <p>{pathway.eyebrow}</p>
                </div>

                <h3>{pathway.title}</h3>
                <p id={descriptionId} className="enquiry-pathways__description">
                  {pathway.description}
                </p>

                <div className="enquiry-pathways__best-for">
                  <span>Best for</span>
                  <p>{pathway.bestFor}</p>
                </div>

                <Link
                  className="enquiry-pathways__link"
                  to={pathway.to}
                  aria-describedby={descriptionId}
                >
                  {pathway.actionLabel}
                  <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
