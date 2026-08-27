import { motion } from "framer-motion";
import {
  BarChart3,
  LayoutGrid,
  MessageCircle,
  ShieldAlert,
  Users,
  Workflow,
} from "lucide-react";

import Reveal from "../common/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { CAMPAIGN_PROBLEMS } from "../../data/homepageContent";
import "./ProblemsWeSolve.css";

const iconMap = {
  message: MessageCircle,
  presence: LayoutGrid,
  engagement: Users,
  reputation: ShieldAlert,
  operations: Workflow,
  intelligence: BarChart3,
};

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ProblemsWeSolve() {
  return (
    <section
      className="problems-section section-block"
      aria-labelledby="problems-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Problems we solve"
            title="Good intentions need a disciplined campaign system."
            description="CampaignCraft Africa helps leaders and organisations resolve the strategic, communication and operational gaps that weaken public understanding and trust."
            titleId="problems-title"
          />
        </Reveal>

        <motion.ul
          className="problems-grid"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {CAMPAIGN_PROBLEMS.map(({ icon, title, description, response }) => {
            const Icon = iconMap[icon];

            return (
              <motion.li className="problem-card" key={title} variants={cardVariants}>
                <span className="problem-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="problem-card__response">
                  <span>Our response</span>
                  <strong>{response}</strong>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
