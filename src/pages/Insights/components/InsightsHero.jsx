import { ArrowDownRight, ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import { FEATURED_INSIGHT } from "../../../data/insightsContent";
import { ROUTES } from "../../../data/siteNavigation";
import "./InsightsHero.css";

export default function InsightsHero() {
  return (
    <section className="insights-hero" aria-labelledby="insights-page-title">
      <div className="container insights-hero__grid">
        <div className="insights-hero__content">
          <Breadcrumbs
            theme="dark"
            items={[{ label: "Home", to: ROUTES.home }, { label: "Insights" }]}
          />

          <Reveal>
            <p className="eyebrow insights-hero__eyebrow">Ideas for credible campaigns</p>
            <h1 id="insights-page-title">
              Strategic thinking for communication that earns trust.
            </h1>
            <p className="insights-hero__lead">
              Practical perspectives on campaign strategy, ethical public
              communication, digital engagement, technology and performance
              intelligence—written for leaders who value clarity over noise.
            </p>
          </Reveal>

          <Reveal className="insights-hero__actions" delay={0.08}>
            <a className="button button--accent" href="#insights-library">
              Explore all insights
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <Link className="insights-hero__text-link" to={ROUTES.craftMethod}>
              View the CRAFT Method™
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="insights-hero__featured" delay={0.12} amount={0.1}>
          <div className="insights-hero__feature-visual" aria-hidden="true">
            <span className="insights-hero__feature-kicker">Featured insight</span>
            <div className="insights-hero__feature-lines">
              <span />
              <span />
              <span />
            </div>
            <strong>{FEATURED_INSIGHT.coverLabel}</strong>
          </div>

          <div className="insights-hero__feature-copy">
            <div className="insights-hero__feature-meta">
              <span>{FEATURED_INSIGHT.categoryLabel}</span>
              <span>
                <Clock3 aria-hidden="true" size={15} />
                {FEATURED_INSIGHT.readingTime}
              </span>
            </div>
            <h2>{FEATURED_INSIGHT.title}</h2>
            <p>{FEATURED_INSIGHT.summary}</p>
            <Link to={`${ROUTES.insights}/${FEATURED_INSIGHT.slug}`}>
              Read the insight
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>

          <div className="insights-hero__editorial-note">
            <BookOpen aria-hidden="true" size={20} />
            <p>
              Original CampaignCraft Africa analysis. No fabricated clients,
              results or endorsements.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
