import { ArrowDownRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import { SERVICE_PATHWAYS } from "../../../data/servicesContent";
import "./ServicesHero.css";

export default function ServicesHero() {
  return (
    <section className="services-hero" aria-labelledby="services-page-title">
      <div className="container services-hero__grid">
        <div className="services-hero__content">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", to: ROUTES.home },
              { label: "Services" },
            ]}
          />

          <Reveal>
            <p className="eyebrow services-hero__eyebrow">What we do</p>
            <h1 id="services-page-title">
              Connected services for credible public campaigns.
            </h1>
            <p className="services-hero__lead">
              CampaignCraft Africa combines strategy, communication, creative
              production, technology, reputation support and performance
              intelligence into one disciplined campaign system.
            </p>
          </Reveal>

          <Reveal className="services-hero__actions" delay={0.08}>
            <Link className="button button--accent" to={ROUTES.campaignAudit}>
              Request a Campaign Clarity Audit
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <a className="services-hero__text-link" href="#service-pathways">
              Explore service pathways
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
          </Reveal>

          <Reveal className="services-hero__principle" delay={0.12}>
            <CheckCircle2 aria-hidden="true" size={20} />
            <p>
              We recommend the level of support that matches the mandate,
              readiness and campaign complexity—not a larger scope than the
              client needs.
            </p>
          </Reveal>
        </div>

        <Reveal className="services-hero__system" delay={0.12} amount={0.1}>
          <div className="services-hero__system-header">
            <p>One connected operating system</p>
            <span>Strategy. Stories. Trust.</span>
          </div>

          <ol className="services-hero__service-list">
            {SERVICE_PATHWAYS.map((service) => (
              <li key={service.slug}>
                <span>{service.number}</span>
                <Link to={service.to}>
                  {service.title}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              </li>
            ))}
          </ol>

          <dl className="services-hero__facts">
            <div>
              <dt>06</dt>
              <dd>Service pathways</dd>
            </div>
            <div>
              <dt>08</dt>
              <dd>Connected practice areas</dd>
            </div>
            <div>
              <dt>01</dt>
              <dd>Ethical operating standard</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
