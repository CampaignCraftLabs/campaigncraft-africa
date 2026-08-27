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
import { getRelatedServices } from "../../../data/servicesContent";
import "./RelatedServices.css";

const iconMap = {
  compass: Compass,
  network: Network,
  creative: Clapperboard,
  technology: Waypoints,
  shield: ShieldCheck,
  analytics: BarChart3,
};

export default function RelatedServices({ service }) {
  const relatedServices = getRelatedServices(service.relatedSlugs);

  return (
    <section
      className="related-services section-block"
      aria-labelledby="related-services-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Connected capabilities"
            title="Build the right combination around the campaign mandate."
            description="Public campaigns rarely need one discipline in isolation. These related services can extend the engagement without duplicating strategy or operating logic."
            titleId="related-services-title"
            theme="dark"
          />
        </Reveal>

        <ul className="related-services__grid">
          {relatedServices.map((related, index) => {
            const Icon = iconMap[related.icon];

            return (
              <li key={related.slug}>
                <Reveal delay={Math.min(index * 0.06, 0.12)}>
                  <Link to={`/services/${related.slug}`}>
                    <span className="related-services__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <h2>{related.eyebrow}</h2>
                    <p>{related.summary}</p>
                    <span className="related-services__link">
                      Explore service
                      <ArrowUpRight aria-hidden="true" size={17} />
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
