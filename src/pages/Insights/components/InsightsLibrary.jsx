import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import InsightCard from "../../../components/insights/InsightCard";
import SectionHeader from "../../../components/ui/SectionHeader";
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
} from "../../../data/insightsContent";
import "./InsightsLibrary.css";

export default function InsightsLibrary() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("topic") ?? "all";
  const searchQuery = searchParams.get("q") ?? "";

  const filteredArticles = useMemo(() => {
    const normalisedQuery = searchQuery.trim().toLowerCase();

    return INSIGHT_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "all" || article.category === selectedCategory;
      const matchesQuery =
        !normalisedQuery ||
        [article.title, article.summary, article.categoryLabel, article.coverLabel]
          .join(" ")
          .toLowerCase()
          .includes(normalisedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const updateParam = (key, value, emptyValue = "") => {
    const nextParams = new URLSearchParams(searchParams);

    if (!value || value === emptyValue) nextParams.delete(key);
    else nextParams.set(key, value);

    setSearchParams(nextParams, { replace: true });
  };

  const clearFilters = () => setSearchParams({}, { replace: true });

  return (
    <section
      className="insights-library section-block"
      id="insights-library"
      aria-labelledby="insights-library-title"
    >
      <div className="container">
        <SectionHeader
          eyebrow="The insight library"
          title="Explore ideas by the decision you need to make."
          description="Search the editorial library or filter by topic. Every article is written to support clearer, more responsible public communication."
          titleId="insights-library-title"
        />

        <div className="insights-library__toolbar" aria-label="Filter insights">
          <div className="insights-library__search">
            <Search aria-hidden="true" size={19} />
            <label className="visually-hidden" htmlFor="insights-search">
              Search insights
            </label>
            <input
              id="insights-search"
              type="search"
              value={searchQuery}
              onChange={(event) => updateParam("q", event.target.value)}
              placeholder="Search titles and topics"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => updateParam("q", "")}
                aria-label="Clear search"
              >
                <X aria-hidden="true" size={17} />
              </button>
            ) : null}
          </div>

          <div className="insights-library__topics" role="group" aria-label="Insight topics">
            <span className="insights-library__topics-label">
              <SlidersHorizontal aria-hidden="true" size={17} />
              Topics
            </span>
            {INSIGHT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                className={selectedCategory === category.id ? "is-active" : ""}
                onClick={() => updateParam("topic", category.id, "all")}
                aria-pressed={selectedCategory === category.id}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="insights-library__status" aria-live="polite">
          <p>
            Showing <strong>{filteredArticles.length}</strong>{" "}
            {filteredArticles.length === 1 ? "insight" : "insights"}
          </p>
          {selectedCategory !== "all" || searchQuery ? (
            <button type="button" onClick={clearFilters}>
              Clear filters
            </button>
          ) : null}
        </div>

        {filteredArticles.length ? (
          <div className="insights-library__grid">
            {filteredArticles.map((article, index) => (
              <Reveal
                className="insights-library__item"
                key={article.slug}
                delay={Math.min(index * 0.04, 0.16)}
                amount={0.08}
              >
                <InsightCard article={article} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="insights-library__empty">
            <Search aria-hidden="true" size={30} />
            <h3>No insight matches those filters.</h3>
            <p>Try a broader topic or remove the search phrase.</p>
            <button className="button button--secondary" type="button" onClick={clearFilters}>
              Reset the library
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
