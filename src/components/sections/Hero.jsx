import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircleMore,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "../../data/siteNavigation";
import "./Hero.css";

const principles = [
  "Strategy before activity",
  "Trust before attention",
  "Evidence before assumption",
];

const craftSteps = [
  ["C", "Clarify"],
  ["R", "Research"],
  ["A", "Architect"],
  ["F", "Forge"],
  ["T", "Track"],
];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__pattern" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <motion.p
            className="eyebrow hero__eyebrow"
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            Strategic digital campaigns and public communications
          </motion.p>

          <motion.h1
            id="hero-title"
            className="hero__title"
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={0.12}
          >
            Campaigns Built on Strategy, Stories and Trust.
          </motion.h1>

          <motion.p
            className="hero__lead"
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            CampaignCraft Africa helps political candidates, advocacy organisations and
            public institutions build disciplined digital campaigns that communicate
            clearly, engage people and strengthen public trust.
          </motion.p>

          <motion.div
            className="hero__actions"
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={0.28}
          >
            <Link className="button button--primary" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link className="button button--secondary" to={ROUTES.craftMethod}>
              Explore Our Approach
            </Link>
          </motion.div>

          <motion.ul
            className="hero__principles"
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={0.34}
            aria-label="CampaignCraft Africa principles"
          >
            {principles.map((principle) => (
              <li key={principle}>
                <CheckCircle2 aria-hidden="true" size={18} />
                {principle}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.aside
          className="hero__visual"
          aria-label="Overview of the CRAFT Method"
          initial={{ opacity: 0, scale: 0.97, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__visual-header">
            <span className="hero__visual-icon" aria-hidden="true">
              <MessageCircleMore size={22} />
            </span>
            <div>
              <p className="hero__visual-kicker">Our signature methodology</p>
              <h2>The CRAFT Method™</h2>
            </div>
          </div>

          <div className="hero__craft-list">
            {craftSteps.map(([letter, label], index) => (
              <div className="hero__craft-step" key={letter}>
                <span>{letter}</span>
                <strong>{label}</strong>
                <i aria-hidden="true" style={{ "--step-progress": `${(index + 1) * 20}%` }} />
              </div>
            ))}
          </div>

          <div className="hero__trust-card">
            <ShieldCheck aria-hidden="true" size={22} />
            <p>
              Trust is not a campaign decoration. It is the standard applied across every
              phase.
            </p>
          </div>
        </motion.aside>
      </div>

      <div className="container hero__statement-wrap">
        <div className="hero__statement">
          <span aria-hidden="true" />
          <p>We do not begin with content. We begin with clarity.</p>
        </div>
      </div>
    </section>
  );
}
