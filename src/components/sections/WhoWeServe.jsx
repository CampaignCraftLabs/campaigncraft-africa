import { motion } from "framer-motion";
import {
  Building2,
  HeartHandshake,
  Landmark,
  Lightbulb,
  User,
  Users,
} from "lucide-react";

import Reveal from "../common/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { WHO_WE_SERVE } from "../../data/homepageContent";
import "./WhoWeServe.css";

const iconMap = {
  candidate: User,
  organisation: Users,
  advocacy: HeartHandshake,
  institution: Landmark,
  "public-affairs": Building2,
  leader: Lightbulb,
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

export default function WhoWeServe() {
  return (
    <section
      className="who-we-serve section-block"
      aria-labelledby="who-we-serve-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Who we serve"
            title="Strategic communication for leaders and organisations with a public mandate."
            description="We support lawful political, advocacy, institutional and public-affairs engagements while remaining politically neutral, evidence-led and ethically disciplined."
            titleId="who-we-serve-title"
            align="center"
          />
        </Reveal>

        <motion.ul
          className="who-we-serve__grid"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {WHO_WE_SERVE.map(({ icon, title, description }) => {
            const Icon = iconMap[icon];

            return (
              <motion.li
                className="audience-card"
                key={title}
                variants={cardVariants}
              >
                <span className="audience-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>

        <Reveal className="who-we-serve__note" delay={0.08}>
          <span aria-hidden="true" />
          <p>
            Our role is to help each client communicate responsibly and build
            public understanding—not to manufacture support or manipulate people.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
