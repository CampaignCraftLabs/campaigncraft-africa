export const INSIGHT_CATEGORIES = Object.freeze([
  { id: "all", label: "All insights" },
  { id: "strategy", label: "Strategy" },
  { id: "trust", label: "Trust and ethics" },
  { id: "digital", label: "Digital communications" },
  { id: "technology", label: "Campaign technology" },
  { id: "intelligence", label: "Analytics and intelligence" },
]);

const createSection = (id, title, blocks) => ({ id, title, blocks });

export const INSIGHT_ARTICLES = Object.freeze([
  {
    slug: "campaign-clarity-before-content",
    title: "Why campaign clarity must come before content",
    summary:
      "A disciplined campaign does not begin with posting. It begins by defining the mandate, audience, message, risks and decisions that communication must support.",
    category: "strategy",
    categoryLabel: "Strategy",
    publishedDate: "2026-07-29",
    dateLabel: "29 July 2026",
    readingTime: "7 min read",
    featured: true,
    coverLabel: "Clarity before activity",
    coverTone: "navy",
    seoDescription:
      "Learn why campaign clarity should come before content calendars, creative production and platform activity.",
    keyTakeaways: [
      "Content cannot repair an undefined mandate.",
      "A message architecture creates consistency without making every message identical.",
      "Clarity gives teams a basis for prioritisation, approval and measurement.",
    ],
    sections: [
      createSection("activity-is-not-direction", "Activity is not the same as direction", [
        {
          type: "paragraph",
          text: "Campaign teams often feel pressure to become visible quickly. A page is opened, a calendar is filled and creative requests begin moving before the leadership team has agreed what the campaign is trying to change. The result may look active while remaining strategically uncertain.",
        },
        {
          type: "paragraph",
          text: "Clarity does not slow a campaign down. It reduces avoidable rework, contradictory messages, weak approvals and content that attracts attention without advancing the mandate.",
        },
        {
          type: "callout",
          title: "The operating question",
          text: "Before asking what to publish, ask what decision, understanding or participation the communication should make possible.",
        },
      ]),
      createSection("five-clarity-decisions", "Five decisions that should precede production", [
        {
          type: "list",
          ordered: true,
          items: [
            "The mandate: the lawful objective, authority, scope and desired public outcome.",
            "The audience: the people whose understanding, participation or confidence matters most.",
            "The position: the clear, credible idea the campaign wants to own.",
            "The evidence: the facts, proof points and limitations that support public claims.",
            "The decision system: who approves, who responds and how performance informs the next move.",
          ],
        },
        {
          type: "paragraph",
          text: "These decisions form the foundation for message architecture, channel roles, creative direction and measurement. Without them, teams tend to judge content by taste, urgency or internal politics rather than strategic value.",
        },
      ]),
      createSection("message-architecture", "Build a message architecture, not a slogan collection", [
        {
          type: "paragraph",
          text: "A message architecture connects the campaign's central position to supporting themes, evidence, audience concerns and calls to action. It gives different spokespeople and channels enough flexibility to communicate naturally while preserving one coherent public meaning.",
        },
        {
          type: "list",
          items: [
            "A central positioning statement that defines the campaign's public value.",
            "Supporting message pillars that organise the main arguments.",
            "Proof points and approved evidence for each pillar.",
            "Audience-specific framing that remains truthful and consistent.",
            "Clear language for limitations, uncertainty and correction.",
          ],
        },
      ]),
      createSection("clarity-as-management", "Clarity is also a management system", [
        {
          type: "paragraph",
          text: "When objectives and messages are defined, content requests become easier to evaluate. Teams can distinguish urgent work from merely noisy work, identify where evidence is missing and decide which channel is responsible for which outcome.",
        },
        {
          type: "paragraph",
          text: "This is why CampaignCraft Africa begins with clarity. Strategy before activity creates a more credible campaign, a calmer operating rhythm and a stronger basis for public trust.",
        },
      ]),
    ],
  },
  {
    slug: "attention-versus-public-trust",
    title: "Attention is not public trust: how to know the difference",
    summary:
      "Reach, reactions and trending moments can reveal visibility, but they do not prove credibility, understanding or durable public confidence.",
    category: "trust",
    categoryLabel: "Trust and ethics",
    publishedDate: "2026-07-24",
    dateLabel: "24 July 2026",
    readingTime: "6 min read",
    featured: false,
    coverLabel: "Trust before attention",
    coverTone: "gold",
    seoDescription:
      "Understand the difference between campaign attention and public trust, and learn which signals deserve closer attention.",
    keyTakeaways: [
      "High reach may coexist with low understanding or low credibility.",
      "Trust is strengthened by consistency, evidence, respectful conduct and correction.",
      "Measurement should combine platform data with qualitative public signals.",
    ],
    sections: [
      createSection("visibility-can-mislead", "Visibility can be useful—and misleading", [
        {
          type: "paragraph",
          text: "Attention is a distribution signal. It tells a team that people encountered, discussed or reacted to something. Public trust is a relationship signal. It reflects whether people consider the source credible, the message understandable and the conduct worthy of confidence.",
        },
        {
          type: "paragraph",
          text: "A controversial post may travel widely because people reject it. A dramatic claim may generate reactions while weakening confidence when evidence does not support it. Visibility is therefore an input to judgement, not a substitute for judgement.",
        },
      ]),
      createSection("trust-signals", "Look for a wider set of trust signals", [
        {
          type: "list",
          items: [
            "Message comprehension: can priority audiences explain the central idea accurately?",
            "Evidence confidence: do claims remain credible under scrutiny?",
            "Behavioural follow-through: are people taking the intended lawful action?",
            "Consistency: do leaders, channels and materials reinforce one coherent position?",
            "Correction quality: does the campaign acknowledge and repair errors responsibly?",
            "Community feedback: what questions, concerns and misunderstandings recur offline and online?",
          ],
        },
      ]),
      createSection("measure-with-context", "Measure performance with context", [
        {
          type: "paragraph",
          text: "Platform analytics should be read alongside audience research, stakeholder conversations, enquiry quality, volunteer feedback, media interpretation and issue monitoring. No single metric can carry the full meaning of trust.",
        },
        {
          type: "callout",
          title: "A better review question",
          text: "Do not ask only, “How many people saw this?” Also ask, “What did priority audiences understand, believe and do after seeing it?”",
        },
      ]),
      createSection("build-trust-deliberately", "Build trust deliberately", [
        {
          type: "paragraph",
          text: "Trust grows when communication is truthful, useful, consistent and respectful. It also depends on operational behaviour: how quickly questions are answered, how data is handled, how disagreement is treated and whether leaders act in line with their stated values.",
        },
      ]),
    ],
  },
  {
    slug: "ethical-ai-public-communication",
    title: "A practical ethical AI policy for public communication teams",
    summary:
      "AI can support research, drafting and translation, but public communication still requires authorised data, clear review and named human accountability.",
    category: "trust",
    categoryLabel: "Trust and ethics",
    publishedDate: "2026-07-18",
    dateLabel: "18 July 2026",
    readingTime: "8 min read",
    featured: false,
    coverLabel: "Human accountability",
    coverTone: "green",
    seoDescription:
      "A practical framework for responsible AI use in campaigns, advocacy organisations and public communication teams.",
    keyTakeaways: [
      "AI should assist authorised work, not replace accountability.",
      "Confidential data should never enter unapproved tools.",
      "Synthetic media that deceives, impersonates or fabricates support should be prohibited.",
    ],
    sections: [
      createSection("policy-before-tools", "Set the policy before expanding the tools", [
        {
          type: "paragraph",
          text: "Teams often adopt AI one person and one tool at a time. That can create hidden risks around confidential information, fabricated facts, inconsistent tone and unclear responsibility. A useful policy defines acceptable use before experimentation becomes routine production.",
        },
      ]),
      createSection("three-level-framework", "Use a three-level decision framework", [
        {
          type: "list",
          ordered: true,
          items: [
            "Permitted with normal review: authorised summarisation, transcription, translation, ideation and first-draft support using non-sensitive information.",
            "Senior review required: public-facing analysis, sensitive issue communication, synthetic imagery, automated audience interaction and any use that could be misunderstood as human authorship.",
            "Not permitted: deceptive deepfakes, voice cloning, fabricated quotes, synthetic endorsements, undisclosed political bots, harassment or false evidence.",
          ],
        },
      ]),
      createSection("minimum-controls", "Minimum controls for responsible use", [
        {
          type: "list",
          items: [
            "Use only approved tools and accounts.",
            "Do not upload confidential, personal or client-owned data without explicit authorisation and suitable safeguards.",
            "Verify factual claims against reliable primary evidence.",
            "Assign a named human reviewer to every public output.",
            "Record material AI use where legal, ethical or public expectations require disclosure.",
            "Preserve source material and approval history for high-risk work.",
          ],
        },
      ]),
      createSection("accountability-cannot-be-outsourced", "Accountability cannot be outsourced", [
        {
          type: "paragraph",
          text: "An AI system cannot hold a mandate, accept professional responsibility or answer the public. The organisation remains accountable for what it publishes, how it obtained the underlying data and whether the communication respects human dignity and public safety.",
        },
        {
          type: "callout",
          title: "CampaignCraft standard",
          text: "AI may assist the work. It may not become a shield against responsibility for the work.",
        },
      ]),
    ],
  },
  {
    slug: "campaign-dashboard-decisions",
    title: "What a campaign dashboard should help leaders decide",
    summary:
      "A useful dashboard is not a wall of charts. It connects objectives, signals, risks and recommended actions so leaders can make timely decisions.",
    category: "intelligence",
    categoryLabel: "Analytics and intelligence",
    publishedDate: "2026-07-12",
    dateLabel: "12 July 2026",
    readingTime: "7 min read",
    featured: false,
    coverLabel: "Evidence before assumption",
    coverTone: "navy",
    seoDescription:
      "Learn how to design a campaign dashboard around decisions, risks and outcomes instead of vanity metrics.",
    keyTakeaways: [
      "Every metric should connect to an objective or decision.",
      "Dashboards need context, thresholds and ownership.",
      "Qualitative intelligence belongs beside platform analytics.",
    ],
    sections: [
      createSection("start-with-decisions", "Start with decisions, not available data", [
        {
          type: "paragraph",
          text: "Many dashboards are built by collecting every metric a platform can export. This produces volume without necessarily producing intelligence. The better starting point is a list of recurring leadership decisions and the evidence required to make them well.",
        },
      ]),
      createSection("decision-questions", "Define the questions the dashboard must answer", [
        {
          type: "list",
          items: [
            "Are priority audiences encountering and understanding the central message?",
            "Which issues are strengthening or weakening public confidence?",
            "Which channels are producing meaningful participation rather than shallow exposure?",
            "Where are response times, approvals or production capacity creating risk?",
            "What should the team stop, continue, test or escalate next?",
          ],
        },
      ]),
      createSection("context-and-ownership", "Add context, thresholds and ownership", [
        {
          type: "paragraph",
          text: "A number becomes actionable when the team knows what it means, what level requires attention and who is responsible for responding. Good dashboards therefore include targets, comparison periods, interpretation notes, alert thresholds and named owners.",
        },
        {
          type: "callout",
          title: "Decision rule",
          text: "A metric without an owner or decision rule is usually reporting, not management.",
        },
      ]),
      createSection("combine-signals", "Combine quantitative and qualitative signals", [
        {
          type: "paragraph",
          text: "Platform reach, completion rates, response times and conversions matter. So do field reports, recurring questions, stakeholder concerns, media framing and volunteer observations. Combining these signals helps leaders understand not only what changed, but why it may have changed.",
        },
      ]),
    ],
  },
  {
    slug: "prepare-for-public-issue",
    title: "How to prepare a communications team before a public issue becomes a crisis",
    summary:
      "Crisis readiness is built before pressure arrives through clear roles, verified information, approval pathways and proportionate response protocols.",
    category: "strategy",
    categoryLabel: "Strategy",
    publishedDate: "2026-07-05",
    dateLabel: "5 July 2026",
    readingTime: "6 min read",
    featured: false,
    coverLabel: "Prepare before pressure",
    coverTone: "gold",
    seoDescription:
      "A practical crisis-readiness framework for campaign and public communication teams.",
    keyTakeaways: [
      "The first crisis asset is a decision system, not a statement template.",
      "Verification and escalation should be defined before urgency increases.",
      "Proportionate response protects credibility better than reflexive overreaction.",
    ],
    sections: [
      createSection("readiness-before-statements", "Readiness comes before statements", [
        {
          type: "paragraph",
          text: "A holding statement can buy time, but it cannot repair unclear authority, missing evidence or conflicting spokespersons. Teams need an operating system that defines how information is verified, who makes decisions and which issues require specialist escalation.",
        },
      ]),
      createSection("minimum-readiness", "Build the minimum readiness system", [
        {
          type: "list",
          items: [
            "A current escalation map with named decision-makers and deputies.",
            "A verified contact list for legal, security, technical and leadership support.",
            "A source-of-truth process for facts, evidence and approved updates.",
            "Pre-agreed severity levels and response expectations.",
            "Secure access, account recovery and incident-preservation procedures.",
            "A correction protocol for inaccurate internal or public information.",
          ],
        },
      ]),
      createSection("respond-proportionately", "Respond proportionately", [
        {
          type: "paragraph",
          text: "Not every negative comment is a crisis. Overreaction can amplify a weak issue, while silence can deepen a serious one. Classification should consider evidence, audience exposure, public safety, legal risk, operational impact and the speed at which the issue is changing.",
        },
      ]),
      createSection("review-afterwards", "Review the system afterwards", [
        {
          type: "paragraph",
          text: "After an issue stabilises, document what happened, which decisions worked, where information failed and what must change. Crisis learning should strengthen future governance, not disappear when public attention moves on.",
        },
      ]),
    ],
  },
  {
    slug: "campaign-website-as-infrastructure",
    title: "When a campaign website becomes public infrastructure",
    summary:
      "A credible campaign website should do more than display information. It should organise truth, participation, service pathways and accountable data handling.",
    category: "technology",
    categoryLabel: "Campaign technology",
    publishedDate: "2026-07-02",
    dateLabel: "2 July 2026",
    readingTime: "7 min read",
    featured: false,
    coverLabel: "Technology with purpose",
    coverTone: "navy",
    seoDescription:
      "Learn how to design a campaign website as reliable public communication and participation infrastructure.",
    keyTakeaways: [
      "The website should serve verified information and real public tasks.",
      "Ownership, security and accessibility are strategic requirements.",
      "Forms and data flows need clear purpose, consent and retention rules.",
    ],
    sections: [
      createSection("beyond-digital-brochure", "Move beyond the digital brochure", [
        {
          type: "paragraph",
          text: "A brochure site tells people who the campaign is. Public infrastructure helps them understand an issue, verify claims, ask questions, participate lawfully and find the right next step. The difference is not visual complexity; it is service design.",
        },
      ]),
      createSection("public-tasks", "Design around public tasks", [
        {
          type: "list",
          items: [
            "Understand the mandate, position and approved evidence.",
            "Find current statements, policies, events and contact pathways.",
            "Register interest, volunteer or submit feedback with informed consent.",
            "Confirm whether a message, account or document is authentic.",
            "Access information across devices, bandwidth conditions and assistive technologies.",
          ],
        },
      ]),
      createSection("ownership-and-resilience", "Treat ownership and resilience as strategy", [
        {
          type: "paragraph",
          text: "Domains, hosting, source code, analytics, forms and administrative access should remain under clear client ownership and documented control. Recovery procedures, role-based permissions, backups and update responsibilities should be established before launch.",
        },
        {
          type: "callout",
          title: "Technology standard",
          text: "A campaign cannot claim operational control over a platform it cannot securely access, recover or transfer.",
        },
      ]),
      createSection("responsible-data-flows", "Build responsible data flows", [
        {
          type: "paragraph",
          text: "Every form should collect only what the stated purpose requires. People should know why information is requested, how it will be used, who can access it and how they can withdraw or update their details. Technology should strengthen trust, not quietly expand surveillance.",
        },
      ]),
    ],
  },
  {
    slug: "people-before-platforms",
    title: "People before platforms: designing digital engagement around real communities",
    summary:
      "Digital channels should serve relationships, participation and public value—not force communities to fit the habits of a platform.",
    category: "digital",
    categoryLabel: "Digital communications",
    publishedDate: "2026-06-28",
    dateLabel: "28 June 2026",
    readingTime: "7 min read",
    featured: false,
    coverLabel: "People before platforms",
    coverTone: "green",
    seoDescription:
      "Learn how to design digital campaign engagement around community needs, participation and trust.",
    keyTakeaways: [
      "Channel choice should follow audience reality and campaign purpose.",
      "Listening and response systems are as important as publishing.",
      "Digital engagement should connect to meaningful lawful participation.",
    ],
    sections: [
      createSection("platforms-are-infrastructure", "Platforms are infrastructure, not the strategy", [
        {
          type: "paragraph",
          text: "A platform can distribute information, host conversation or support mobilisation. It cannot define the campaign's relationship with a community. Strategy begins with people: what they need to understand, which barriers affect participation and which channels they already trust and use.",
        },
      ]),
      createSection("channel-roles", "Give every channel a clear role", [
        {
          type: "list",
          items: [
            "Discovery: helping new audiences encounter the campaign or issue.",
            "Explanation: providing enough context for informed understanding.",
            "Dialogue: receiving questions, concerns and community intelligence.",
            "Participation: enabling lawful action, volunteering, attendance or feedback.",
            "Service: resolving practical questions and directing people to help.",
          ],
        },
      ]),
      createSection("design-for-response", "Design for response, not only publishing", [
        {
          type: "paragraph",
          text: "A content calendar without a response workflow can create frustration. Teams need service standards, escalation rules, approved answers, referral routes and a way to capture recurring questions for future communication.",
        },
        {
          type: "callout",
          title: "Community standard",
          text: "Engagement is not complete when the campaign speaks. It becomes meaningful when people can understand, respond and participate with dignity.",
        },
      ]),
      createSection("measure-public-value", "Measure public value", [
        {
          type: "paragraph",
          text: "Useful measures may include response quality, resolved enquiries, volunteer readiness, event participation, message comprehension and the conversion of recurring questions into clearer public information. These signals are often more meaningful than reaction totals alone.",
        },
      ]),
    ],
  },
]);

export const FEATURED_INSIGHT =
  INSIGHT_ARTICLES.find((article) => article.featured) ?? INSIGHT_ARTICLES[0];

export function getInsightBySlug(slug) {
  return INSIGHT_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedInsights(article, limit = 3) {
  if (!article) return [];

  const sameCategory = INSIGHT_ARTICLES.filter(
    (candidate) =>
      candidate.slug !== article.slug && candidate.category === article.category,
  );
  const otherArticles = INSIGHT_ARTICLES.filter(
    (candidate) =>
      candidate.slug !== article.slug && candidate.category !== article.category,
  );

  return [...sameCategory, ...otherArticles].slice(0, limit);
}
