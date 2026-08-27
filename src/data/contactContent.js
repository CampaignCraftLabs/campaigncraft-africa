import { ROUTES } from "./siteNavigation";

export const CONTACT_PATHWAYS = Object.freeze([
  {
    id: "audit",
    icon: "clipboard",
    eyebrow: "Recommended starting point",
    title: "Campaign Clarity Audit",
    description:
      "Use the structured audit request when you need an evidence-led review of campaign readiness, risks, priorities and the next 90 days.",
    bestFor:
      "Candidates, organisations and institutions that need clarity before commissioning major campaign activity.",
    actionLabel: "Request the Audit",
    to: ROUTES.campaignAudit,
    featured: true,
  },
  {
    id: "services",
    icon: "briefcase",
    eyebrow: "Projects and retained support",
    title: "Service or Project Enquiry",
    description:
      "Discuss campaign strategy, digital communications, creative production, technology, reputation support or analytics.",
    bestFor:
      "Teams with a defined mandate, an upcoming decision point and authority to explore professional support.",
    actionLabel: "Start a Service Enquiry",
    to: `${ROUTES.contact}?enquiry=services#contact-form`,
  },
  {
    id: "crisis",
    icon: "shield-alert",
    eyebrow: "Reputation and high-risk issues",
    title: "Reputation or Crisis Support",
    description:
      "Share a factual summary of an active or emerging reputation issue so we can assess urgency, fit and the appropriate response pathway.",
    bestFor:
      "Lawful organisations facing misinformation, media pressure, account compromise or a fast-moving public issue.",
    actionLabel: "Describe the Situation",
    to: `${ROUTES.contact}?enquiry=crisis#contact-form`,
  },
  {
    id: "training",
    icon: "graduation",
    eyebrow: "Capability building",
    title: "Training and Advisory",
    description:
      "Explore workshops, executive advisory, campaign-team training, communications governance or CRAFT Method™ enablement.",
    bestFor:
      "Campaign teams, NGOs, public institutions and leadership groups strengthening internal capability.",
    actionLabel: "Discuss Training",
    to: `${ROUTES.contact}?enquiry=training#contact-form`,
  },
  {
    id: "partnerships",
    icon: "handshake",
    eyebrow: "Public and professional engagement",
    title: "Partnerships, Media and Speaking",
    description:
      "Invite CampaignCraft Africa to contribute to a responsible event, interview, partnership, panel or public-interest initiative.",
    bestFor:
      "Media organisations, professional networks, institutions and aligned programme partners.",
    actionLabel: "Send an Invitation",
    to: `${ROUTES.contact}?enquiry=partnerships#contact-form`,
  },
  {
    id: "general",
    icon: "messages",
    eyebrow: "Other enquiries",
    title: "General Conversation",
    description:
      "Use the general pathway for a legitimate enquiry that does not clearly fit the categories above.",
    bestFor:
      "Responsible questions, introductions and opportunities that require initial routing.",
    actionLabel: "Contact the Team",
    to: `${ROUTES.contact}?enquiry=general#contact-form`,
  },
]);

export const CONTACT_GOOD_FIT = Object.freeze([
  {
    title: "A lawful, identifiable mandate",
    description:
      "You can explain the office, cause, institution, programme or public objective behind the enquiry.",
  },
  {
    title: "Authority to begin the conversation",
    description:
      "You are the decision-maker, an authorised representative or a legitimate adviser acting with permission.",
  },
  {
    title: "A real communication problem",
    description:
      "You are seeking clarity, strategy, capability or responsible execution—not artificial attention or manufactured support.",
  },
  {
    title: "Readiness for evidence and honest trade-offs",
    description:
      "You are willing to share relevant context, constraints, risks and evidence so recommendations can be defensible.",
  },
]);

export const CONTACT_PREPARATION = Object.freeze([
  "The mandate or public objective you are trying to advance",
  "The geographic scope, audience or institution involved",
  "The relevant date, decision point or operating timeline",
  "What has already been attempted and where clarity is missing",
  "Who will approve decisions and provide access to evidence",
]);

export const CONTACT_NOT_SUITABLE = Object.freeze([
  "Requests to fabricate support, polls, endorsements, evidence or campaign results",
  "Anonymous or disguised influence operations without clear lawful authority",
  "Deepfakes, deceptive impersonation, intimidation, harassment or identity-based attacks",
  "Use of stolen databases, hacked material or unlawfully obtained personal information",
  "Demands for guaranteed victory, virality, media coverage or public acceptance",
]);

export const CONTACT_PRIVACY_POINTS = Object.freeze([
  {
    title: "Purpose-limited collection",
    description:
      "We collect the details needed to understand, route, screen and respond to your enquiry.",
  },
  {
    title: "Data minimisation",
    description:
      "Share enough context for an initial assessment, but do not send unnecessary personal, confidential or sensitive records.",
  },
  {
    title: "Controlled access",
    description:
      "Enquiry information should be accessible only to authorised people involved in qualification, conflict and ethics review.",
  },
  {
    title: "No automatic engagement",
    description:
      "Submitting the form does not create a client relationship, confidentiality obligation or guarantee that an engagement will be accepted.",
  },
]);

export const CONTACT_FORM_ENQUIRY_TYPES = Object.freeze([
  { value: "services", label: "Service or project enquiry" },
  { value: "crisis", label: "Reputation or crisis support" },
  { value: "training", label: "Training and advisory" },
  { value: "partnerships", label: "Partnerships, media or speaking" },
  { value: "general", label: "General enquiry" },
]);

export const CONTACT_TIMELINES = Object.freeze([
  "Active issue or immediate decision",
  "Within two weeks",
  "Within one month",
  "Within one to three months",
  "Exploratory — no fixed date yet",
]);

export const CONTACT_PREFERRED_CHANNELS = Object.freeze([
  "Email",
  "Phone or WhatsApp",
  "Video call",
  "No preference",
]);

export const CONTACT_NEXT_STEPS = Object.freeze([
  {
    title: "Review",
    description:
      "We check whether the enquiry includes enough information to understand the mandate and requested support.",
  },
  {
    title: "Screen",
    description:
      "We assess authority, fit, conflicts, ethical compatibility and whether specialist review may be required.",
  },
  {
    title: "Route",
    description:
      "We direct the enquiry to the appropriate service, audit, advisory or response pathway.",
  },
  {
    title: "Clarify",
    description:
      "Where appropriate, we request missing information or propose a structured first conversation.",
  },
]);

export const VALID_CONTACT_ENQUIRY_VALUES = Object.freeze(
  CONTACT_FORM_ENQUIRY_TYPES.map((item) => item.value),
);
