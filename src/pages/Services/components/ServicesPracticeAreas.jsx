import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { PRACTICE_AREA_INDEX } from "../../../data/servicesContent";
import "./ServicesPracticeAreas.css";

export default function ServicesPracticeAreas() {
  return (
    <section
      className="practice-index section-block"
      aria-labelledby="practice-index-title"
    >
      <div className="container practice-index__layout">
        <Reveal className="practice-index__intro">
          <SectionHeader
            eyebrow="Eight connected practice areas"
            title="Specialist capabilities, organised around one campaign mandate."
            description="The public service architecture groups eight approved practice areas into six clear service pathways. This keeps each engagement focused while allowing the right disciplines to work together."
            titleId="practice-index-title"
            theme="dark"
          />
          <p className="practice-index__note">
            Services may be commissioned as a defined project, a continuing
            retainer or an integrated campaign partnership.
          </p>
        </Reveal>

        <ol className="practice-index__list">
          {PRACTICE_AREA_INDEX.map((practice, index) => (
            <li key={practice.title}>
              <Reveal delay={Math.min(index * 0.035, 0.2)}>
                <Link to={practice.to}>
                  <span className="practice-index__number">{practice.number}</span>
                  <span className="practice-index__copy">
                    <strong>{practice.title}</strong>
                    <small>{practice.description}</small>
                  </span>
                  <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
