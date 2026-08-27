import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { ABOUT_CRAFT_STAGES } from "../../../data/aboutContent";
import { ROUTES } from "../../../data/siteNavigation";
import "./AboutCraft.css";

const stageTransition = {
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1],
};

export default function AboutCraft() {
  return (
    <section className="about-craft section-block" aria-labelledby="about-craft-title">
      <div className="container">
        <div className="about-craft__header">
          <Reveal>
            <SectionHeader
              eyebrow="Our operating philosophy"
              title="CRAFT is more than a workflow. It is how we protect clarity and trust."
              description="Every engagement follows one named, repeatable methodology that begins with the mandate rather than the content calendar and ends with stronger client capability."
              titleId="about-craft-title"
            />
          </Reveal>

          <Reveal className="about-craft__trust" delay={0.08}>
            <ShieldCheck aria-hidden="true" size={24} strokeWidth={1.8} />
            <div>
              <p>Trust is the operating standard</p>
              <span>
                Truthfulness, evidence, respect, legal and ethical defensibility,
                data responsibility and public credibility are tested at every phase.
              </span>
            </div>
          </Reveal>
        </div>

        <ol className="about-craft__stages">
          {ABOUT_CRAFT_STAGES.map((stage, index) => (
            <motion.li
              className="about-craft__stage"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                ...stageTransition,
                delay: Math.min(index * 0.06, 0.24),
              }}
              key={stage.letter}
            >
              <span className="about-craft__letter" aria-hidden="true">
                {stage.letter}
              </span>
              <div>
                <p>Phase {String(index + 1).padStart(2, "0")}</p>
                <h3>{stage.title}</h3>
                <span>{stage.description}</span>
              </div>
            </motion.li>
          ))}
        </ol>

        <Reveal className="about-craft__action" delay={0.08}>
          <Link className="button button--secondary" to={ROUTES.craftMethod}>
            Explore the Complete CRAFT Method™
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
