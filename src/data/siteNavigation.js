export const ROUTES = Object.freeze({
  home: "/",
  about: "/about",
  services: "/services",
  serviceDetail: "/services/:serviceSlug",
  craftMethod: "/craft-method",
  campaignAudit: "/campaign-clarity-audit",
  insights: "/insights",
  insightDetail: "/insights/:insightSlug",
  ethics: "/ethics-and-standards",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms-of-use",
});

export const PRIMARY_NAVIGATION = Object.freeze([
  { label: "About", to: ROUTES.about },
  { label: "Services", to: ROUTES.services },
  { label: "CRAFT Method", to: ROUTES.craftMethod },
  { label: "Insights", to: ROUTES.insights },
  { label: "Ethics", to: ROUTES.ethics },
]);

export const FOOTER_NAVIGATION = Object.freeze([
  {
    title: "Company",
    links: [
      { label: "About", to: ROUTES.about },
      { label: "CRAFT Method™", to: ROUTES.craftMethod },
      { label: "Ethics and Standards", to: ROUTES.ethics },
      { label: "Contact", to: ROUTES.contact },
    ],
  },
  {
    title: "Expertise",
    links: [
      { label: "Campaign Strategy", to: "/services/campaign-strategy" },
      {
        label: "Digital Communications",
        to: "/services/digital-communications",
      },
      { label: "Creative Production", to: "/services/creative-production" },
      { label: "Campaign Technology", to: "/services/campaign-technology" },
      {
        label: "Reputation and Crisis Support",
        to: "/services/reputation-and-crisis-support",
      },
      {
        label: "Analytics and Intelligence",
        to: "/services/analytics-and-intelligence",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Campaign Clarity Audit", to: ROUTES.campaignAudit },
      { label: "Insights", to: ROUTES.insights },
      { label: "Privacy Policy", to: ROUTES.privacy },
      { label: "Terms of Use", to: ROUTES.terms },
    ],
  },
]);

export const SERVICE_SLUGS = Object.freeze([
  "campaign-strategy",
  "digital-communications",
  "creative-production",
  "campaign-technology",
  "reputation-and-crisis-support",
  "analytics-and-intelligence",
]);
