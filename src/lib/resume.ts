import type { ResumeProfile } from "@/types/resume";

export const resume: ResumeProfile = {
  name: "Carolina Marchioni Reyes",
  eyebrow: "Digital Operations · Quality Engineering",
  heroHeading: "I help businesses build reliable operations.",
  title:
    "I help growing businesses consolidate operations, improve delivery quality and turn complex workflows into repeatable processes.",
  aboutSummary:
    "My background combines software quality and Agile delivery, digital business management, and university training in psychology. I bring an operational and human-centered perspective to process improvement, technology adoption and dependable delivery.",
  aboutHighlights: [
    "Coordinate projects, priorities, stakeholders, and delivery details from brief to release.",
    "Improve processes so teams can work with more clarity, consistency, and confidence.",
    "Support clients and teams through practical communication, quality thinking, and steady follow-through.",
  ],
  email: "carolina.marchioni@gmail.com",
  socials: [
    {
      label: "Calendly",
      image: "calendly-icon.png",
      href: "https://calendly.com/caro-marchioni",
    },
    {
      label: "LinkedIn",
      image: "linkedin-icon.png",
      href: "https://www.linkedin.com/in/carolina-mr/",
    },
  ],
  metrics: [
    { value: "10+", label: "Years in digital delivery" },
    { value: "6", label: "Teams supported" },
    { value: "100%", label: "People-centered" },
  ],
  expertise: [
    {
      number: "01",
      title: "Digital Operations",
      description: "Consolidate business operations, clarify ownership and organize workflows and systems.",
      tools: "Business consolidation · Digital systems",
    },
    {
      number: "02",
      title: "Process Improvement",
      description: "Assess workflows, identify recurring friction, standardize key processes and define measurable improvement priorities.",
      tools: "Process audit · Action plan · Metrics",
    },
    {
      number: "03",
      title: "Fractional QA",
      description: "Flexible quality support for digital teams, including risk-based testing, release readiness and repeatable QA practices.",
      tools: "QA strategy · Test planning · Release support",
    },
    {
      number: "04",
      title: "Quality Engineering",
      description: "Improve reliability and delivery feedback through maintainable automation, API and end-to-end testing, and quality-focused engineering practices.",
      tools: "Automation · CI/CD · Quality visibility",
    },
  ],
  experience: [
    {
      slug: "titan-os",
      role: "QA Automation Engineer",
      company: "Titan OS",
      period: "2026 - Present",
      details: "Develops and maintains API and end-to-end automation for smart TV platform services, strengthens CI reliability, investigates defects, and supports release quality across multiple environments.",
    },
    {
      slug: "fx-digital",
      role: "QA Analyst | Automation & Quality Engineering",
      company: "FX Digital",
      period: "2025 - 2026",
      details:
        "Contributed to cross-platform OTT and connected TV quality initiatives across Roku, Android TV, tvOS, Vega OS, Comcast, Rogers, Fetch, and iOS. Worked with Appium, TypeScript, BDD/Gherkin, GitLab CI/CD, visual validation tooling, regression automation, exploratory testing, localization, release support, production issue investigation, and QA workflow improvements while mentoring junior QA team members.",
    },
    {
      slug: "grupo-digital",
      role: "Sr. Manual QA Analyst",
      company: "Grupo Digital",
      period: "Apr 2024 - Oct 2024",
      details:
        "Supported QA activities for Banco Sabadell's Instant Credit area during technology integration work. Performed manual, exploratory, regression, and end-to-end testing for customer-facing financial workflows, maintained QA documentation in Confluence, collaborated with developers and cross-functional teams, and suggested process improvements to increase testing organization and quality visibility.",
    },
    {
      slug: "revolt-digital",
      role: "QA/QC Analyst & Support Specialist",
      company: "Revolt Digital",
      period: "Dec 2021 - May 2024",
      details:
        "Supported QA and delivery quality across web and mobile products for clients including GravyWork, VeriStyle, and Modo Vacaciones. Established QA workflows as the first QA on the team, organized Qase test management, performed manual, exploratory, regression, end-to-end, backend, and frontend testing, validated SQL, JSON, logs, and database workflows, onboarded QA team members, and collaborated with clients and delivery teams.",
    },
    {
      slug: "learnlight",
      role: "QA/QC - Testing Engineer & Support Specialist",
      company: "Learnlight",
      period: "Apr 2019 - Dec 2021",
      details:
        "Performed issue identification, validation, reporting, and tracking across platform features and services in a fully English-speaking Agile environment. Provided technical support and customer service, participated in requirement analysis, created and validated regression, smoke, and functional test cases, supported bug investigations, and contributed to onboarding and training activities.",
    },
    {
      slug: "business-management",
      role: "Digital Business Manager",
      company: "Independent food business",
      period: "Jun 2019 - Dec 2023 ",
      details: "Led digital business management and operational consolidation, including financial visibility, process standardization, digital migration coordination, production planning, and team organization.",
    },
    {
      slug: "entrelazando",
      role: "Product Owner - Project Manager",
      company: "Entrelazando",
      period: "Sep 2014 - Mar 2016",
      details:
        "Managed institutional scheduling and operational coordination for mental health professionals. Participated as Product Owner for the internal PSIC software, performed manual testing and validation for internal workflows, supported database administration including data entry and reporting, and contributed to onboarding, communication, and team coordination.",
    },
    {
      slug: "globant",
      role: "QA/QC Analyst",
      company: "Globant",
      period: "Jun 2011 - Sep 2013",
      details:
        "Performed issue identification, validation, regression testing, and smoke testing within Agile delivery environments. Designed, reviewed, and executed test cases, supported test planning and project reporting, communicated directly with clients, contributed to post-launch support, and coordinated activities for a small QA team.",
    },
  ],
  projects: [
    {
      number: "01",
      type: "Quality Ownership",
      title: "Establishing QA from the ground up",
      summary:
        "A structured QA approach for evolving digital products, from workflows and test management to team onboarding and client reviews.",
      tags: ["Process", "Qase", "Web & mobile"],
      href: "/experience/revolt-digital",
    },
    {
      number: "02",
      type: "Automation",
      title: "Cross-platform quality for TitanOS and OTT products",
      summary:
        "Validation across connected TV ecosystems, with automation, release support, visual checks, and production investigation.",
      tags: ["TitanOS", "Appium", "TypeScript", "CI/CD"],
      href: "/experience/fx-digital",
    },
    {
      number: "03",
      type: "Product Support",
      title: "Quality where users feel it",
      summary:
        "Combining technical support, requirement analysis, and testing to make digital products more dependable and easier to use.",
      tags: ["Support", "Analysis", "User experience"],
      href: "/experience/learnlight",
    },
  ],
  education: [
    {
      period: "In progress",
      title: "ISTQB AI Testing studies",
      institution: "ISTQB",
    },
    {
      period: "2026",
      title: "ISTQB Certified Tester Foundation Level",
      institution: "ISTQB",
    },
    {
      period: "2023",
      title: "Professional Testing Master",
      institution: "Universidad Tecnológica Nacional",
    },
    {
      period: "2009 - 2018",
      title: "Bachelor's Degree in Psychology (Licenciatura)",
      institution: "Universidad Nacional de La Plata (UNLP)",
    },
    {
      period: "2009 - 2018",
      title: "University Teaching Qualification in Psychology (Profesorado)",
      institution: "Universidad Nacional de La Plata (UNLP)",
    },
  ],
  skills: [
    "Project Planning",
    "Digital Operations",
    "Process Improvement",
    "Client Communication",
    "Team Coordination",
    "Quality Thinking",
    "Agile Delivery",
    "Stakeholder Support",
  ],
  highlights: [
    "Turns ambiguous goals into clear, practical next steps.",
    "Balances delivery needs with quality, communication, and user experience.",
    "Supports teams from first brief through release and continuous improvement.",
  ],
};

export function getExperienceBySlug(slug: string) {
  return resume.experience.find((item) => item.slug === slug);
}
