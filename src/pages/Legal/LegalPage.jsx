import { useMemo } from "react";

import usePageMeta from "../../hooks/usePageMeta";
import useStructuredData from "../../hooks/useStructuredData";
import LegalDocument from "./components/LegalDocument";
import LegalHero from "./components/LegalHero";
import "./LegalPage.css";

export default function LegalPage({ document }) {
  usePageMeta({
    title: document.metaTitle,
    description: document.metaDescription,
    canonicalPath: document.canonicalPath,
  });

  const structuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: document.title,
      description: document.metaDescription,
      dateModified: "2026-07-29",
      isPartOf: {
        "@type": "WebSite",
        name: "CampaignCraft Africa",
        url: window.location.origin,
      },
      publisher: {
        "@type": "Organization",
        name: "CampaignCraft Africa",
      },
    }),
    [document],
  );

  useStructuredData(`campaigncraft-${document.key}-page`, structuredData);

  return (
    <div className={`legal-page legal-page--${document.key}`}>
      <LegalHero document={document} />
      <LegalDocument document={document} />
    </div>
  );
}
