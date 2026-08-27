import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import InsightShareTools from "./InsightShareTools";
import "./InsightBody.css";

function ArticleBlock({ block }) {
  if (block.type === "paragraph") {
    return <p>{block.text}</p>;
  }

  if (block.type === "list") {
    const ListElement = block.ordered ? "ol" : "ul";
    return (
      <ListElement>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ListElement>
    );
  }

  if (block.type === "callout") {
    return (
      <aside className="insight-body__callout">
        <strong>{block.title}</strong>
        <p>{block.text}</p>
      </aside>
    );
  }

  return null;
}

export default function InsightBody({ article }) {
  return (
    <section className="insight-body section-block" aria-label="Insight article">
      <div className="container insight-body__layout">
        <aside className="insight-body__sidebar" aria-label="Article navigation">
          <div className="insight-body__sidebar-inner">
            <nav aria-label="On this page">
              <p>On this page</p>
              <ol>
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.title}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <InsightShareTools title={article.title} />

            <div className="insight-body__sidebar-cta">
              <p>Need a structured readiness picture?</p>
              <Link to={ROUTES.campaignAudit}>
                Explore the Campaign Clarity Audit
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </aside>

        <div className="insight-body__content">
          <Reveal className="insight-body__takeaways" amount={0.1}>
            <p className="eyebrow">Key takeaways</p>
            <ul>
              {article.keyTakeaways.map((takeaway) => (
                <li key={takeaway}>
                  <CheckCircle2 aria-hidden="true" size={19} />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {article.sections.map((section, index) => (
            <Reveal
              as="section"
              className="insight-body__section"
              key={section.id}
              delay={Math.min(index * 0.03, 0.1)}
              amount={0.06}
            >
              <h2 id={section.id}>{section.title}</h2>
              {section.blocks.map((block, blockIndex) => (
                <ArticleBlock key={`${section.id}-${block.type}-${blockIndex}`} block={block} />
              ))}
            </Reveal>
          ))}

          <Reveal className="insight-body__closing" amount={0.1}>
            <p className="eyebrow">CampaignCraft Africa</p>
            <h2>Strategy. Stories. Trust.</h2>
            <p>
              We help public leaders and organisations turn communication
              questions into disciplined strategy, credible stories and
              responsible campaign systems.
            </p>
            <Link className="button button--primary" to={ROUTES.contact}>
              Start a conversation
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
