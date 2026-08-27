import { ArrowDown } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { CRAFT_PHASES } from "../../../data/craftMethodContent";
import CraftIcon from "./CraftIcon";
import "./CraftPhases.css";

function PhaseList({ title, items, variant }) {
  return (
    <div className={`craft-phase-detail__list craft-phase-detail__list--${variant}`}>
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CraftPhases() {
  return (
    <section
      className="craft-phases section-block"
      id="five-phases"
      aria-labelledby="craft-phases-title"
    >
      <div className="container">
        <Reveal className="craft-phases__header">
          <SectionHeader
            eyebrow="The five phases"
            title="Each phase answers a different strategic question."
            description="The depth of each phase changes with the mandate, but the sequence protects the campaign from premature activity, disconnected execution and unsupported claims."
            titleId="craft-phases-title"
            theme="dark"
          />
        </Reveal>

        <nav className="craft-phases__jump" aria-label="CRAFT phase navigation">
          {CRAFT_PHASES.map((phase) => (
            <a key={phase.id} href={`#${phase.id}`}>
              <span>{phase.letter}</span>
              <small>{phase.title}</small>
            </a>
          ))}
        </nav>

        <ol className="craft-phases__list">
          {CRAFT_PHASES.map((phase, index) => (
            <li className="craft-phase-detail" id={phase.id} key={phase.id}>
              <Reveal className="craft-phase-detail__shell" amount={0.08}>
                <header className="craft-phase-detail__header">
                  <div className="craft-phase-detail__identity">
                    <span className="craft-phase-detail__letter" aria-hidden="true">
                      {phase.letter}
                    </span>
                    <div>
                      <p>{phase.number} / CRAFT</p>
                      <h3>{phase.title}</h3>
                    </div>
                  </div>
                  <span className="craft-phase-detail__icon" aria-hidden="true">
                    <CraftIcon name={phase.icon} size={26} />
                  </span>
                </header>

                <div className="craft-phase-detail__intro">
                  <p className="craft-phase-detail__summary">{phase.summary}</p>
                  <p>{phase.purpose}</p>
                </div>

                <div className="craft-phase-detail__questions">
                  <h4>Questions this phase resolves</h4>
                  <ol>
                    {phase.keyQuestions.map((question, questionIndex) => (
                      <li key={question}>
                        <span>{String(questionIndex + 1).padStart(2, "0")}</span>
                        <p>{question}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="craft-phase-detail__work">
                  <PhaseList
                    title="Typical activities"
                    items={phase.activities}
                    variant="activities"
                  />
                  <PhaseList
                    title="Phase deliverables"
                    items={phase.deliverables}
                    variant="deliverables"
                  />
                </div>

                <div className="craft-phase-detail__outcome">
                  <span>Phase outcome</span>
                  <p>{phase.outcome}</p>
                </div>
              </Reveal>

              {index < CRAFT_PHASES.length - 1 ? (
                <div className="craft-phase-detail__connector" aria-hidden="true">
                  <ArrowDown size={18} />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
