import { ArrowUpRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "../../data/siteNavigation";
import "./InsightCard.css";

export default function InsightCard({ article, compact = false }) {
  return (
    <article className={`insight-card${compact ? " insight-card--compact" : ""}`}>
      <Link
        className={`insight-card__cover insight-card__cover--${article.coverTone}`}
        to={`${ROUTES.insights}/${article.slug}`}
        aria-label={`Read: ${article.title}`}
      >
        <span>{article.categoryLabel}</span>
        <div aria-hidden="true" className="insight-card__motif">
          <i />
          <i />
          <i />
        </div>
        <strong>{article.coverLabel}</strong>
      </Link>

      <div className="insight-card__body">
        <div className="insight-card__meta">
          <time dateTime={article.publishedDate}>{article.dateLabel}</time>
          <span>
            <Clock3 aria-hidden="true" size={15} />
            {article.readingTime}
          </span>
        </div>
        <h3>
          <Link to={`${ROUTES.insights}/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.summary}</p>
        <Link className="insight-card__link" to={`${ROUTES.insights}/${article.slug}`}>
          Read insight
          <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </article>
  );
}
