import {
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import {
  AI_CONTROL_STANDARDS,
  AI_POLICY_LEVELS,
} from "../../../data/ethicsContent";
import "./ResponsibleAI.css";

const TONE_ICONS = {
  allowed: CheckCircle2,
  review: AlertCircle,
  refused: X,
};

export default function ResponsibleAI() {
  return (
    <section
      id="responsible-ai"
      className="responsible-ai section-block"
      aria-labelledby="responsible-ai-title"
    >
      <div className="container">
        <div className="responsible-ai__heading-grid">
          <Reveal>
            <SectionHeader
              eyebrow="Responsible AI policy"
              title="Artificial intelligence may assist the work. It never owns the judgment."
              description="AI use must preserve truth, human accountability, consent, confidentiality and clear public understanding."
              titleId="responsible-ai-title"
              theme="dark"
            />
          </Reveal>

          <Reveal className="responsible-ai__position" delay={0.08}>
            <Sparkles aria-hidden="true" size={24} />
            <p>
              CampaignCraft Africa does not treat speed, automation or novelty
              as a reason to weaken verification or disguise the origin of
              public communication.
            </p>
          </Reveal>
        </div>

        <div className="responsible-ai__levels">
          {AI_POLICY_LEVELS.map((level, index) => {
            const Icon = TONE_ICONS[level.tone] ?? AlertCircle;

            return (
              <Reveal
                key={level.title}
                className={`responsible-ai__level responsible-ai__level--${level.tone}`}
                delay={index * 0.05}
                amount={0.1}
              >
                <div className="responsible-ai__level-header">
                  <span className="responsible-ai__level-icon" aria-hidden="true">
                    <Icon size={24} />
                  </span>
                  <div>
                    <p>{level.label}</p>
                    <h3>{level.title}</h3>
                  </div>
                </div>
                <p className="responsible-ai__level-description">
                  {level.description}
                </p>
                <ul>
                  {level.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="responsible-ai__controls" delay={0.1}>
          <div className="responsible-ai__controls-header">
            <span aria-hidden="true">
              <ShieldCheck size={25} />
            </span>
            <div>
              <p className="eyebrow">Mandatory controls</p>
              <h3>Human accountability remains visible at every decision point.</h3>
            </div>
          </div>

          <ul>
            {AI_CONTROL_STANDARDS.map((control) => (
              <li key={control}>
                <Workflow aria-hidden="true" size={18} />
                <span>{control}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
