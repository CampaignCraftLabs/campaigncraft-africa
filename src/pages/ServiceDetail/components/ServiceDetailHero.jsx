import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clapperboard,
  Compass,
  MessageCircle,
  Network,
  ShieldCheck,
  Waypoints,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import { ROUTES } from "../../../data/siteNavigation";
import "./ServiceDetailHero.css";

const iconMap = {
  compass: Compass,
  network: Network,
  creative: Clapperboard,
  technology: Waypoints,
  shield: ShieldCheck,
  analytics: BarChart3,
};

export default function ServiceDetailHero({ service }) {
  const Icon = iconMap[service.icon];

  return (
    <header className="service-detail-hero">
      <div className="container">
        <Breadcrumbs
          theme="dark"
          items={[
            { label: "Home", to: ROUTES.home },
            { label: "Services", to: ROUTES.services },
            { label: service.eyebrow },
          ]}
        />

        <div className="service-detail-hero__grid">
          <div className="service-detail-hero__content">
            <Reveal>
              <div className="service-detail-hero__label">
                <span aria-hidden="true">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <p>{service.eyebrow}</p>
              </div>
              <h1>{service.title}</h1>
              <p className="service-detail-hero__summary">{service.summary}</p>
            </Reveal>

            <Reveal className="service-detail-hero__actions" delay={0.08}>
              <Link className="button button--accent" to={ROUTES.campaignAudit}>
                Request a Campaign Clarity Audit
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
              <Link className="service-detail-hero__contact" to={ROUTES.contact}>
                <MessageCircle aria-hidden="true" size={18} />
                Discuss this service
              </Link>
            </Reveal>
          </div>

          <Reveal className="service-detail-hero__outcome-panel" delay={0.12} amount={0.1}>
            <p className="service-detail-hero__promise-label">Service promise</p>
            <p className="service-detail-hero__promise">{service.promise}</p>

            <div className="service-detail-hero__outcomes">
              <p>What this service is designed to create</p>
              <ul>
                {service.outcomes.map((outcome) => (
                  <li key={outcome}>
                    <CheckCircle2 aria-hidden="true" size={18} />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="service-detail-hero__intro" delay={0.14}>
          <p>{service.intro}</p>
        </Reveal>
      </div>
    </header>
  );
}
