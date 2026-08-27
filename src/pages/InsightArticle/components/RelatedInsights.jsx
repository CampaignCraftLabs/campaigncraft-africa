import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import InsightCard from "../../../components/insights/InsightCard";
import SectionHeader from "../../../components/ui/SectionHeader";
import { ROUTES } from "../../../data/siteNavigation";
import "./RelatedInsights.css";

export default function RelatedInsights({ articles }) {
  return (
    <section className="related-insights section-block" aria-labelledby="related-insights-title">
      <div className="container">
        <div className="related-insights__header">
          <SectionHeader
            eyebrow="Continue exploring"
            title="Related strategic perspectives"
            description="More CampaignCraft Africa thinking on clarity, trust, technology and responsible public engagement."
            titleId="related-insights-title"
          />
          <Link to={ROUTES.insights}>
            <ArrowLeft aria-hidden="true" size={17} />
            Back to all insights
          </Link>
        </div>

        <div className="related-insights__grid">
          {articles.map((article, index) => (
            <Reveal
              key={article.slug}
              delay={index * 0.05}
              amount={0.08}
            >
              <InsightCard article={article} compact />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
