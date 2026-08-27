import {
  ArrowDownRight,
  ArrowUpRight,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import { AUDIT_HERO_FACTS } from "../../../data/auditContent";
import { ROUTES } from "../../../data/siteNavigation";
import "./AuditHero.css";

export default function AuditHero() {
  return (
    <section className="audit-hero" aria-labelledby="audit-page-title">
      <div className="container audit-hero__grid">
        <div className="audit-hero__content">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", to: ROUTES.home },
              { label: "Campaign Clarity Audit" },
            ]}
          />

          <Reveal>
            <p className="eyebrow audit-hero__eyebrow">
              Evidence-informed campaign readiness
            </p>
            <h1 id="audit-page-title">
              See the campaign clearly before you decide what to build.
            </h1>
            <p className="audit-hero__lead">
              The Campaign Clarity Audit is a structured diagnostic for leaders
              who need an honest view of their strategy, communication systems,
              public risks and practical next priorities.
            </p>
          </Reveal>

          <Reveal className="audit-hero__actions" delay={0.08}>
            <a className="button button--accent" href="#request-audit">
              Request the Audit
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <a className="audit-hero__text-link" href="#what-we-review">
              See what we assess
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </Reveal>

          <Reveal className="audit-hero__boundary" delay={0.12}>
            <ShieldCheck aria-hidden="true" size={21} />
            <p>
              This is an evidence-informed communication and digital-readiness
              assessment—not an election forecast, legal opinion or guarantee
              of political performance.
            </p>
          </Reveal>
        </div>

        <Reveal className="audit-hero__report" delay={0.12} amount={0.1}>
          <div className="audit-hero__report-header">
            <span className="audit-hero__report-icon" aria-hidden="true">
              <SearchCheck size={24} />
            </span>
            <div>
              <p>Campaign Clarity Audit</p>
              <span>Decision-ready diagnostic</span>
            </div>
          </div>

          <div className="audit-hero__report-body">
            <p className="audit-hero__report-kicker">The audit produces</p>
            <ul>
              <li>Verified findings—not unsupported impressions</li>
              <li>A weighted readiness assessment</li>
              <li>Priority risks and strategic opportunities</li>
              <li>A practical action and implementation roadmap</li>
            </ul>
          </div>

          <dl className="audit-hero__facts" aria-label="Audit outputs at a glance">
            {AUDIT_HERO_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>

          <div className="audit-hero__report-footer">
            <span aria-hidden="true" />
            <p>Strategy. Stories. Trust.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
