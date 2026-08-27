import { ROUTES } from "./siteNavigation.js";

export const LEGAL_LAST_UPDATED = "29 July 2026";
export const LEGAL_EFFECTIVE_DATE = "29 July 2026";

export const LEGAL_OPERATOR = Object.freeze({
  name: "CampaignCraft Africa",
  jurisdiction: "Nigeria",
  contactPath: `${ROUTES.contact}?enquiry=general#contact-form`,
  privacyAuthority: "Nigeria Data Protection Commission",
  privacyAuthorityUrl: "https://ndpc.gov.ng/",
});

const sharedContactBlock = Object.freeze({
  type: "contact",
  title: "Contact CampaignCraft Africa",
  text:
    "For a privacy request, legal notice or question about these terms, use the Contact Page and clearly label the subject of your enquiry. Do not send passwords, banking credentials, identity documents, unlawfully obtained data or unnecessary sensitive information through a public form.",
  linkLabel: "Open the Contact Page",
  to: LEGAL_OPERATOR.contactPath,
});

export const PRIVACY_POLICY = Object.freeze({
  key: "privacy",
  eyebrow: "Privacy and responsible data use",
  title: "Privacy Policy",
  lead:
    "This policy explains how CampaignCraft Africa collects, uses, protects and shares personal data when people visit this website, submit an enquiry or request a Campaign Clarity Audit.",
  canonicalPath: ROUTES.privacy,
  metaTitle: "Privacy Policy | CampaignCraft Africa",
  metaDescription:
    "Read how CampaignCraft Africa handles website, enquiry and Campaign Clarity Audit data, including lawful purposes, retention, security and data subject rights.",
  icon: "shield",
  facts: Object.freeze([
    {
      label: "Data principle",
      value: "Purpose-limited collection",
    },
    {
      label: "Commercial practice",
      value: "Personal data is not sold",
    },
    {
      label: "Enquiry decisions",
      value: "Human-reviewed",
    },
  ]),
  notice: Object.freeze({
    title: "This policy covers the public website",
    text:
      "It applies to website visits, Contact Page enquiries and Campaign Clarity Audit requests. If CampaignCraft Africa accepts a client engagement, additional contractual, confidentiality, security and data-processing terms may apply to that work.",
  }),
  sections: Object.freeze([
    {
      id: "scope-and-operator",
      title: "1. Scope and website operator",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "This Privacy Policy applies to personal data processed through the CampaignCraft Africa public website, including the Contact Page, Campaign Clarity Audit request form, Insights pages and related website interactions.",
        },
        {
          type: "paragraph",
          text:
            "For the processing described in this policy, CampaignCraft Africa acts as the website operator and data controller unless a separate written client agreement states otherwise. Client-project data handled after an engagement is accepted may be governed by additional notices, instructions, contracts or data-processing terms.",
        },
        {
          type: "callout",
          title: "Important distinction",
          text:
            "Submitting a public website form does not create a client relationship, confidentiality obligation or accepted engagement. Initial submissions are used to route, qualify, screen and respond to the enquiry.",
        },
      ]),
    },
    {
      id: "data-we-collect",
      title: "2. Personal data we may collect",
      blocks: Object.freeze([
        {
          type: "intro",
          text:
            "The data collected depends on how a person uses the website. We seek to collect only what is reasonably necessary for the stated purpose.",
        },
        {
          type: "definitionList",
          items: Object.freeze([
            {
              term: "Identity and contact details",
              description:
                "Name, work email, telephone or WhatsApp number, country or operating location and preferred response channel.",
            },
            {
              term: "Professional and organisational details",
              description:
                "Organisation, role or title, website, authority to make the enquiry and information about the office, cause, programme, institution or mandate involved.",
            },
            {
              term: "Enquiry and audit information",
              description:
                "The subject of the enquiry, communication challenge, timeline, desired outcome, current platforms, areas selected for assessment and supporting context voluntarily provided.",
            },
            {
              term: "Consent and screening records",
              description:
                "Privacy consent, ethical confirmations, authority confirmations and records needed for conflict, suitability, risk or legal review.",
            },
            {
              term: "Technical and security data",
              description:
                "Internet Protocol address, browser or device information, referral source, access time, page requests, error logs and security events that may be recorded by hosting, network or security providers.",
            },
            {
              term: "Communication records",
              description:
                "Messages, meeting notes and follow-up correspondence connected to an enquiry, request or accepted engagement.",
            },
          ]),
        },
        {
          type: "callout",
          tone: "warning",
          title: "Do not submit sensitive materials through public forms",
          text:
            "Do not upload or paste voter databases, political-opinion datasets, government identifiers, banking details, passwords, recovery codes, legal-privilege material, hacked records, health information or other unnecessary sensitive data. Where a legitimate engagement requires higher-risk data, CampaignCraft Africa will establish an approved secure channel and additional controls first.",
        },
      ]),
    },
    {
      id: "how-data-is-collected",
      title: "3. How we obtain personal data",
      blocks: Object.freeze([
        {
          type: "list",
          items: Object.freeze([
            "Directly from a person who completes a form, sends a message, requests an audit or communicates with the team.",
            "From an authorised representative who provides business contact details or information connected to a lawful mandate.",
            "Automatically through essential hosting, network, performance and security logs when the website is accessed.",
            "From public, professional or institutional sources where there is a legitimate and lawful reason to verify authority, conflicts, identity, risk or context.",
            "From approved service providers used to host, secure, route or manage website enquiries.",
          ]),
        },
      ]),
    },
    {
      id: "purposes-and-lawful-bases",
      title: "4. Why we process data and the lawful bases relied on",
      blocks: Object.freeze([
        {
          type: "intro",
          text:
            "CampaignCraft Africa processes personal data only for identified purposes and under a recognised lawful basis. The appropriate basis depends on the context.",
        },
        {
          type: "definitionList",
          items: Object.freeze([
            {
              term: "Responding to enquiries and taking requested pre-contract steps",
              description:
                "To understand a request, route it correctly, arrange a discussion, prepare an audit or service response and take steps requested before a possible agreement.",
            },
            {
              term: "Legitimate business and public-trust interests",
              description:
                "To screen authority, suitability, conflicts and ethical risks; improve service quality; maintain professional records; secure the website; prevent misuse; and manage responsible business development where those interests do not override individual rights.",
            },
            {
              term: "Consent",
              description:
                "Where a person makes an optional choice that requires consent, such as certain direct-marketing communications or non-essential tracking, consent may be withdrawn at any time without affecting earlier lawful processing.",
            },
            {
              term: "Legal obligation and legal claims",
              description:
                "To comply with applicable laws, regulatory requests, tax or recordkeeping duties, court orders, investigations and the establishment, exercise or defence of legal claims.",
            },
            {
              term: "Protection of people and systems",
              description:
                "Where permitted by law, to respond to credible security threats, fraud, abuse, threats to life or safety and other serious incidents.",
            },
          ]),
        },
        {
          type: "callout",
          title: "No outcome is based only on an automated score",
          text:
            "Website enquiries, ethical screening and Campaign Clarity Audit requests are subject to human review. Technology may support routing or risk detection, but CampaignCraft Africa does not use this website to make a solely automated decision that produces legal or similarly significant effects on a person.",
        },
      ]),
    },
    {
      id: "cookies-and-analytics",
      title: "5. Cookies, logs and analytics",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "The website may use technologies that are strictly necessary for delivery, security, accessibility, load balancing, form protection and user preferences. Hosting and security providers may also generate ordinary server logs.",
        },
        {
          type: "paragraph",
          text:
            "CampaignCraft Africa does not sell personal data or use the website to operate advertising-tracker profiles. Non-essential analytics, personalisation or marketing cookies should not be enabled without an appropriate notice, lawful basis and consent control where required. If the live technology changes, this policy and any cookie interface must be updated before or when the change takes effect.",
        },
      ]),
    },
    {
      id: "sharing-and-processors",
      title: "6. When data may be shared",
      blocks: Object.freeze([
        {
          type: "intro",
          text:
            "Personal data is not sold. It may be disclosed only where reasonably necessary and subject to appropriate safeguards.",
        },
        {
          type: "list",
          items: Object.freeze([
            "Approved hosting, cloud, form-processing, email, communications, security, analytics or customer-relationship service providers acting under instructions.",
            "Professional advisers, insurers, auditors or specialist reviewers who owe appropriate confidentiality duties.",
            "A lawful client representative where the individual submitted information on behalf of that organisation or engagement.",
            "Regulators, courts, law-enforcement bodies or other authorities where disclosure is required or permitted by applicable law.",
            "A successor or transaction party during a legitimate restructuring, merger, acquisition or transfer, subject to confidentiality and data-protection safeguards.",
            "Other recipients authorised by the individual or clearly described at the point of collection.",
          ]),
        },
      ]),
    },
    {
      id: "international-transfers",
      title: "7. International data transfers",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "Some approved technology providers may store or access data outside Nigeria. Before relying on such services, CampaignCraft Africa should assess the destination, provider, transfer mechanism and security controls and use a lawful transfer basis, contractual safeguards or other measures required by applicable data-protection law.",
        },
        {
          type: "paragraph",
          text:
            "Where material, additional information about an international transfer will be provided at the point of collection or on request, subject to lawful confidentiality and security limits.",
        },
      ]),
    },
    {
      id: "retention",
      title: "8. How long data is retained",
      blocks: Object.freeze([
        {
          type: "intro",
          text:
            "Data is retained only for as long as reasonably necessary for the purpose collected, applicable legal duties, security, conflict records and the establishment or defence of claims. The following operational periods are the intended default and must be confirmed against the live records schedule before launch.",
        },
        {
          type: "definitionList",
          items: Object.freeze([
            {
              term: "General enquiries not progressed",
              description:
                "Normally up to 18 months after the last meaningful interaction, unless a shorter or longer period is justified.",
            },
            {
              term: "Audit, proposal and qualification records",
              description:
                "Normally up to 24 months after the process closes where no engagement begins, including limited conflict and refusal records where necessary.",
            },
            {
              term: "Accepted client and contractual records",
              description:
                "For the engagement period and then for the period required by contract, applicable law, professional accountability and legitimate claims management.",
            },
            {
              term: "Consent-based communications",
              description:
                "Until consent is withdrawn, the purpose ends or the contact becomes inactive under the approved communications-retention rule.",
            },
            {
              term: "Security and technical logs",
              description:
                "For a limited operational period appropriate to security, troubleshooting and incident investigation, unless a specific incident requires preservation.",
            },
          ]),
        },
        {
          type: "paragraph",
          text:
            "When retention is no longer justified, data should be securely deleted, anonymised or placed beyond routine use, subject to lawful backups and preservation duties.",
        },
      ]),
    },
    {
      id: "security",
      title: "9. Security and privacy by design",
      blocks: Object.freeze([
        {
          type: "list",
          items: Object.freeze([
            "Access controls based on role and legitimate need.",
            "Secure transmission and appropriate storage safeguards.",
            "Data minimisation in public forms and internal workflows.",
            "Supplier review and contractual confidentiality where appropriate.",
            "Logging, backup, vulnerability and incident-response practices proportionate to risk.",
            "Separation of public-enquiry channels from higher-risk client data environments.",
            "Training, approval and human accountability for staff and authorised collaborators.",
          ]),
        },
        {
          type: "paragraph",
          text:
            "No system can be guaranteed completely secure. People should avoid sending sensitive or confidential material until CampaignCraft Africa confirms an appropriate protected channel.",
        },
      ]),
    },
    {
      id: "rights",
      title: "10. Data protection rights",
      blocks: Object.freeze([
        {
          type: "intro",
          text:
            "Subject to applicable law and lawful exemptions, an individual may have rights concerning personal data CampaignCraft Africa holds about them.",
        },
        {
          type: "list",
          items: Object.freeze([
            "Ask whether personal data is being processed and request access to it.",
            "Request correction of inaccurate or incomplete data.",
            "Request deletion where continued processing is no longer justified.",
            "Request restriction of processing in qualifying circumstances.",
            "Object to processing based on legitimate interests or to direct marketing.",
            "Request data portability where the legal conditions apply.",
            "Withdraw consent at any time where consent is the lawful basis.",
            "Ask for information about safeguards used for relevant international transfers.",
            "Raise concerns about solely automated significant decisions where applicable.",
            "Complain to the Nigeria Data Protection Commission or seek another available legal remedy.",
          ]),
        },
        {
          type: "paragraph",
          text:
            "CampaignCraft Africa may need to verify identity and authority before acting on a request. A request may be limited or refused where the law permits, including where it would adversely affect another person’s rights, legal privilege, security, confidential business information or a lawful preservation duty. Reasons will be provided where required.",
        },
      ]),
    },
    {
      id: "children",
      title: "11. Children and young people",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "This website is designed for adult professionals, organisations, public institutions and authorised representatives. CampaignCraft Africa does not knowingly use the public website to solicit personal data from children.",
        },
        {
          type: "paragraph",
          text:
            "Where a legitimate public-interest or campaign engagement affects children or young people, any data processing must be separately assessed with heightened safeguards, age-appropriate transparency, lawful authority and the best interests of the child as a central consideration.",
        },
      ]),
    },
    {
      id: "political-and-sensitive-data",
      title: "12. Political, civic and other sensitive data",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "CampaignCraft Africa works in political, advocacy, public-affairs and institutional contexts where information may reveal political opinions, beliefs, affiliations or other sensitive characteristics. The public website is not an approved channel for transferring voter files, profiling datasets or large sensitive databases.",
        },
        {
          type: "paragraph",
          text:
            "Before higher-risk data is accepted for a client engagement, CampaignCraft Africa should confirm the lawful basis and authority, document necessity and proportionality, conduct an appropriate risk or data-protection impact assessment, establish access and retention controls and prohibit deceptive, discriminatory or manipulative targeting.",
        },
      ]),
    },
    {
      id: "ai-and-automated-tools",
      title: "13. Artificial intelligence and automated tools",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "Approved tools may assist with tasks such as spam detection, transcription, summarisation, accessibility, research organisation or drafting. Confidential or sensitive data must not be entered into an unapproved artificial-intelligence service.",
        },
        {
          type: "paragraph",
          text:
            "Human reviewers remain accountable for enquiry screening, ethical decisions, advice and public outputs. CampaignCraft Africa does not permit deceptive impersonation, synthetic endorsements, fabricated evidence, deepfakes or undisclosed political bot activity.",
        },
      ]),
    },
    {
      id: "third-party-services",
      title: "14. Third-party websites and services",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "The website may link to external websites or services that CampaignCraft Africa does not control. Their privacy practices and content are governed by their own notices. Visitors should review those notices before providing personal data.",
        },
      ]),
    },
    {
      id: "incidents",
      title: "15. Data incidents and notifications",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "Suspected loss, misuse, unauthorised disclosure or compromise of personal data will be assessed, contained, documented and escalated under the incident-response process. CampaignCraft Africa will notify affected people, clients, regulators or other authorities where applicable law or the assessed risk requires it.",
        },
      ]),
    },
    {
      id: "policy-changes",
      title: "16. Changes to this policy",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "This policy may be updated when the website, services, technology, law or operating practices change. The updated version will display a revised date. Where a change materially affects an existing processing activity, additional notice or consent will be provided where required.",
        },
      ]),
    },
    {
      id: "contact-and-complaints",
      title: "17. Contact, requests and complaints",
      blocks: Object.freeze([
        sharedContactBlock,
        {
          type: "external",
          title: "Regulatory complaint",
          text:
            "A person may also contact the Nigeria Data Protection Commission about a data-protection concern. CampaignCraft Africa encourages people to raise the issue directly first so it can be investigated and addressed promptly, but this does not remove any right to approach the Commission.",
          linkLabel: "Visit the Nigeria Data Protection Commission",
          href: LEGAL_OPERATOR.privacyAuthorityUrl,
        },
      ]),
    },
  ]),
});

