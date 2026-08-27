import {
  ArrowUpRight,
  Building2,
  Landmark,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../common/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { CONCEPT_WORK } from "../../data/homepageContent";
import { ROUTES } from "../../data/siteNavigation";
import "./ConceptWork.css";

const iconMap = {
  candidate: Landmark,
  advocacy: UsersRound,
  institution: Building2,
};

export default function ConceptWork() {
  return (
    <section
      className="concept-work section-block"
      aria-labelledby="concept-work-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Concept work"
            title="Strategic systems imagined for real public-communication challenges."
            description="These illustrative frameworks demonstrate how CampaignCraft Africa thinks across strategy, messaging, creative, technology and engagement. They are not client case studies and make no performance claims."
            titleId="concept-work-title"
          />
        </Reveal>

        <div className="concept-work__grid">
          {CONCEPT_WORK.map((project, index) => {
            const Icon = iconMap[project.icon];

            return (
              <Reveal
                className="concept-work__card"
                delay={Math.min(index * 0.08, 0.2)}
                key={project.title}
              >
                <div className="concept-work__visual" aria-hidden="true">
                  <span className="concept-work__visual-ring" />
                  <span className="concept-work__visual-line" />
                  <div className="concept-work__visual-icon">
                    <Icon size={30} strokeWidth={1.6} />
                  </div>
                  <div className="concept-work__visual-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="concept-work__body">
                  <p className="concept-work__type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p className="concept-work__description">{project.description}</p>
                  <ul aria-label={`${project.title} concept components`}>
                    {project.components.map((component) => (
                      <li key={component}>{component}</li>
                    ))}
                  </ul>
                  <p className="concept-work__disclaimer">
                    Concept project — not a real political campaign.
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="concept-work__action" delay={0.12}>
          <p>
            Have a public-communication challenge that needs a disciplined
            strategic system?
          </p>
          <Link className="button button--secondary" to={ROUTES.contact}>
            Discuss a project
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
