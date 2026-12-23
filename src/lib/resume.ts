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
      period: "Aug 2026 - Present",
      location: "Barcelona, Spain",
      details:
        "QA Automation Engineer within the Quality Engineering team for a smart-TV OS ecosystem, working across TV vendors, streaming partners, backend services and multiple environments.",
      responsibilities: [
        "Contribute to end-to-end automated testing of core TV experiences, including channels, home and sports flows across devices and release environments.",
        "Work on API test automation and stabilization across backend microservices and QA-to-production environments, investigating failures, root causes and reliability improvements.",
        "Contribute to the migration of a legacy performance and production-monitoring suite into a newer automation framework, including CI, Docker, runtime and scheduling.",
        "Participate in production and performance monitoring using physical TV devices and collaborate with development and infrastructure teams to investigate issues.",
        "Identify and report product and API defects, including data-mapping issues, endpoint failures and contract mismatches.",
        "Contribute to automation code reviews, shared test utilities, framework improvements and technical documentation.",
        "Apply AI-assisted and agentic QA workflows to test-result analysis, failure triage, root-cause investigation, evidence generation, PR review and quality documentation.",
        "Develop reusable workflows connecting requirements, test automation, execution results, Jira/Xray information, documentation and CI validation, retaining human oversight at consequential decision points.",
        "Explore progressive automation and trustworthy autonomy in QA, retaining human validation and approval where reliability and risk require it.",
      ],
    },
    {
      slug: "fx-digital",
      role: "QA Analyst - Mid Automation Engineer",
      company: "FX Digital",
      period: "Jan 2025 - Jul 2026",
      location: "Barcelona, Spain",
      details:
        "Contributed to cross-platform OTT and connected TV applications in Agile environments, combining automation, manual QA, production support and quality process improvement.",
      responsibilities: [
        "Contributed to automation testing initiatives using Appium, TypeScript, BDD/Gherkin and GitLab CI/CD across Roku, Android TV, tvOS, Vega OS, Comcast, Rogers, Fetch and iOS.",
        "Created and maintained automated regression scenarios, reusable test flows and cross-platform validation processes for OTT applications.",
        "Investigated platform-specific issues, flaky tests, release regressions and production incidents across device ecosystems and environments.",
        "Collaborated in CI/CD validation, release support, exploratory testing, localization testing and production issue investigations.",
        "Participated in Agile refinement, planning, estimation and Three Amigos sessions to support cross-functional quality alignment.",
        "Introduced tooling and workflow improvements including automation documentation, evidence capture processes and visual validation support tools.",
        "Mentored junior QA team members and collaborated with developers, stakeholders and multidisciplinary teams to improve delivery quality and operational efficiency.",
      ],
    },
    {
      slug: "grupo-digital",
      role: "Sr. Manual QA Analyst at Instant Credit",
      company: "Grupo Digital",
      period: "Apr 2024 - Oct 2024",
      location: "Barcelona, Spain",
      details:
        "Supported QA activities within the Instant Credit area for Banco Sabadell, contributing to testing workflows and quality initiatives during a technology company integration.",
      responsibilities: [
        "Performed manual, exploratory, regression and end-to-end testing focused on customer-facing financial workflows and responsive digital experiences.",
        "Structured and maintained QA scenario documentation and testing workflows in Confluence to improve visibility and collaboration.",
        "Collaborated with developers and cross-functional teams on issue validation, requirement analysis and delivery quality initiatives.",
        "Participated in Agile ceremonies, testing coordination and quality-focused discussions within evolving team processes.",
        "Suggested process improvements and QA best practices to strengthen testing organization, workflow clarity and quality visibility.",
      ],
    },
    {
      slug: "revolt-digital",
      role: "Sr. Manual QA Analyst",
      company: "Revolt",
      period: "Dec 2021 - May 2024",
      location: "Barcelona, Spain",
      details:
        "Implemented QA processes and supported delivery quality across web and mobile products, including operational improvements, team onboarding and Agile collaboration for clients such as GravyWork, VeriStyle and Modo Vacaciones.",
      responsibilities: [
        "As lead QA, contributed to the establishment of QA workflows, bug reporting practices, testing processes and quality-focused collaboration standards.",
        "Implemented and organized test management workflows using Qase, including project repositories, documentation and QA process improvements.",
        "Performed manual, exploratory, regression, end-to-end, backend and frontend testing across web and mobile applications.",
        "Collaborated with developers during debugging and issue investigation, validating frontend behavior, backend responses, logs, JSON payloads and database workflows using SQL-based validations.",
        "Onboarded, trained and mentored QA team members.",
        "Collaborated with developers, stakeholders and clients during refinement, issue validation and delivery-focused discussions.",
        "Prepared and supported demos, validation sessions and cross-functional reviews with clients and multidisciplinary teams.",
        "Contributed to QA visibility, operational collaboration and quality-focused communication across Agile teams.",
      ],
    },
    {
      slug: "learnlight",
      role: "QA/QC - Testing Engineer & Support Specialist",
      company: "Learnlight",
      period: "Apr 2019 - Dec 2021",
      location: "Argentina",
      details:
        "Combined software testing, technical support and customer service for a digital platform within a fully English-speaking Scrum team.",
      responsibilities: [
        "Identified and reported issues; analyzed, reported and tracked bugs.",
        "Provided technical support and customer service across platform features and services.",
        "Analyzed product requirements and broke them down into test cases.",
        "Designed, reviewed and validated test cases.",
        "Executed regression and smoke tests.",
        "Trained new hires and worked within Scrum methodology in a fully English-speaking team.",
      ],
    },
    {
      slug: "business-management",
      role: "Digital Business Manager",
      company: "Independent food business",
      period: "Jun 2019 - Dec 2023",
      details:
        "Led digital business management and operational consolidation, including financial visibility, process standardization, digital migration coordination, production planning, and team organization.",
      responsibilities: [
        "Consolidated financial and operational information to improve business visibility and day-to-day decisions.",
        "Standardized recurring processes and coordinated digital migration for business operations.",
        "Organized production planning, priorities and team workflows.",
      ],
    },
    {
      slug: "entrelazando",
      role: "Secretary - Product Owner",
      company: "Entrelazando - Cuerpo y Comunicación",
      period: "Sep 2014 - Mar 2016",
      details:
        "Coordinated administrative operations for mental health professionals and served as Product Owner for internal software, combining process organization, team support and software validation.",
      responsibilities: [
        "Managed institutional schedules for mental health professionals.",
        "Managed reception and cashier activities across in-person and other contact channels.",
        "Trained new hires and coordinated task distribution.",
        "Created reports and attendance sheets for social security companies.",
        "Served as Product Owner for PSIC, the internal company software.",
        "Supported data entry and database creation for patient profiles, schedules and payments.",
        "Performed manual testing and supported the internal software launch.",
        "Collaborated with individual professionals and the wider team to support clear communication.",
      ],
    },
    {
      slug: "globant",
      role: "QA/QC Analyst at Globant",
      company: "Globant",
      period: "Jun 2011 - Sep 2013",
      details:
        "Supported software quality across structured delivery teams through test planning, regression testing, defect validation, client communication and small-team leadership.",
      responsibilities: [
        "Identified and reported issues and confirmed or validated issues reported by other areas.",
        "Executed regression and smoke tests.",
        "Planned tests and designed, reviewed and validated test cases.",
        "Prepared daily and weekly project status reports.",
        "Communicated directly with clients.",
        "Led a small team of three people.",
      ],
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
