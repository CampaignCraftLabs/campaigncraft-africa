export const ETHICS_HERO_TESTS = Object.freeze([
  "Truthfulness",
  "Evidence",
  "Respect and public safety",
  "Legal and ethical defensibility",
  "Data responsibility",
  "Public credibility",
]);

export const RESPONSIBLE_COMMUNICATION_PRINCIPLES = Object.freeze([
  {
    icon: "truth",
    title: "Truth before reach",
    description:
      "We do not trade accuracy for speed, attention or tactical advantage. Material claims must have an identifiable source, responsible owner and appropriate approval.",
    standard:
      "Correct meaningful errors clearly and without hiding the original context.",
  },
  {
    icon: "evidence",
    title: "Evidence before assertion",
    description:
      "Research, approved records, credible public sources and direct verification guide our recommendations and campaign communication.",
    standard:
      "Separate verified fact, client claim, professional interpretation and recommendation.",
  },
  {
    icon: "identity",
    title: "Clear identity and attribution",
    description:
      "People should be able to understand who is speaking, on whose authority and whether content is official, sponsored, simulated or illustrative.",
    standard:
      "No impersonation, hidden fake-news pages or deceptive source presentation.",
  },
  {
    icon: "dignity",
    title: "Human dignity and public safety",
    description:
      "Communication must not dehumanise communities, incite hostility, exploit trauma or place individuals at avoidable physical, social or reputational risk.",
    standard:
      "Disagreement never justifies tribal, religious, identity-based or personal attacks.",
  },
  {
    icon: "participation",
    title: "Free and informed participation",
    description:
      "We support persuasion through clear ideas and credible evidence—not intimidation, suppression, coercion, harassment or manufactured consensus.",
    standard:
      "Public engagement should expand informed choice, not manipulate people into silence.",
  },
  {
    icon: "measurement",
    title: "Honest measurement",
    description:
      "Reports distinguish activity, immediate outputs, longer-term outcomes and evidence-informed interpretation.",
    standard:
      "Followers, impressions, comments or event attendance are never presented as proven votes or guaranteed public support.",
  },
]);

export const PROHIBITED_PRACTICE_GROUPS = Object.freeze([
  {
    icon: "fabrication",
    title: "Fabrication and deceptive content",
    practices: [
      "Misinformation, knowingly false claims or materially misleading omissions",
      "Fabricated endorsements, testimonials, public records or policy evidence",
      "Fake opinion polls or invented research findings",
      "Manipulated crowd images presented as real attendance or support",
      "Deceptive political advertising or undisclosed fake-news properties",
    ],
  },
  {
    icon: "synthetic",
    title: "Synthetic deception and impersonation",
    practices: [
      "Deepfake audio, video or imagery used to misrepresent a real person",
      "Impersonation of candidates, institutions, journalists, supporters or opponents",
      "Synthetic statements, quotes or evidence attributed to people who did not create them",
      "Undisclosed automated accounts presented as genuine citizens",
    ],
  },
  {
    icon: "abuse",
    title: "Abuse, intimidation and division",
    practices: [
      "Voter intimidation, threats or suppression of lawful participation",
      "Tribal, religious, ethnic, gender-based or identity-based attacks",
      "Coordinated harassment, doxxing or encouragement of mob abuse",
      "Communication designed to inflame violence or exploit active trauma",
    ],
  },
  {
    icon: "inauthentic",
    title: "Inauthentic influence and false assurance",
    practices: [
      "Purchased fake followers, bot networks or manufactured grassroots activity",
      "Coordinated deception intended to conceal the real source of a campaign",
      "Stolen, hacked or unlawfully obtained databases and information",
      "Guaranteed-election, nomination, virality, media-coverage or public-acceptance claims",
    ],
  },
]);

