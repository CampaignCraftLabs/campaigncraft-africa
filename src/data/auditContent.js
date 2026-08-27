export const AUDIT_HERO_FACTS = Object.freeze([
  { value: "09", label: "Readiness dimensions" },
  { value: "30", label: "Day action plan" },
  { value: "90", label: "Day strategic roadmap" },
]);

export const AUDIT_PURPOSE_PILLARS = Object.freeze([
  {
    id: "evidence",
    title: "Evidence before judgement",
    description:
      "Ratings are assigned only after reviewing authorised documents, public platforms, analytics, interviews and other relevant evidence.",
  },
  {
    id: "independence",
    title: "Honest internal review",
    description:
      "A two-person internal review moderates findings before presentation so that urgency, risk and opportunity are not shaped by unsupported impressions or sales pressure.",
  },
  {
    id: "decisions",
    title: "Recommendations built for action",
    description:
      "The audit converts evidence into priority decisions, accountable actions and a practical sequence for stabilising, building and improving the campaign system.",
  },
]);

export const AUDIT_ASSESSMENT_AREAS = Object.freeze([
  {
    id: "strategy-and-objectives",
    number: "01",
    title: "Strategy and objectives",
    weight: "15%",
    icon: "target",
    description:
      "Tests whether the mandate, public objective, success measures, authority, risks and decision structure are clear enough to guide disciplined work.",
    checks: ["Mandate clarity", "Success criteria", "Decision authority"],
  },
  {
    id: "brand-and-positioning",
    number: "02",
    title: "Brand and positioning",
    weight: "10%",
    icon: "badge",
    description:
      "Reviews identity consistency, public differentiation, visual credibility, accessibility and the campaign's ability to present one coherent position.",
    checks: ["Identity consistency", "Public positioning", "Visual credibility"],
  },
  {
    id: "messaging-and-evidence",
    number: "03",
    title: "Messaging and evidence",
    weight: "15%",
    icon: "message",
    description:
      "Examines the central message, supporting pillars, proof points, audience relevance, inclusive language and consistency across speeches and channels.",
    checks: ["Core message", "Proof points", "Audience relevance"],
  },
  {
    id: "content-system",
    number: "04",
    title: "Content system",
    weight: "15%",
    icon: "layers",
    description:
      "Assesses editorial planning, creative resources, platform adaptation, fact review, approval workflows, accessibility and archive control.",
    checks: ["Editorial planning", "Approval workflow", "Creative capacity"],
  },
  {
    id: "digital-platforms",
    number: "05",
    title: "Digital platforms",
    weight: "10%",
    icon: "globe",
    description:
      "Reviews official status, ownership, optimisation, security, channel purpose, baseline analytics and duplicated or impersonating accounts.",
    checks: ["Account ownership", "Channel purpose", "Platform readiness"],
  },
  {
    id: "audience-and-community",
    number: "06",
    title: "Audience and community engagement",
    weight: "10%",
    icon: "users",
    description:
      "Tests whether priority communities are understood and whether feedback, volunteer, message-response and participation systems work responsibly.",
    checks: ["Priority audiences", "Feedback systems", "Participation pathways"],
  },
  {
    id: "reputation-and-crisis",
    number: "07",
    title: "Reputation and crisis readiness",
    weight: "10%",
    icon: "shield-alert",
    description:
      "Identifies misinformation, impersonation, contradictory claims, account compromise, media controversy and approval-delay risks before pressure rises.",
    checks: ["Risk register", "Escalation rules", "Response readiness"],
  },
  {
    id: "technology-security-data",
    number: "08",
    title: "Technology, security and data",
    weight: "10%",
    icon: "lock",
    description:
      "Examines ownership, access control, multi-factor authentication, domains, hosting, forms, data sources, privacy controls and vendor access.",
    checks: ["System ownership", "Access security", "Data responsibility"],
  },
  {
    id: "measurement-and-reporting",
    number: "09",
    title: "Measurement and reporting",
    weight: "5%",
    icon: "chart",
    description:
      "Checks whether useful performance evidence is available and whether reporting leads to decisions rather than collecting numbers without action.",
    checks: ["Baseline metrics", "Decision reporting", "Learning rhythm"],
  },
]);

export const AUDIT_PROCESS = Object.freeze([
  {
    number: "01",
    title: "Qualify and screen",
    description:
      "We confirm authority, ethical fit, conflict status, objectives, timing and whether a professional audit is the right first engagement.",
    output: "Fit and ethics decision",
  },
  {
    number: "02",
    title: "Confirm scope and evidence",
    description:
      "We agree the audit boundaries, authorised decision-makers and information request before any rating or recommendation is made.",
    output: "Scope and evidence plan",
  },
  {
    number: "03",
    title: "Conduct discovery",
    description:
      "A structured strategy interview clarifies the mandate, audiences, public concerns, credibility, risks, resources and near-term decisions.",
    output: "Discovery and mandate record",
  },
  {
    number: "04",
    title: "Review and score",
    description:
      "Platforms, brand, messaging, content, community, reputation, technology, data and measurement are reviewed against documented evidence.",
    output: "Evidence log and scorecard",
  },
  {
    number: "05",
    title: "Moderate and prioritise",
    description:
      "Scores are reviewed internally, urgent risks are separated from ordinary improvements and recommendations are ordered by impact and urgency.",
    output: "Findings and priority matrix",
  },
  {
    number: "06",
    title: "Present and activate",
    description:
      "We present the findings, secure decisions and translate recommendations into a 30-day action plan and 90-day roadmap.",
    output: "Decision-ready implementation roadmap",
  },
]);

