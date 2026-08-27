import { Check } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import "./ServicePracticeAreas.css";

export default function ServicePracticeAreas({ service }) {
  return (
    <section
      className="service-practices section-block"
      aria-labelledby="service-practices-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="What we deliver"
            title="Specialist capability organised around the mandate."
            description="The scope is shaped around the client's current position, the decisions that must be made and the operating system required to sustain the work."
            titleId="service-practices-title"
            theme="dark"
          />
        </Reveal>

        <div className="service-practices__stack">
          {service.practiceAreas.map((practice, index) => (
            <Reveal key={practice.id} delay={Math.min(index * 0.08, 0.16)}>
              <article id={practice.id} className="service-practice-card">
                <div className="service-practice-card__heading">
                  <span>{practice.number}</span>
                  <div>
                    <h2>{practice.title}</h2>
                    <p>{practice.description}</p>
                  </div>
                </div>

                <ul>
                  {practice.capabilities.map((capability) => (
                    <li key={capability}>
                      <Check aria-hidden="true" size={17} strokeWidth={2.2} />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
