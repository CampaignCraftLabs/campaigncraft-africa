import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  Route,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../common/Reveal";
import { AUDIT_DELIVERABLES } from "../../data/homepageContent";
import { ROUTES } from "../../data/siteNavigation";
import "./CampaignAuditCTA.css";

const iconMap = {
  assessment: ClipboardCheck,
  priorities: ShieldCheck,
  action: CalendarDays,
  roadmap: Route,
};

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function CampaignAuditCTA() {
  return (
    <section
      className="campaign-audit section-block"
      aria-labelledby="campaign-audit-title"
    >
      <div className="campaign-audit__dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="container campaign-audit__layout">
        <Reveal className="campaign-audit__content">
          <p className="eyebrow campaign-audit__eyebrow">
            Recommended first step
          </p>
          <h2 id="campaign-audit-title">
            Know where your campaign stands before deciding what to build.
          </h2>
          <p className="campaign-audit__lead">
            Request a Campaign Clarity Audit to understand your current
            position, urgent risks, strongest opportunities and the practical
            steps required for the next 30 and 90 days.
          </p>

          <div className="campaign-audit__actions">
            <Link
              className="button button--accent"
              to={ROUTES.campaignAudit}
            >
              Request a Campaign Clarity Audit
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link
              className="campaign-audit__text-link"
              to={`${ROUTES.campaignAudit}#what-we-review`}
            >
              See what the audit reviews
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>

          <p className="campaign-audit__assurance">
            Recommendations are evidence-led. Scores are assigned only after
            relevant evidence has been reviewed.
          </p>
        </Reveal>

        <motion.ul
          className="campaign-audit__deliverables"
          aria-label="Campaign Clarity Audit deliverables"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          {AUDIT_DELIVERABLES.map(({ icon, title, description }) => {
            const Icon = iconMap[icon];

            return (
              <motion.li key={title} variants={itemVariants}>
                <span className="campaign-audit__deliverable-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
