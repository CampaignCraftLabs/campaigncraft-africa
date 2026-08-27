import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Clapperboard,
  Laptop,
  MessageSquareText,
  Search,
  Share2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../common/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { CORE_SERVICES } from "../../data/homepageContent";
import { ROUTES } from "../../data/siteNavigation";
import "./CoreServices.css";

const iconMap = {
  research: Search,
  messaging: MessageSquareText,
  creative: Clapperboard,
  channels: Share2,
  community: Users,
  technology: Laptop,
  reputation: ShieldCheck,
  analytics: BarChart3,
};

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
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

export default function CoreServices() {
  return (
    <section
      className="services-section section-block"
      aria-labelledby="core-services-title"
    >
      <div className="container">
        <div className="services-section__header">
          <Reveal>
            <SectionHeader
              eyebrow="Core services"
              title="Strategy, communication and technology working as one system."
              description="Our eight practice areas help clients move from a clear mandate to coordinated execution, responsible engagement and useful performance intelligence."
              titleId="core-services-title"
              theme="dark"
            />
          </Reveal>

          <Reveal className="services-section__header-action" delay={0.08}>
            <Link className="button services-section__button" to={ROUTES.services}>
              Explore Our Services
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>
        </div>

        <motion.ul
          className="services-grid"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {CORE_SERVICES.map(({ icon, title, description, to }, index) => {
            const Icon = iconMap[icon];
            const number = String(index + 1).padStart(2, "0");

            return (
              <motion.li key={title} variants={cardVariants}>
                <Link
                  className="service-card"
                  to={to}
                  aria-label={`Explore ${title}`}
                >
                  <div className="service-card__topline">
                    <span className="service-card__number">{number}</span>
                    <span className="service-card__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                  </div>

                  <h3>{title}</h3>
                  <p>{description}</p>

                  <span className="service-card__link">
                    Explore service
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
