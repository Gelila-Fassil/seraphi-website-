export const email = "info@kitemaseraphia.com";
export const gmail = "kitemaseraphia@gmail.com";
export const phone = "+254 754 703 698";
export const phoneHref = "tel:+254754703698";
export const linkedIn = "https://www.linkedin.com/in/seraphia-kitema-63152641";
export const referralForm = "/referrals#referral-form";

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
    place: "KAKUMA REFUGEE CAMP, KENYA",
    title: "South Sudanese Refugee Emergency Response",
    industry: "Humanitarian and Non-Governmental Organizations",
    stories: [
      {
        label: "Emergency start-up",
        challenge:
          "A Level Three emergency triggered a rapid influx of South Sudanese refugees into Kenya’s Kakuma Refugee Camp, requiring the establishment of a fully functional operational base within a three-month timeframe to support emergency fundraising and program delivery.",
        approach:
          "As part of the emergency start-up team deployed onsite, I led the development of local financial standard operating procedures aligned with organizational policy. I established banking and cash management systems, set up secure filing and reporting structures, and supported supplier identification through field-based market assessments conducted in collaboration with procurement. These systems were implemented under highly constrained conditions, including limited infrastructure, funding, and secure office space.",
        impact:
          "Despite the challenging environment, the operational setup enabled the organization to meet donor requirements and successfully unlock emergency funding. This facilitated the transition to a fully established field office, including staff recruitment, onboarding, and capacity building, laying the foundation for long-term programming in Kakuma.",
      },
    ],
  },
  {
    id: "uganda",
    country: "Uganda",
    place: "NORTHERN UGANDA",
    title: "South Sudanese Refugee Emergency Response",
    industry: "Humanitarian and Non-Governmental Organizations",
    stories: [
      {
        label: "Close-out and re-entry",
        challenge:
          "The organization underwent a temporary program exit from Uganda while simultaneously preparing to re-establish operations under a new regional administrative structure, shifting oversight from Headquarters to the East & Southern Africa Regional Office.",
        approach:
          "As the finance representative, I provided oversight to ensure a compliant and timely close-out of the exiting program, including banking, supplier and service provider accounts, and final financial records. In parallel, I supported the rapid onboarding of the new program structure. During this transition, an unanticipated taxation liability surfaced post-exit.",
        impact:
          "Through sustained negotiation and close collaboration with local advisors and government authorities, the tax liability was reduced in good faith, and the organization was granted flexibility to internally mobilize cash flow to meet statutory obligations. This experience later informed the development of a structured “proposed debt write-off” system, strengthening organizational risk management and financial governance across country offices.",
      },
    ],
  },
  {
    id: "somalia",
    country: "Somalia",
    place: "Fragile operating context",
    title: "Building Resilient Communities in Somalia",
    industry: "Humanitarian and Non-Governmental Organizations",
    stories: [
      {
        label: "Consortium governance",
        challenge:
          "The programme required strong financial governance and consortium coordination to deliver multi-year, multi-donor interventions in a complex and high-risk environment.",
        approach:
          "I supported the establishment and management of financial systems that enabled effective consortium operations, strengthened compliance, and enhanced accountability across partners. This included financial oversight, risk management, budget planning, and alignment with donor and organizational requirements.",
        impact:
          "The strengthened financial and governance structures enabled sustained program delivery, improved donor confidence, and reinforced the organization’s ability to operate effectively in a fragile context while delivering community-focused resilience outcomes.",
      },
      {
        label: "COVID-19 reallocation",
        challenge:
          "Resource mobilization to meet critical covid 19 needs such as PPEs.",
        approach:
          "In close collaboration with the chief of party and technical working group members, analyzed unspent budget amounts & deprioritized activities for reallocation to introduce funding for the required supplies.",
        impact:
          "Supported staff to continue with field visits and basic operations safely. As well as relevant beneficiaries to mitigate rapid infections or safe interactions as necessitated, for continued interventions of critical activities.",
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