export const DATA_STANDARDS = Object.freeze([
  {
    icon: "ownership",
    title: "Client ownership",
    description:
      "Official accounts, domains, databases, analytics and recovery methods should remain under documented client ownership—not the personal control of an employee or vendor.",
  },
  {
    icon: "lawful",
    title: "Lawful collection and clear purpose",
    description:
      "Contact lists and personal information require a documented source, legitimate purpose and appropriate notice. Data gathered for one purpose is not silently repurposed for another.",
  },
  {
    icon: "minimum",
    title: "Data minimisation",
    description:
      "We request and retain only the information reasonably required for the agreed work. Sensitive files, passwords and unnecessary identity data should not be sent through ordinary forms or messaging channels.",
  },
  {
    icon: "access",
    title: "Role-based access",
    description:
      "Access is limited to authorised people, protected with appropriate authentication and removed when no longer required. Administrator and recovery access should be documented.",
  },
  {
    icon: "choice",
    title: "Notice, consent and opt-out",
    description:
      "Forms and outreach systems should explain how information will be used and provide a practical route for questions, correction, withdrawal or opt-out where applicable.",
  },
  {
    icon: "retention",
    title: "Retention, handover and deletion",
    description:
      "Project information follows an agreed retention approach. At close-out, access is removed, client assets are handed over and information no longer required is securely deleted or archived according to the agreement.",
  },
  {
    icon: "incident",
    title: "Incident readiness",
    description:
      "Suspected compromise, unauthorised disclosure, hacked accounts or sensitive-data loss is escalated promptly, documented and handled with the client and appropriate specialists.",
  },
  {
    icon: "targeting",
    title: "Responsible audience use",
    description:
      "We do not use sensitive personal information to exploit vulnerability, inflame identity divisions or conceal unlawful profiling. Audience strategy must remain defensible, proportionate and respectful.",
  },
]);

export const AI_POLICY_LEVELS = Object.freeze([
  {
    tone: "allowed",
    label: "Permitted with normal review",
    title: "Assistive, low-risk uses",
    description:
      "AI may support internal efficiency where it does not replace human accountability or create a false representation of people or evidence.",
    examples: [
      "Brainstorming, outlines and alternative phrasing",
      "Summarising authorised source materials",
      "Transcription, translation and accessibility support",
      "Content tagging, version comparison and internal organisation",
      "Draft analysis that is independently checked before use",
    ],
  },
  {
    tone: "review",
    label: "Senior review required",
    title: "Public-facing or higher-risk uses",
    description:
      "AI-assisted public content, synthetic media, sensitive-topic analysis or automated engagement requires documented human review, factual verification and an approval decision.",
    examples: [
      "Public statements, policy explainers and crisis drafts",
      "Synthetic images, voice or video used for legitimate illustration",
      "Automated moderation, response suggestions or audience analysis",
      "Content involving allegations, security, health, finance or vulnerable groups",
      "Material that could reasonably be mistaken for documentary evidence",
    ],
  },
  {
    tone: "refused",
    label: "Not permitted",
    title: "Deceptive or harmful uses",
    description:
      "CampaignCraft Africa will not use AI to create false evidence, impersonate people, manufacture support, obscure accountability or target people through exploitative profiling.",
    examples: [
      "Deepfakes or cloned voices presented as authentic",
      "Fabricated quotes, crowds, endorsements, polls or events",
      "Undisclosed bots pretending to be genuine supporters",
      "Harassment, intimidation or identity-based attack systems",
      "Uploading confidential or personal data into unapproved AI services",
    ],
  },
]);

export const AI_CONTROL_STANDARDS = Object.freeze([
  "A named human remains accountable for every public output.",
  "Facts, quotes, statistics and sources are independently verified.",
  "Synthetic or materially altered media is labelled when context could otherwise mislead.",
  "Consent, copyright, confidentiality and likeness rights are respected.",
  "High-risk content receives senior, legal, policy or specialist review where appropriate.",
  "AI tools are not given passwords, secret credentials or unnecessary personal information.",
]);

