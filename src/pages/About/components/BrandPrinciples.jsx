import { motion } from "framer-motion";
import { Check } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { BRAND_PRINCIPLES } from "../../../data/aboutContent";
import "./BrandPrinciples.css";

const itemTransition = {
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1],
};

export default function BrandPrinciples() {
  return (
    <section
      className="brand-principles section-block"
      aria-labelledby="brand-principles-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Principles in practice"
            title="The decisions behind the work matter as much as the work itself."
            description="These principles keep CampaignCraft Africa calm, politically neutral, human-centred and accountable—even when the communication environment is fast-moving or high-pressure."
            titleId="brand-principles-title"
          />
        </Reveal>

        <ol className="brand-principles__grid">
          {BRAND_PRINCIPLES.map((principle, index) => (
            <motion.li
              className="brand-principles__item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                ...itemTransition,
                delay: Math.min(index * 0.05, 0.22),
              }}
              key={principle.title}
            >
              <div className="brand-principles__meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Check aria-hidden="true" size={18} strokeWidth={2} />
              </div>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
