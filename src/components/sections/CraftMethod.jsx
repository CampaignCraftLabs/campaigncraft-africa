import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Hammer,
  Map,
  Search,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../common/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { CRAFT_STAGES } from "../../data/homepageContent";
import { ROUTES } from "../../data/siteNavigation";
import "./CraftMethod.css";

const iconMap = {
  clarify: Target,
  research: Search,
  architect: Map,
  forge: Hammer,
  track: BarChart3,
};

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const stageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function CraftMethod() {
  return (
    <section
      className="craft-method section-block"
      aria-labelledby="craft-method-title"
    >
      <div className="container">
        <div className="craft-method__header">
          <Reveal>
            <SectionHeader
              eyebrow="Our signature methodology"
              title="The CRAFT Method™ turns campaign ambition into a disciplined operating system."
              description="From mandate definition to knowledge transfer, each phase connects strategic clarity, responsible communication, coordinated execution and honest measurement."
              titleId="craft-method-title"
            />
          </Reveal>

          <Reveal className="craft-method__standard" delay={0.08}>
            <span className="craft-method__standard-icon" aria-hidden="true">
              <ShieldCheck size={22} strokeWidth={1.8} />
            </span>
            <div>
              <p>Trust is the operating standard</p>
              <span>
                Every recommendation is tested for truthfulness, evidence,
                respect, responsibility and public credibility.
              </span>
            </div>
          </Reveal>
        </div>

        <motion.ol
          className="craft-method__stages"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {CRAFT_STAGES.map(({ letter, icon, title, description }, index) => {
            const Icon = iconMap[icon];

            return (
              <motion.li
                className="craft-stage"
                key={letter}
                variants={stageVariants}
              >
                <div className="craft-stage__marker">
                  <span className="craft-stage__letter" aria-hidden="true">
                    {letter}
                  </span>
                  <span className="craft-stage__connector" aria-hidden="true" />
                </div>

                <article className="craft-stage__card">
                  <div className="craft-stage__meta">
                    <span className="craft-stage__icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span>Phase {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </motion.li>
            );
          })}
        </motion.ol>

        <Reveal className="craft-method__action" delay={0.08}>
          <Link className="button button--secondary" to={ROUTES.craftMethod}>
            View the Complete CRAFT Method
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
