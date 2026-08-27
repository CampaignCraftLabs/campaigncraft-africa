import { AlertCircle, MessageCircle, Shield, Workflow } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import {
  CRISIS_CONDUCT_STEPS,
  CRISIS_ESCALATION_TRIGGERS,
} from "../../../data/ethicsContent";
import "./CrisisConduct.css";

export default function CrisisConduct() {
  return (
    <section
      id="crisis-conduct"
      className="crisis-conduct section-block"
      aria-labelledby="crisis-conduct-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Crisis and high-risk conduct"
            title="Respond quickly enough to protect people—and carefully enough to protect the truth."
            description="Urgency changes the workflow, not the ethical standard. Crisis communication requires evidence preservation, clear authority, proportional response and a visible correction path."
            titleId="crisis-conduct-title"
          />
        </Reveal>

        <div className="crisis-conduct__layout">
          <ol className="crisis-conduct__steps">
            {CRISIS_CONDUCT_STEPS.map((step, index) => (
              <Reveal
                key={step.number}
                as="li"
                className="crisis-conduct__step"
                delay={index * 0.035}
                amount={0.1}
              >
                <span className="crisis-conduct__marker" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="crisis-conduct__escalation" delay={0.1}>
            <span className="crisis-conduct__escalation-icon" aria-hidden="true">
              <AlertCircle size={27} />
            </span>
            <p className="eyebrow">Critical escalation triggers</p>
            <h3>Some issues require immediate senior and specialist attention.</h3>
            <ul>
              {CRISIS_ESCALATION_TRIGGERS.map((trigger) => (
                <li key={trigger}>
                  <AlertCircle aria-hidden="true" size={17} />
                  <span>{trigger}</span>
                </li>
              ))}
            </ul>

            <div className="crisis-conduct__rule">
              <Shield aria-hidden="true" size={21} />
              <p>
                We do not publish unverified allegations, speculate to fill an
                information gap or intensify a crisis merely to dominate the
                conversation.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="crisis-conduct__moderation" delay={0.12}>
          <MessageCircle aria-hidden="true" size={23} />
          <p>
            <strong>Moderation standard:</strong> criticism is not removed only
            because it is uncomfortable. Content may be limited under clear,
            consistently applied rules covering threats, harassment, unlawful
            content, spam, impersonation and personal-data exposure.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