export const CRISIS_CONDUCT_STEPS = Object.freeze([
  {
    number: "01",
    title: "Detect and preserve",
    description:
      "Capture the original material, time, source, reach and available evidence before content changes or disappears.",
  },
  {
    number: "02",
    title: "Classify and escalate",
    description:
      "Assess safety, legal, data, account, reputational and public-interest risk; appoint an authorised incident lead.",
  },
  {
    number: "03",
    title: "Verify before responding",
    description:
      "Separate what is known, unknown, alleged and still being checked. Do not fill information gaps with speculation.",
  },
  {
    number: "04",
    title: "Approve one source of truth",
    description:
      "Use a clear decision path, approved facts, a response owner and consistent language across spokespeople and channels.",
  },
  {
    number: "05",
    title: "Respond proportionately",
    description:
      "Protect people first, correct harmful falsehoods, acknowledge uncertainty and avoid escalating attention without a strategic reason.",
  },
  {
    number: "06",
    title: "Monitor, correct and learn",
    description:
      "Track developments, publish material corrections, preserve a decision log and complete a post-incident review.",
  },
]);

export const CRISIS_ESCALATION_TRIGGERS = Object.freeze([
  "Threats to life, physical safety or public order",
  "Legal allegations, court matters or law-enforcement issues",
  "Hacked accounts, impersonation or coordinated manipulation",
  "Sensitive personal information or suspected data compromise",
  "Rapidly spreading harmful false information",
  "Material financial, health, security or safeguarding claims",
]);

export const CLIENT_ACCEPTANCE_CRITERIA = Object.freeze([
  {
    title: "Authority",
    description:
      "The prospect has identifiable authority to request the work, provide access and approve campaign communication.",
  },
  {
    title: "Lawful, identifiable purpose",
    description:
      "The office, cause, public objective, geography and intended activity can be understood and assessed.",
  },
  {
    title: "Conflict clearance",
    description:
      "No unmanaged conflict exists with an opposing client or another obligation that would compromise professional independence.",
  },
  {
    title: "Evidence and approval responsibility",
    description:
      "The client will provide accurate information, authorised source materials and accountable approvers for public claims.",
  },
  {
    title: "Data provenance",
    description:
      "Contact lists, account access, creative assets and campaign information have a lawful and explainable source.",
  },
  {
    title: "Ethical compatibility",
    description:
      "The prospect accepts CampaignCraft Africa’s refusal of misinformation, intimidation, impersonation, harassment, stolen data and deceptive practices.",
  },
  {
    title: "Operational readiness",
    description:
      "The timeline, access, decision structure, payment terms and required specialist reviews support responsible delivery.",
  },
  {
    title: "No-guarantee understanding",
    description:
      "The prospect understands that election victory, virality, public acceptance, nomination and media coverage cannot be guaranteed.",
  },
]);

export const ENGAGEMENT_DECISIONS = Object.freeze([
  {
    status: "Accepted",
    description:
      "The mandate is lawful, ethically compatible and operationally suitable for the proposed scope.",
  },
  {
    status: "Accepted with conditions",
    description:
      "Work may proceed after defined safeguards, approvals, scope limits or data controls are documented.",
  },
  {
    status: "Specialist review required",
    description:
      "Legal, policy, security, safeguarding or other professional advice is required before a final engagement decision.",
  },
  {
    status: "Declined",
    description:
      "CampaignCraft Africa will not proceed where the mandate is unlawful, deceptive, unsafe, conflicted or incompatible with these standards.",
  },
]);

export const STANDARDS_ENFORCEMENT = Object.freeze([
  {
    number: "01",
    title: "Screen",
    description:
      "Assess the prospect, mandate, conflict position, authority, data source and ethical compatibility before work begins.",
  },
  {
    number: "02",
    title: "Document",
    description:
      "Record scope, responsibilities, approvals, exclusions, data controls and escalation rules in the proposal and agreement.",
  },
  {
    number: "03",
    title: "Review",
    description:
      "Apply the Trust Standard to strategy, claims, creative work, technology, reporting and high-risk decisions.",
  },
  {
    number: "04",
    title: "Pause or refuse",
    description:
      "Stop work or withhold content where a request creates material ethical, legal, safety, data or reputational risk.",
  },
  {
    number: "05",
    title: "Correct or disengage",
    description:
      "Require correction, remove access or end the engagement where serious breaches are not resolved.",
  },
]);