export const AUDIT_DELIVERABLES = Object.freeze([
  {
    id: "executive-findings",
    title: "Executive findings report",
    description:
      "A clear account of the audit purpose, strongest capabilities, most urgent risks, primary opportunity and decisions required.",
  },
  {
    id: "readiness-score",
    title: "Weighted readiness scorecard",
    description:
      "Evidence-based ratings across nine dimensions, with an overall readiness interpretation and material risk notes.",
  },
  {
    id: "evidence-risk",
    title: "Evidence and risk record",
    description:
      "A traceable record separating verified facts, client claims, observations and recommendations, supported by a prioritised risk view.",
  },
  {
    id: "priority-matrix",
    title: "Priority decision matrix",
    description:
      "Recommendations ordered by impact, urgency and effort so leadership can distinguish immediate corrections from larger strategic projects.",
  },
  {
    id: "thirty-day-plan",
    title: "30-day action plan",
    description:
      "A four-week stabilisation plan with priority outcomes, actions, owners and evidence of completion.",
  },
  {
    id: "ninety-day-roadmap",
    title: "90-day strategic roadmap",
    description:
      "A phased route from stabilising and correcting to building, launching, optimising and scaling responsibly.",
  },
]);

export const READINESS_SCALE = Object.freeze([
  {
    range: "80–100",
    label: "Strong",
    description: "Ready to scale with targeted optimisation.",
  },
  {
    range: "60–79",
    label: "Developing",
    description: "Functional foundation with several important gaps.",
  },
  {
    range: "40–59",
    label: "Needs attention",
    description: "Material weaknesses require a structured improvement plan.",
  },
  {
    range: "0–39",
    label: "High risk",
    description:
      "Immediate correction is required before high-intensity campaign activity.",
  },
]);

export const AUDIT_SUITABILITY = Object.freeze({
  suitable: [
    "A campaign, cause or public mandate needs a disciplined starting point.",
    "Leadership is uncertain what to prioritise across message, content, platforms or technology.",
    "Different teams or vendors are working without one connected strategy.",
    "A launch, transition, debate, policy announcement or campaign phase is approaching.",
    "Reputation, account ownership, security, data or approval risks need independent review.",
    "The client is prepared to provide evidence, authorised access and decision-maker participation.",
  ],
  unsuitable: [
    "The prospect wants a guarantee of victory, virality, public acceptance or media coverage.",
    "The request depends on misinformation, intimidation, hate, impersonation or harassment.",
    "Stolen, hacked or unlawfully obtained data is being offered or requested.",
    "The principal or contact has no authority to provide access, evidence or approvals.",
    "The client wants an election forecast, legal opinion or substitute for professional legal advice.",
    "The prospect will not disclose material risks or provide accurate information for review.",
  ],
});

export const ETHICAL_SCREENING_CHECKS = Object.freeze([
  "Authority to engage CampaignCraft Africa and identify authorised decision-makers",
  "A lawful, identifiable office, cause, institution or public-engagement objective",
  "Acceptance that political, media and public outcomes cannot be guaranteed",
  "Commitment to provide accurate information, approved evidence and responsible access",
  "No direct conflict with an opposing client in the same active contest",
  "No intimidation, hate, harassment, impersonation, deepfakes or misinformation",
  "No stolen, hacked or unlawfully obtained databases, accounts or materials",
  "A delivery scope that can be performed lawfully, safely and ethically",
]);

export const SCREENING_OUTCOMES = Object.freeze([
  "Approved",
  "Approved with conditions",
  "Legal review required",
  "Declined",
]);

export const ORGANISATION_TYPES = Object.freeze([
  "Political candidate or campaign",
  "Political organisation",
  "Advocacy organisation or NGO",
  "Public institution or government communication team",
  "Public-affairs organisation",
  "Purpose-driven leader or leadership team",
  "Other lawful public-communications engagement",
]);

export const CAMPAIGN_STAGES = Object.freeze([
  "Early exploration or pre-launch",
  "Strategy and foundation development",
  "Active campaign or public-engagement delivery",
  "Major launch, event or decision approaching",
  "Reputation or crisis concern",
  "Post-campaign review or institutional improvement",
]);

export const AUDIT_CHALLENGE_OPTIONS = Object.freeze([
  "Strategy and objectives",
  "Brand, positioning or messaging",
  "Content planning and creative production",
  "Digital platforms and account ownership",
  "Audience, community or volunteer engagement",
  "Reputation, media or crisis readiness",
  "Campaign technology, security or data",
  "Analytics, measurement or reporting",
]);
