import { AlertCircle, SearchCheck, ShieldCheck } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { STANDARDS_ENFORCEMENT } from "../../../data/ethicsContent";
import "./StandardsEnforcement.css";

export default function StandardsEnforcement() {
  return (
    <section
      className="standards-enforcement section-block"
      aria-labelledby="standards-enforcement-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="How the standards are enforced"
            title="A standard only matters when it changes decisions."
            description="Our ethics system is built into qualification, proposals, approval workflows, content review, data controls, reporting and the right to pause or refuse work."
            titleId="standards-enforcement-title"
            theme="dark"
            align="center"
          />
        </Reveal>

        <ol className="standards-enforcement__steps">
          {STANDARDS_ENFORCEMENT.map((step, index) => (
            <Reveal
              key={step.number}
              as="li"
              className="standards-enforcement__step"
              delay={index * 0.045}
              amount={0.1}
            >
              <span className="standards-enforcement__number" aria-hidden="true">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="standards-enforcement__notes" delay={0.1}>
          <div>
            <SearchCheck aria-hidden="true" size={22} />
            <p>
              The client remains responsible for final approval and substantive
              accuracy of political promises, programme claims, allegations,
              legal positions and election-related instructions.
            </p>
          </div>
          <div>
            <AlertCircle aria-hidden="true" size={22} />
            <p>
              CampaignCraft Africa may pause or refuse material that creates
              material ethical, legal, safety, data or reputational risk.
            </p>
          </div>
          <div>
            <ShieldCheck aria-hidden="true" size={22} />
            <p>
              This public page summarises our operating position. Signed
              agreements, approved scope and applicable professional advice
              govern individual engagements.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
