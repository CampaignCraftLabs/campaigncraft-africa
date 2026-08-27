import { ArrowLeft, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import { ROUTES } from "../../../data/siteNavigation";
import "./InsightArticleHero.css";

export default function InsightArticleHero({ article }) {
  return (
    <header className="insight-article-hero">
      <div className="container insight-article-hero__inner">
        <Breadcrumbs
          theme="dark"
          items={[
            { label: "Home", to: ROUTES.home },
            { label: "Insights", to: ROUTES.insights },
            { label: article.title },
          ]}
        />

        <Reveal className="insight-article-hero__content">
          <Link className="insight-article-hero__back" to={ROUTES.insights}>
            <ArrowLeft aria-hidden="true" size={17} />
            All insights
          </Link>
          <p className="eyebrow insight-article-hero__eyebrow">{article.categoryLabel}</p>
          <h1>{article.title}</h1>
          <p className="insight-article-hero__summary">{article.summary}</p>
          <div className="insight-article-hero__meta">
            <span>By CampaignCraft Africa</span>
            <time dateTime={article.publishedDate}>{article.dateLabel}</time>
            <span>
              <Clock3 aria-hidden="true" size={16} />
              {article.readingTime}
            </span>
          </div>
        </Reveal>

        <Reveal
          className={`insight-article-hero__visual insight-article-hero__visual--${article.coverTone}`}
          delay={0.1}
          amount={0.08}
        >
          <span>{article.categoryLabel}</span>
          <div className="insight-article-hero__motif" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <strong>{article.coverLabel}</strong>
          <small>Strategy. Stories. Trust.</small>
        </Reveal>
      </div>
    </header>
  );
}
