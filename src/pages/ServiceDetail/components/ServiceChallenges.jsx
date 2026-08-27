import { AlertCircle } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import "./ServiceChallenges.css";

export default function ServiceChallenges({ service }) {
  return (
    <section
      className="service-challenges section-block"
      aria-labelledby="service-challenges-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Problems this service addresses"
            title="The work begins where campaign confusion becomes costly."
            description="These are common conditions that signal the need for a more disciplined strategic, communication or operating system."
            titleId="service-challenges-title"
          />
        </Reveal>

        <ul className="service-challenges__grid">
          {service.problems.map((problem, index) => (
            <li key={problem.title}>
              <Reveal delay={Math.min(index * 0.05, 0.15)}>
                <article>
                  <span aria-hidden="true">
                    <AlertCircle size={21} strokeWidth={1.8} />
                  </span>
                  <h2>{problem.title}</h2>
                  <p>{problem.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
