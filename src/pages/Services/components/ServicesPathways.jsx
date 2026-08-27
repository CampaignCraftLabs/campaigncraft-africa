import {
  ArrowUpRight,
  BarChart3,
  Clapperboard,
  Compass,
  Network,
  ShieldCheck,
  Waypoints,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { SERVICE_PATHWAYS } from "../../../data/servicesContent";
import "./ServicesPathways.css";

const iconMap = {
  compass: Compass,
  network: Network,
  creative: Clapperboard,
  technology: Waypoints,
  shield: ShieldCheck,
  analytics: BarChart3,
};

export default function ServicesPathways() {
  return (
    <section
      id="service-pathways"
      className="service-pathways section-block"
      aria-labelledby="service-pathways-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Service pathways"
            title="Choose the capability your campaign needs now."
            description="Each pathway has a clear lead responsibility, but every engagement can draw on the other practice areas when the mandate requires a connected response."
            titleId="service-pathways-title"
          />
        </Reveal>

        <ul className="service-pathways__grid">
          {SERVICE_PATHWAYS.map((service, index) => {
            const Icon = iconMap[service.icon];

            return (
              <li key={service.slug}>
                <Reveal delay={Math.min(index * 0.04, 0.2)}>
                  <Link className="service-pathway-card" to={service.to}>
                    <div className="service-pathway-card__top">
                      <span className="service-pathway-card__number">
                        {service.number}
                      </span>
                      <span className="service-pathway-card__icon" aria-hidden="true">
                        <Icon size={23} strokeWidth={1.8} />
                      </span>
                    </div>

                    <h2>{service.fullTitle}</h2>
                    <p>{service.description}</p>

                    <ul className="service-pathway-card__practices" aria-label="Included practice areas">
                      {service.practiceAreas.map((practice) => (
                        <li key={practice}>{practice}</li>
                      ))}
                    </ul>

                    <span className="service-pathway-card__link">
                      Explore this service
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
