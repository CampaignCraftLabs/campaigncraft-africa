import { useMemo } from "react";
import { useParams } from "react-router-dom";

import { getInsightBySlug, getRelatedInsights } from "../../data/insightsContent";
import { ROUTES } from "../../data/siteNavigation";
import usePageMeta from "../../hooks/usePageMeta";
import useStructuredData from "../../hooks/useStructuredData";
import NotFound from "../System/NotFound";
import InsightArticleHero from "./components/InsightArticleHero";
import InsightBody from "./components/InsightBody";
import RelatedInsights from "./components/RelatedInsights";
import "./InsightArticle.css";

export default function InsightArticle() {
  const { insightSlug } = useParams();
  const article = getInsightBySlug(insightSlug);
  const relatedArticles = getRelatedInsights(article);

  usePageMeta({
    title: article
      ? `${article.title} | CampaignCraft Africa Insights`
      : "Insight not found | CampaignCraft Africa",
    description: article?.seoDescription ?? "The requested insight could not be found.",
    canonicalPath: article ? `${ROUTES.insights}/${article.slug}` : ROUTES.insights,
    type: article ? "article" : "website",
  });

  const structuredData = useMemo(() => {
    if (!article) return null;

    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.seoDescription,
      datePublished: article.publishedDate,
      dateModified: article.publishedDate,
      mainEntityOfPage: new URL(
        `${ROUTES.insights}/${article.slug}`,
        window.location.origin,
      ).toString(),
      author: {
        "@type": "Organization",
        name: "CampaignCraft Africa",
      },
      publisher: {
        "@type": "Organization",
        name: "CampaignCraft Africa",
      },
    };
  }, [article]);

  useStructuredData("campaigncraft-insight-article", structuredData);

  if (!article) return <NotFound />;

  return (
    <div className="insight-article-page">
      <article>
        <InsightArticleHero article={article} />
        <InsightBody article={article} />
      </article>
      <RelatedInsights articles={relatedArticles} />
    </div>
  );
}
