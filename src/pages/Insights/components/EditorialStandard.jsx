import { BookOpenCheck, FileCheck2, Scale, UsersRound } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import "./EditorialStandard.css";

const STANDARDS = [
  {
    title: "Useful before impressive",
    description:
      "Every insight should help a leader frame a problem, make a decision or improve a communication system.",
    icon: BookOpenCheck,
  },
  {
    title: "Evidence-aware",
    description:
      "We distinguish analysis, professional judgement and verified fact rather than presenting opinion as proof.",
    icon: FileCheck2,
  },
  {
    title: "Politically neutral",
    description:
      "The library supports lawful public communication without becoming a permanent voice for any political party.",
    icon: Scale,
  },
  {
    title: "Human-centred",
    description:
      "We treat audiences as people with agency and dignity—not as targets to manipulate or control.",
    icon: UsersRound,
  },
];

export default function EditorialStandard() {
  return (
    <section className="editorial-standard section-block" aria-labelledby="editorial-standard-title">
      <div className="container">
        <SectionHeader
          eyebrow="Our editorial standard"
          title="Calm analysis. Clear boundaries. Practical public value."
          description="CampaignCraft Africa publishes to strengthen responsible decision-making—not to manufacture outrage, promote partisan hostility or present invented success as evidence."
          titleId="editorial-standard-title"
          theme="dark"
        />

        <div className="editorial-standard__grid">
          {STANDARDS.map(({ title, description, icon: Icon }, index) => (
            <Reveal
              as="article"
              className="editorial-standard__card"
              key={title}
              delay={index * 0.05}
              amount={0.1}
            >
              <span className="editorial-standard__icon">
                <Icon aria-hidden="true" size={22} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
