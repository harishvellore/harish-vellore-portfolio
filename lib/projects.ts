export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year?: string;
  featured: boolean;
  confidential?: boolean;
  externalLink?: { label: string; href: string };
  summary: string;
  image: string;
  tags: string[];
  role: string;
  challenge: string;
  solution: string;
  outcome: string;
  // TODO(Harish): replace with your real measured results (adoption, CSAT, revenue,
  // efficiency gains, etc). Left qualitative on purpose — nothing here is invented.
  impact: string;
};

/**
 * Source of truth for this data: harishvellore.myportfolio.com (titles, categories,
 * client names, prototype links, 2021/2022 dates) and behance.net/HarishVellore
 * (project descriptions for Water Mobile App + the "Safe Move" naming used for the
 * AT&T Safe Connections work). Narrative copy (challenge / solution / outcome) has
 * been drafted in your voice from those real project facts — swap in your own
 * screenshots, exact metrics, and any NDA-safe detail you want to add or trim.
 */
export const projects: Project[] = [
  {
    slug: "my-att",
    title: "My AT&T",
    client: "AT&T",
    category: "Mobile · Telecom",
    featured: true,
    summary:
      "Redesigning the flagship account-management app used by tens of millions of AT&T customers every day.",
    image: "/images/work/my-att.svg",
    tags: ["UX Research", "Interaction Design", "Design Systems", "Adobe XD"],
    role: "Lead UX Designer",
    challenge:
      "My AT&T is the primary self-service touchpoint for AT&T's wireless, internet, and billing customers — which means every screen carries an outsized amount of support-cost and churn risk. The existing flows buried common tasks (paying a bill, managing a plan, troubleshooting a device) under inconsistent navigation patterns that had grown organically across years of feature additions.",
    solution:
      "I led research and interaction design for core account-management journeys, mapping the highest-volume support-driver tasks and simplifying them into consistent, predictable patterns. That meant auditing existing flows against real customer-care call data, running usability sessions on key tasks, and working closely with product and engineering to land a pattern library that could scale across the app's many teams.",
    outcome:
      "Shipped simplified, more consistent flows for the app's highest-traffic tasks, reducing the number of steps and decision points customers hit on the way to completing routine account actions.",
    impact:
      "Add your measured impact here (e.g., reduction in support calls, task-completion rate, app-store rating change).",
  },
  {
    slug: "att-upgrade-sales",
    title: "AT&T Upgrade Sales",
    client: "AT&T",
    category: "Mobile · Telecom · Commerce",
    featured: true,
    summary:
      "Rebuilding the device-upgrade purchase flow to reduce drop-off and make trade-in value clearer at the point of decision.",
    image: "/images/work/att-upgrade-sales.svg",
    tags: ["UX Design", "Conversion Optimization", "Prototyping", "Adobe XD"],
    role: "UX Designer",
    challenge:
      "Upgrading a device is one of the highest-value transactions in the app, but the existing purchase path scattered trade-in value, financing terms, and plan changes across separate steps, leaving customers uncertain about the real out-of-pocket cost until checkout.",
    solution:
      "I redesigned the upgrade flow around a single, transparent running total — surfacing trade-in estimate, monthly financing, and plan impact together earlier in the journey — and prototyped the flow in Adobe XD for stakeholder and usability review before handoff to engineering.",
    outcome:
      "Delivered a clearer, front-loaded pricing experience that removed several redundant confirmation steps from the legacy upgrade path.",
    impact:
      "Add your measured impact here (e.g., checkout completion rate, average time-to-purchase, revenue per session).",
  },
  {
    slug: "att-safe-connections",
    title: "AT&T Support — Safe Connections",
    client: "AT&T",
    category: "Mobile · Safety · Telecom",
    featured: true,
    summary:
      "Designing a discreet in-app safety feature (internally piloted as \"Safe Move\") that helps survivors of domestic violence quietly separate a line from a shared account.",
    image: "/images/work/att-safe-connections.svg",
    tags: ["Sensitive UX", "Research", "Accessibility", "Adobe XD"],
    role: "UX Designer",
    challenge:
      "Separating a phone line from a shared family plan can be a safety-critical action for someone leaving an unsafe household — the flow had to work without tipping off another account holder, while still meeting the legal and billing constraints of a shared plan.",
    solution:
      "Working closely with the AT&T Safe Connections program, I designed a low-visibility support flow with careful, plain-language copy, discreet visual treatment, and a path that avoided shared notifications or receipts that could compromise someone's safety.",
    outcome:
      "Delivered a support experience the Safe Connections program could pilot with advocacy partners, prioritizing discretion and clarity over conventional account-management patterns.",
    impact:
      "Add your measured impact here (e.g., number of lines supported, partner/advocate feedback, program expansion).",
  },
  {
    slug: "chase-myhome-savings-calculator",
    title: "Chase MYHome Savings Calculator",
    client: "Chase",
    category: "Web · FinTech · Banking",
    featured: true,
    summary:
      "A goal-based savings calculator that helps prospective homebuyers understand what it actually takes to save for a home.",
    image: "/images/work/chase-myhome.svg",
    tags: ["UX Design", "FinTech", "Data Visualization", "Adobe XD"],
    role: "UX Designer",
    challenge:
      "Homebuyers arriving at Chase MYHome often didn't have a realistic picture of what saving for a down payment would take given their own income, timeline, and target market — generic mortgage calculators didn't translate into a personal savings plan.",
    solution:
      "I designed a savings calculator that turns a few simple inputs into a personalized savings trajectory, using progressive disclosure and clear data visualization so the plan felt achievable rather than overwhelming, then tested comprehension with prospective users before handoff.",
    outcome:
      "Delivered a self-service planning tool that reframed home-saving as a series of small, trackable milestones instead of one intimidating number.",
    impact:
      "Add your measured impact here (e.g., tool usage, downstream mortgage-application rate, engagement time).",
  },
  {
    slug: "psa-1",
    title: "PSA-1",
    client: "AT&T (confidential program)",
    category: "Mobile · Enterprise",
    featured: false,
    confidential: true,
    externalLink: { label: "Advanced prototype", href: "https://bit.ly/3N2IF5F" },
    summary:
      "An internal-codename AT&T mobile initiative, shared here as an interactive prototype under NDA.",
    image: "/images/work/psa-1.svg",
    tags: ["Prototyping", "Enterprise UX", "Adobe XD"],
    role: "UX Designer",
    challenge:
      "This project is covered by an active NDA, so specifics are intentionally kept high-level here — the working prototype linked below is the best way to see the interaction design first-hand.",
    solution:
      "I led interaction design and prototyping using Adobe XD, iterating the flow through internal review cycles ahead of a broader stakeholder demo.",
    outcome:
      "An advanced, click-through prototype used to align stakeholders before further investment in the program.",
    impact:
      "Ask me directly for the full context and results — happy to walk through it live.",
  },
  {
    slug: "dta-1",
    title: "DTA-1",
    client: "AT&T (confidential program)",
    category: "Mobile · Enterprise",
    featured: false,
    confidential: true,
    externalLink: { label: "Advanced prototype", href: "https://bit.ly/3KCdvAb" },
    summary:
      "A second internal-codename AT&T initiative from the same 2022 program, also shared as an interactive prototype under NDA.",
    image: "/images/work/dta-1.svg",
    tags: ["Prototyping", "Enterprise UX", "Adobe XD"],
    year: "2022",
    role: "UX Designer",
    challenge:
      "Also covered by NDA — this entry exists so the interactive prototype has a home, without disclosing confidential product details.",
    solution:
      "Interaction design and clickable prototyping in Adobe XD, developed alongside the PSA-1 workstream in the same program.",
    outcome:
      "A working prototype used internally for review and alignment.",
    impact:
      "Ask me directly for the full context and results — happy to walk through it live.",
  },
  {
    slug: "water-mobile-app",
    title: "Water Mobile Application",
    client: "Independent case study",
    category: "Mobile · Utilities",
    year: "2021",
    featured: true,
    summary:
      "A concept mobile app helping households track and reduce home water usage, designed end-to-end as a self-directed case study.",
    image: "/images/work/water-mobile-app.svg",
    tags: ["End-to-End UX", "Research", "UI Design", "Figma"],
    role: "UX/UI Designer",
    challenge:
      "Most households have almost no visibility into how or where they use water day-to-day, which makes conservation feel abstract and hard to act on.",
    solution:
      "I ran the project end-to-end — research, information architecture, wireframes, and high-fidelity UI — designing a usage dashboard, goal-setting flow, and leak-alert pattern that translated utility data into plain, actionable feedback.",
    outcome:
      "A complete case study covering the full design process, published on Behance, from problem framing through final UI.",
    impact:
      "See the full write-up on Behance for the detailed process and outcomes.",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
