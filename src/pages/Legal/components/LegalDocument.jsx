import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  MessageSquareText,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import "./LegalDocument.css";

function LegalCallout({ block }) {
  const Icon = block.tone === "warning" ? AlertCircle : FileCheck2;

  return (
    <aside className={`legal-block legal-block--${block.tone ?? "standard"}`}>
      <Icon aria-hidden="true" size={22} />
      <div>
        <h3>{block.title}</h3>
        <p>{block.text}</p>
      </div>
    </aside>
  );
}

function LegalLinkCard({ block, external = false }) {
  const content = (
    <>
      <span className="legal-link-card__icon" aria-hidden="true">
        <MessageSquareText size={22} />
      </span>
      <span>
        <strong>{block.title}</strong>
        <small>{block.text}</small>
        <em>{block.linkLabel}</em>
      </span>
      <ArrowUpRight aria-hidden="true" size={19} />
    </>
  );

  if (external) {
    return (
      <a
        className="legal-link-card"
        href={block.href}
        target="_blank"
        rel="noreferrer"
      >
        {content}
        <span className="visually-hidden"> — opens in a new tab</span>
      </a>
    );
  }

  return (
    <Link className="legal-link-card" to={block.to}>
      {content}
    </Link>
  );
}

function LegalBlock({ block }) {
  switch (block.type) {
    case "intro":
      return <p className="legal-section__intro">{block.text}</p>;
    case "paragraph":
      return <p>{block.text}</p>;
    case "list":
      return (
        <ul className="legal-section__list">
          {block.items.map((item) => (
            <li key={item}>
              <CheckCircle2 aria-hidden="true" size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "definitionList":
      return (
        <dl className="legal-section__definitions">
          {block.items.map((item) => (
            <div key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      );
    case "callout":
      return <LegalCallout block={block} />;
    case "contact":
    case "internalLink":
      return <LegalLinkCard block={block} />;
    case "external":
      return <LegalLinkCard block={block} external />;
    default:
      return null;
  }
}

export default function LegalDocument({ document }) {
  return (
    <section
      className="legal-document"
      id="legal-document"
      aria-label={`${document.title} document`}
    >
      <div className="container legal-document__layout">
        <aside className="legal-document__sidebar" aria-label="On this page">
          <nav className="legal-document__toc">
            <p>On this page</p>
            <ol>
              {document.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="legal-document__article">
          <Reveal className="legal-document__notice" amount={0.1}>
            <AlertCircle aria-hidden="true" size={22} />
            <div>
              <h2>{document.notice.title}</h2>
              <p>{document.notice.text}</p>
            </div>
          </Reveal>

          {document.sections.map((section) => (
            <Reveal
              as="section"
              className="legal-section"
              id={section.id}
              key={section.id}
              amount={0.06}
            >
              <h2>{section.title}</h2>
              <div className="legal-section__content">
                {section.blocks.map((block, index) => (
                  <LegalBlock
                    block={block}
                    key={`${section.id}-${block.type}-${index}`}
                  />
                ))}
              </div>
            </Reveal>
          ))}
        </article>
      </div>
    </section>
  );
}
