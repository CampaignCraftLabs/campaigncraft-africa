import {
  ArrowDownRight,
  CalendarDays,
  Printer,
  Scale,
  ShieldCheck,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import {
  LEGAL_EFFECTIVE_DATE,
  LEGAL_LAST_UPDATED,
} from "../../../data/legalContent";
import { ROUTES } from "../../../data/siteNavigation";
import "./LegalHero.css";

const ICONS = {
  privacy: ShieldCheck,
  terms: Scale,
};

export default function LegalHero({ document }) {
  const Icon = ICONS[document.key] ?? ShieldCheck;

  return (
    <header className="legal-hero" aria-labelledby={`${document.key}-page-title`}>
      <div className="container legal-hero__grid">
        <div className="legal-hero__content">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", to: ROUTES.home },
              { label: document.title },
            ]}
          />

          <Reveal>
            <p className="eyebrow legal-hero__eyebrow">{document.eyebrow}</p>
            <h1 id={`${document.key}-page-title`}>{document.title}</h1>
            <p className="legal-hero__lead">{document.lead}</p>
          </Reveal>

          <Reveal className="legal-hero__actions" delay={0.08}>
            <a className="button button--accent" href="#legal-document">
              Read the Document
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <button
              className="legal-hero__print-button"
              type="button"
              onClick={() => window.print()}
            >
              <Printer aria-hidden="true" size={18} />
              Print or Save PDF
            </button>
          </Reveal>

          <Reveal className="legal-hero__dates" delay={0.12}>
            <CalendarDays aria-hidden="true" size={20} />
            <p>
              <span>Effective {LEGAL_EFFECTIVE_DATE}</span>
              <span aria-hidden="true">•</span>
              <span>Last updated {LEGAL_LAST_UPDATED}</span>
            </p>
          </Reveal>
        </div>

        <Reveal className="legal-hero__summary" delay={0.12} amount={0.1}>
          <div className="legal-hero__summary-heading">
            <span className="legal-hero__icon" aria-hidden="true">
              <Icon size={28} />
            </span>
            <div>
              <p>CampaignCraft Africa</p>
              <span>{document.title}</span>
            </div>
          </div>

          <dl className="legal-hero__facts">
            {document.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="legal-hero__summary-footer">
            <span aria-hidden="true" />
            <p>Strategy. Stories. Trust.</p>
          </div>
        </Reveal>
      </div>
    </header>
  );
}
