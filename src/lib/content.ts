export const email = "info@kitemaseraphia.com";
export const gmail = "kitemaseraphia@gmail.com";
export const phone = "+254 754 703 698";
export const phoneHref = "tel:+254754703698";
export const linkedIn = "https://www.linkedin.com/in/seraphia-kitema-63152641";
export const referralForm = "https://kitemaseraphia.com/referrals/";

export const services = [
  {
    id: "financial-systems",
    title: "Financial Systems",
    text: "Policy, planning, analysis, monitoring, reporting, and an audit trail that holds when programmes have to move quickly.",
    focus: ["Policy", "Planning", "Analysis", "Monitoring", "Reporting", "Audit trail"],
  },
  {
    id: "partnership-governance",
    title: "Partnership Governance",
    text: "Coordination and governance for multi-partner work, so accountability stays clear as delivery scales.",
    focus: ["Coordination", "Multi-partner work", "Accountability", "Scale"],
  },
  {
    id: "risk-management",
    title: "Risk Management",
    text: "Assessment and mitigation that help leaders make sound decisions under pressure, before the risk arrives.",
    focus: ["Assessment", "Mitigation", "Decisions under pressure"],
  },
  {
    id: "policy-governance",
    title: "Policy & Governance",
    text: "Structures that turn intent into consistent practice, and keep an organisation future-ready.",
    focus: ["Structures", "Consistent practice", "Future-ready"],
  },
  {
    id: "compliance-systems",
    title: "Compliance Systems",
    text: "Operational compliance and internal controls that protect assets, reputation, and the people a mission serves.",
    focus: ["Operational compliance", "Internal controls", "Assets", "Reputation"],
  },
  {
    id: "donor-management",
    title: "Donor Management",
    text: "Stewardship of funding so organisations can meet donor requirements and sustain the work those funds make possible.",
    focus: ["Stewardship", "Donor requirements", "Sustained delivery"],
  },
] as const;

export const competencies = [
  {
    title: "Risk Assessment & Mitigation",
    text: "Reading what can interrupt delivery, and putting structure in place before an organisation is forced to decide in real time.",
  },
  {
    title: "Operational Compliance",
    text: "Keeping programmes aligned with the requirements that protect the organisation and the communities it serves.",
  },
  {
    title: "Internal Controls",
    text: "Checks that make financial and operational decisions traceable, consistent, and defensible.",
  },
  {
    title: "Audit Management",
    text: "Extensive management of annual country audits over the last decade, and coordination of consortium partners’ project audits between 2019–2022 and 2024.",
  },
  {
    title: "Policy Development",
    text: "Writing the rules of the house so teams can act with clarity when the pace increases.",
  },
  {
    title: "Contract Management",
    text: "Agreements that hold partnerships, suppliers, and delivery to a standard everyone can follow.",
  },
  {
    title: "Partnership Coordination & Governance",
    text: "How multi-party work stays clear, fair, and governed from the first conversation through to reporting.",
  },
  {
    title: "Financial Management",
    text: "Policy, planning, analysis, monitoring, reporting, and a reliable audit trail.",
  },
  {
    title: "Procurement",
    text: "Policy review, supplier vetting and prequalification, bid analysis, asset management, and high-value procurement bidding.",
  },
] as const;

export type Story = {
  label: string;
  challenge: string;
  approach: string;
  impact: string;
};

export type Project = {
  id: "kenya" | "uganda" | "somalia";
  country: string;
  place: string;
  title: string;
  industry: string;
  stories: Story[];
};

export const projects: Project[] = [
  {
    id: "kenya",
    country: "Kenya",
    place: "Kakuma Refugee Camp",
    title: "South Sudanese Refugee Emergency Response",
    industry: "Humanitarian and non-governmental organisations",
    stories: [
      {
        label: "Emergency start-up",
        challenge:
          "A Level Three emergency triggered a rapid influx of South Sudanese refugees into Kenya’s Kakuma Refugee Camp, requiring a fully functional operational base within three months to support emergency fundraising and programme delivery.",
        approach:
          "As part of the emergency start-up team deployed onsite, I led local financial standard operating procedures aligned with organisational policy, established banking and cash management systems, set up secure filing and reporting, and supported supplier identification through field market assessments with procurement. The work was done with limited infrastructure, funding, and secure office space.",
        impact:
          "The operational setup enabled the organisation to meet donor requirements and unlock emergency funding. That made the transition to a fully established field office possible, including staff recruitment, onboarding, and capacity building, and laid the foundation for long-term programming in Kakuma.",
      },
    ],
  },
  {
    id: "uganda",
    country: "Uganda",
    place: "Northern Uganda",
    title: "South Sudanese Refugee Emergency Response",
    industry: "Humanitarian and non-governmental organisations",
    stories: [
      {
        label: "Close-out and re-entry",
        challenge:
          "The organisation temporarily exited Uganda while preparing to re-establish operations under a new regional structure, shifting oversight from headquarters to the East & Southern Africa Regional Office.",
        approach:
          "As the finance representative, I oversaw a compliant and timely close-out of the exiting programme, including banking, supplier and service-provider accounts, and final financial records, while supporting the rapid onboarding of the new programme structure. An unanticipated taxation liability then surfaced after the exit.",
        impact:
          "Through negotiation with local advisors and government authorities, the tax liability was reduced in good faith, and the organisation was given room to mobilise cash flow for its statutory obligations. The experience later informed a structured proposed debt write-off system, strengthening risk management and financial governance across country offices.",
      },
    ],
  },
  {
    id: "somalia",
    country: "Somalia",
    place: "Fragile operating context",
    title: "Building Resilient Communities in Somalia",
    industry: "Humanitarian and non-governmental organisations",
    stories: [
      {
        label: "Consortium governance",
        challenge:
          "The programme required strong financial governance and consortium coordination to deliver multi-year, multi-donor interventions in a complex and high-risk environment.",
        approach:
          "I supported the financial systems that made consortium operations possible: oversight, compliance, accountability across partners, risk management, budget planning, and alignment with donor and organisational requirements.",
        impact:
          "Stronger financial and governance structures sustained programme delivery, improved donor confidence, and reinforced the organisation’s ability to operate in a fragile context while delivering community-focused resilience outcomes.",
      },
      {
        label: "COVID-19 reallocation",
        challenge:
          "The BRCiS programme needed resources for critical COVID-19 supplies, including personal protective equipment, without pausing essential work.",
        approach:
          "With the chief of party and technical working group, unspent budget lines and deprioritised activities were analysed so funding could be reallocated to the supplies required.",
        impact:
          "Staff could continue field visits and basic operations more safely, and beneficiaries could be supported to reduce infection risk, so critical activities could continue.",
      },
    ],
  },
];

export const partners = [
  "Brand Founders Foundry",
  "Business Clinic",
  "Friends of Projects Kenya",
  "Ng'endo Kariuki Consultants",
];

export const marquee = [
  "Financial stewardship",
  "Governance",
  "Risk",
  "Compliance",
  "Partnerships",
  "Audit",
  "Procurement",
  "Internal controls",
];