export const TERMS_OF_USE = Object.freeze({
  key: "terms",
  eyebrow: "Website access and acceptable use",
  title: "Terms of Use",
  lead:
    "These terms govern access to and use of the CampaignCraft Africa public website, its Insights content, enquiry pathways and Campaign Clarity Audit request experience.",
  canonicalPath: ROUTES.terms,
  metaTitle: "Terms of Use | CampaignCraft Africa",
  metaDescription:
    "Read the terms governing use of the CampaignCraft Africa website, including acceptable use, intellectual property, enquiries, disclaimers and Nigerian law.",
  icon: "scale",
  facts: Object.freeze([
    {
      label: "Website purpose",
      value: "Information and enquiries",
    },
    {
      label: "Client status",
      value: "Separate agreement required",
    },
    {
      label: "Governing framework",
      value: "Applicable Nigerian law",
    },
  ]),
  notice: Object.freeze({
    title: "Please read before using the website",
    text:
      "By accessing or using this website, a visitor agrees to these Terms of Use. A person who does not agree should stop using the website. Separate written terms will apply to any accepted audit, project, retainer, training or advisory engagement.",
  }),
  sections: Object.freeze([
    {
      id: "acceptance",
      title: "1. Acceptance of these terms",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "These Terms of Use form an agreement between the website user and CampaignCraft Africa concerning access to the public website. They apply together with the Privacy Policy, Ethics and Standards Page and any specific notice displayed on a form or feature.",
        },
        {
          type: "paragraph",
          text:
            "A visitor using the website on behalf of an organisation represents that they have authority to do so. If a person is not legally able to agree to these terms, they must not use the website without appropriate authority or supervision.",
        },
      ]),
    },
    {
      id: "website-purpose",
      title: "2. Website purpose and operator",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "CampaignCraft Africa operates this website to explain its strategic digital campaign and public communications services, publish responsible professional insights, describe the CRAFT Method™, receive enquiries and accept requests for a Campaign Clarity Audit.",
        },
        {
          type: "paragraph",
          text:
            "The website is not a social network, political advertising platform, voter database, fundraising platform, media outlet, legal service or guarantee of any political, commercial or public result.",
        },
      ]),
    },
    {
      id: "permitted-use",
      title: "3. Permitted use",
      blocks: Object.freeze([
        {
          type: "intro",
          text:
            "A visitor may use the website for lawful, professional and personal-information purposes, including to:",
        },
        {
          type: "list",
          items: Object.freeze([
            "Review CampaignCraft Africa’s services, methodology, standards and public insights.",
            "Share links to publicly available pages without misrepresenting their source or meaning.",
            "Print or save reasonable extracts for internal, non-commercial reference with attribution.",
            "Submit a genuine enquiry or Campaign Clarity Audit request with accurate information and proper authority.",
            "Use accessibility, browser and assistive-technology features in an ordinary manner.",
          ]),
        },
      ]),
    },
    {
      id: "prohibited-use",
      title: "4. Prohibited use",
      blocks: Object.freeze([
        {
          type: "intro",
          text:
            "A user must not use the website, its forms, content or technical systems to:",
        },
        {
          type: "list",
          items: Object.freeze([
            "Break any applicable law, regulation, court order or third-party right.",
            "Submit false identities, fake authority, fabricated evidence, deceptive endorsements or misleading campaign information.",
            "Request deepfakes, impersonation, voter intimidation, tribal or religious attacks, coordinated harassment, bot networks or other prohibited conduct described in the Ethics and Standards Page.",
            "Upload or transmit malware, malicious code, harmful instructions, credential-harvesting material or security exploits.",
            "Probe, scan, bypass, overload, disrupt or obtain unauthorised access to the website, server, forms, accounts, data or connected systems.",
            "Use scraping, automated extraction or high-volume requests in a way that burdens the service, circumvents controls or builds an unauthorised dataset.",
            "Submit stolen, hacked, unlawfully obtained, confidential or unnecessary sensitive information.",
            "Copy, modify, sell, license, frame, mirror or commercially exploit website content except as expressly authorised.",
            "Misrepresent an affiliation, endorsement, partnership, client relationship or political position involving CampaignCraft Africa.",
            "Interfere with another person’s rights, privacy, safety or ability to use the website.",
          ]),
        },
      ]),
    },
    {
      id: "information-not-advice",
      title: "5. Information is not professional or outcome advice",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "Website and Insights content is general information. It is not legal, regulatory, electoral, financial, security, medical or other specialist advice and should not be treated as a substitute for advice based on the facts of a particular matter.",
        },
        {
          type: "paragraph",
          text:
            "Campaign strategy and public communication depend on changing laws, institutions, platforms, audiences, risks and evidence. Users remain responsible for independent judgment, legal compliance and decisions made from general website content.",
        },
      ]),
    },
    {
      id: "no-client-relationship",
      title: "6. No client relationship or automatic confidentiality",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "Viewing the website, downloading public material, submitting a form or participating in an initial conversation does not create a client, adviser, fiduciary, agency or partnership relationship.",
        },
        {
          type: "paragraph",
          text:
            "Do not send confidential, privileged or sensitive material through a public form. A duty of client confidentiality begins only when CampaignCraft Africa expressly accepts it under a written agreement or another approved written arrangement.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guaranteed outcomes",
          text:
            "CampaignCraft Africa does not guarantee election victory, nomination, virality, media coverage, public acceptance, fundraising, follower growth or any other political or communications outcome.",
        },
      ]),
    },
    {
      id: "enquiries-and-engagements",
      title: "7. Enquiries, audit requests and separate agreements",
      blocks: Object.freeze([
        {
          type: "list",
          items: Object.freeze([
            "Information submitted must be accurate to the best of the sender’s knowledge and provided with lawful authority.",
            "CampaignCraft Africa may request verification, additional context, conflict information or ethical assurances before responding or proceeding.",
            "An enquiry may be accepted, accepted with conditions, referred for specialist review or declined without creating an obligation to provide services.",
            "Availability, scope, fees, timing, deliverables, approvals, intellectual property, data handling, payment and liability for an engagement will be governed by a separate written proposal, statement of work or contract.",
            "Where a separate agreement conflicts with these website terms for the accepted service, the separate agreement controls to the extent of that conflict.",
          ]),
        },
      ]),
    },
    {
      id: "user-submissions",
      title: "8. User submissions and communication rights",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "The person submitting information keeps ownership of their original material. They grant CampaignCraft Africa a limited, non-exclusive right to receive, store, reproduce, review, route and use the submission only as reasonably necessary to operate the website, assess the enquiry, protect legitimate interests and respond to the request.",
        },
        {
          type: "paragraph",
          text:
            "The sender represents that they have the rights and authority needed to provide the information and that doing so does not breach confidentiality, privacy, intellectual-property, data-protection, employment, campaign, electoral or other legal duties.",
        },
        {
          type: "paragraph",
          text:
            "CampaignCraft Africa may remove, isolate, preserve, refuse or report a submission where reasonably necessary for security, legal compliance, rights protection or ethical enforcement.",
        },
      ]),
    },
    {
      id: "intellectual-property",
      title: "9. Intellectual property and brand use",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "The website, CampaignCraft Africa name and logo, Strategy. Stories. Trust. tagline, CRAFT Method™, page design, written content, graphics, templates, taxonomies, software and other original material are owned by or licensed to CampaignCraft Africa and are protected by applicable intellectual-property laws.",
        },
        {
          type: "list",
          items: Object.freeze([
            "No licence is granted except the limited right to access and use the public website under these terms.",
            "CampaignCraft Africa’s name, logo, icon, tagline and visual identity may not be used to suggest endorsement, affiliation or political alignment without prior written permission.",
            "Reasonable quotations from Insights content may be used with accurate attribution and a link to the original page, subject to applicable law.",
            "Substantial reproduction, adaptation, training-dataset extraction, resale, template copying or commercial republication requires written permission.",
          ]),
        },
      ]),
    },
    {
      id: "concept-work",
      title: "10. Concept work, examples and case studies",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "Any portfolio item labelled “Concept project — not a real political campaign” is an illustrative demonstration and must not be interpreted as evidence of a client relationship, endorsement, election result, campaign performance or previous political affiliation.",
        },
        {
          type: "paragraph",
          text:
            "Future case studies will be published only where CampaignCraft Africa has appropriate permission and a responsible basis for the claims presented.",
        },
      ]),
    },
    {
      id: "third-party-links",
      title: "11. Third-party links and services",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "Links to external websites, platforms, publications or tools are provided for convenience or reference. CampaignCraft Africa does not control and does not automatically endorse their content, security, availability, privacy practices or terms.",
        },
        {
          type: "paragraph",
          text:
            "A user accesses third-party services at their own discretion and should review the applicable policies before providing data or relying on information.",
        },
      ]),
    },
    {
      id: "availability-and-security",
      title: "12. Website availability, changes and security",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "CampaignCraft Africa may change, correct, suspend, withdraw or restrict any part of the website for maintenance, security, legal, operational or editorial reasons. Continuous, error-free or uninterrupted access is not promised.",
        },
        {
          type: "paragraph",
          text:
            "Users are responsible for securing their own device, browser and network. They must promptly stop using the website and report a suspected vulnerability through the Contact Page rather than exploiting, publishing or expanding the issue.",
        },
      ]),
    },
    {
      id: "disclaimers",
      title: "13. Disclaimers",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "To the fullest extent permitted by applicable law, the website and public content are provided on an “as available” and general-information basis. CampaignCraft Africa does not make an absolute warranty that every page will always be complete, current, suitable for a particular purpose, free from error or compatible with every device or system.",
        },
        {
          type: "paragraph",
          text:
            "Nothing in these terms excludes a representation or duty that cannot lawfully be excluded, including applicable consumer rights, responsibility for fraud or any other non-excludable liability.",
        },
      ]),
    },
    {
      id: "limitation-of-liability",
      title: "14. Limitation of liability",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "To the fullest extent permitted by law, CampaignCraft Africa will not be liable for indirect, incidental, special, punitive or consequential loss arising only from use of, inability to use, or reliance on the public website, including loss of opportunity, reputation, anticipated savings, data or profit.",
        },
        {
          type: "paragraph",
          text:
            "Where liability for the free public website cannot be excluded, it will be limited to the extent reasonably permitted by applicable law. Liability connected to an accepted paid engagement will instead be governed by the relevant written agreement.",
        },
      ]),
    },
    {
      id: "user-responsibility",
      title: "15. Responsibility for misuse and third-party claims",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "A user is responsible for loss, claims or regulatory consequences caused by their unlawful use of the website, material they had no authority to submit, infringement of another person’s rights or deliberate interference with the website. Any obligation to reimburse CampaignCraft Africa will apply only to the extent permitted by law and proportionate to the user’s responsibility for the claim.",
        },
      ]),
    },
    {
      id: "restriction-and-enforcement",
      title: "16. Restriction, preservation and enforcement",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "CampaignCraft Africa may block, restrict, suspend or refuse access or submissions where reasonably necessary to protect the website, people, clients, rights, evidence or lawful operations. Relevant records may be preserved and disclosed to advisers or authorities where legally justified.",
        },
        {
          type: "paragraph",
          text:
            "Failure to enforce a term immediately does not waive the right to enforce it later.",
        },
      ]),
    },
    {
      id: "privacy",
      title: "17. Privacy",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "Personal data submitted through or generated by the website is handled under the Privacy Policy and any additional notice presented at the point of collection.",
        },
        {
          type: "internalLink",
          title: "Read the Privacy Policy",
          text:
            "The Privacy Policy explains collection, lawful purposes, sharing, retention, security and individual rights.",
          linkLabel: "Open Privacy Policy",
          to: ROUTES.privacy,
        },
      ]),
    },
    {
      id: "changes-to-terms",
      title: "18. Changes to these terms",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "CampaignCraft Africa may update these terms to reflect changes in the website, services, law, security or operating practices. The revised date will be displayed. Continued use after the updated terms take effect means the user accepts the revised terms, subject to any rights that cannot lawfully be limited in this way.",
        },
      ]),
    },
    {
      id: "governing-law",
      title: "19. Governing law and disputes",
      blocks: Object.freeze([
        {
          type: "paragraph",
          text:
            "These website terms are governed by the applicable laws of the Federal Republic of Nigeria, without limiting any mandatory rights that apply to a user in another jurisdiction.",
        },
        {
          type: "paragraph",
          text:
            "Before starting formal proceedings, the parties should attempt in good faith to resolve a website dispute through written notice and reasonable discussion. Where it cannot be resolved, the courts of competent jurisdiction in Nigeria may hear the dispute, subject to any mandatory legal rule or separate written agreement.",
        },
      ]),
    },
    {
      id: "general-terms",
      title: "20. General legal terms",
      blocks: Object.freeze([
        {
          type: "list",
          items: Object.freeze([
            "If a provision is held invalid or unenforceable, the remaining provisions continue to apply and the affected provision should be interpreted as closely as lawfully possible to its intended purpose.",
            "These terms do not create a partnership, employment, agency, fiduciary or joint-venture relationship between the user and CampaignCraft Africa.",
            "A user may not assign rights under these terms where that would prejudice CampaignCraft Africa or another person. CampaignCraft Africa may transfer website operations as part of a legitimate restructuring, subject to applicable law.",
            "Headings are provided for navigation and do not limit the meaning of a provision.",
            "The English version governs unless CampaignCraft Africa expressly publishes another version as legally controlling.",
          ]),
        },
      ]),
    },
    {
      id: "contact",
      title: "21. Contact and legal notices",
      blocks: Object.freeze([
        sharedContactBlock,
      ]),
    },
  ]),
});
