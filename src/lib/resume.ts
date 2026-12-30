type ExperienceItem = {
  slug: string;
  role: string;
  company: string;
  period: string;
  details: string;
  location?: string;
  responsibilities?: string[];
};

type SocialLink = {
  label: string;
  href: string;
  image: string;
};

type ResumeProfile = {
  name: string;
  eyebrow: string;
  heroHeading: string;
  title: string;
  aboutSummary: string[];
  email: string;
  socials: SocialLink[];
  experience: ExperienceItem[];
};

export const resume: ResumeProfile = {
  name: "Caro Marchioni Reyes",
  eyebrow: "Digital Business Manager & Quality Engineer",
  heroHeading: "Helping small & medium businesses thrive",
  title:
    "With my help business owners and growing teams improve processes, strengthen client experience and bring more structure to daily operations.",
  aboutSummary: [
    "I help growing businesses simplify day-to-day operations.",
    "My background in psychology and teaching shapes how I approach that work. I start by listening to the people who know the process best.",
  ],
  email: "carolina.marchioni@gmail.com",
  socials: [
        {
      label: "LinkedIn",
      image: "linkedin-icon.png",
      href: "https://www.linkedin.com/in/carolina-mr/",
    },

  ],
  experience: [
    {
      "slug": "titan-os",
      "role": "QA Automation Engineer",
      "company": "Titan OS",
      "period": "Aug 2026 - Present",
      "location": "Barcelona, Spain",
      "details": "QA Automation Engineer within the Quality Engineering team for a smart-TV OS ecosystem, working across TV vendors, streaming partners, backend services and multiple environments.",
      "responsibilities": [
        "Contribute to end-to-end automated testing of core TV experiences, including channels, home and sports flows across devices and release environments.",
        "Work on API test automation and stabilization across backend microservices and QA-to-production environments, investigating failures, root causes and reliability improvements.",
        "Contribute to the migration of a legacy performance and production-monitoring suite into a newer automation framework, including CI, Docker, runtime and scheduling.",
        "Participate in production and performance monitoring using physical TV devices and collaborate with development and infrastructure teams to investigate issues.",
        "Identify and report product and API defects, including data-mapping issues, endpoint failures and contract mismatches.",
        "Contribute to automation code reviews, shared test utilities, framework improvements and technical documentation.",
        "Apply AI-assisted and agentic QA workflows to test-result analysis, failure triage, root-cause investigation, evidence generation, PR review and quality documentation.",
        "Develop reusable workflows connecting requirements, test automation, execution results, Jira/Xray information, documentation and CI validation, retaining human oversight at consequential decision points.",
        "Explore progressive automation and trustworthy autonomy in QA, retaining human validation and approval where reliability and risk require it."
      ]
    },
    {
      "slug": "fx-digital",
      "role": "QA Analyst - Mid Automation Engineer",
      "company": "FX Digital",
      "period": "Jan 2025 - Jul 2026",
      "location": "Barcelona, Spain",
      "details": "Contributed to cross-platform OTT and connected TV applications in Agile environments, combining automation, manual QA, production support and quality process improvement.",
      "responsibilities": [
        "Contributed to automation testing initiatives using Appium, TypeScript, BDD/Gherkin and GitLab CI/CD across Roku, Android TV, tvOS, Vega OS, Comcast, Rogers, Fetch and iOS.",
        "Created and maintained automated regression scenarios, reusable test flows and cross-platform validation processes for OTT applications.",
        "Investigated platform-specific issues, flaky tests, release regressions and production incidents across device ecosystems and environments.",
        "Collaborated in CI/CD validation, release support, exploratory testing, localization testing and production issue investigations.",
        "Participated in Agile refinement, planning, estimation and Three Amigos sessions to support cross-functional quality alignment.",
        "Introduced tooling and workflow improvements including automation documentation, evidence capture processes and visual validation support tools.",
        "Mentored junior QA team members and collaborated with developers, stakeholders and multidisciplinary teams to improve delivery quality and operational efficiency."
      ]
    },
    {
      "slug": "grupo-digital",
      "role": "Sr. Manual QA Analyst at Instant Credit",
      "company": "Grupo Digital",
      "period": "Apr 2024 - Oct 2024",
      "location": "Barcelona, Spain",
      "details": "Supported QA activities within the Instant Credit area for Banco Sabadell, contributing to testing workflows and quality initiatives during a technology company integration.",
      "responsibilities": [
        "Performed manual, exploratory, regression and end-to-end testing focused on customer-facing financial workflows and responsive digital experiences.",
        "Structured and maintained QA scenario documentation and testing workflows in Confluence to improve visibility and collaboration.",
        "Collaborated with developers and cross-functional teams on issue validation, requirement analysis and delivery quality initiatives.",
        "Participated in Agile ceremonies, testing coordination and quality-focused discussions within evolving team processes.",
        "Suggested process improvements and QA best practices to strengthen testing organization, workflow clarity and quality visibility."
      ]
    },
    {
      "slug": "revolt-digital",
      "role": "Sr. Manual QA Analyst",
      "company": "Revolt",
      "period": "Dec 2021 - May 2024",
      "details": "Implemented QA processes and supported delivery quality across web and mobile products, including operational improvements, team onboarding and Agile collaboration for clients such as GravyWork, VeriStyle and Modo Vacaciones.",
      "responsibilities": [
        "As lead QA, contributed to the establishment of QA workflows, bug reporting practices, testing processes and quality-focused collaboration standards.",
        "Implemented and organized test management workflows using Qase, including project repositories, documentation and QA process improvements.",
        "Performed manual, exploratory, regression, end-to-end, backend and frontend testing across web and mobile applications.",
        "Collaborated with developers during debugging and issue investigation, validating frontend behavior, backend responses, logs, JSON payloads and database workflows using SQL-based validations.",
        "Onboarded, trained and mentored QA team members.",
        "Collaborated with developers, stakeholders and clients during refinement, issue validation and delivery-focused discussions.",
        "Prepared and supported demos, validation sessions and cross-functional reviews with clients and multidisciplinary teams.",
        "Contributed to QA visibility, operational collaboration and quality-focused communication across Agile teams."
      ]
    },
    {
      "slug": "learnlight",
      "role": "QA/QC - Testing Engineer & Support Specialist",
      "company": "Learnlight",
      "period": "Apr 2019 - Dec 2021",
      "location": "Argentina",
      "details": "Combined software testing, technical support and customer service for a digital platform within a fully English-speaking Scrum team.",
      "responsibilities": [
        "Identified and reported issues; analyzed, reported and tracked bugs.",
        "Provided technical support and customer service across platform features and services.",
        "Analyzed product requirements and broke them down into test cases.",
        "Designed, reviewed and validated test cases.",
        "Executed regression and smoke tests.",
        "Trained new hires and worked within Scrum methodology in a fully English-speaking team."
      ]
    },
    {
      "slug": "entrelazando",
      "role": "Office Manager & Product Owner",
      "company": "Entrelazando - Cuerpo y Comunicación",
      "period": "Sep 2014 - Mar 2016",
      "details": "Managed day-to-day operations for a mental health practice, improved administrative workflows and coordinated its transition from paper-based processes to digital management as Product Owner of its internal software.",
      "responsibilities": [
        "Coordinated daily operations, professional availability and appointment scheduling.",
        "Managed reception, administrative workflows and payment processing.",
        "Resolved scheduling conflicts and routine operational issues independently.",
        "Identified process inefficiencies and implemented administrative improvements.",
        "Trained new hires and coordinated task distribution.",
        "Prepared reports and attendance records for health insurance providers.",
        "Defined requirements for PSIC, the practice's internal management software, as Product Owner.",
        "Supported data migration and the organisation of patient records, appointments and payments.",
        "Performed manual software testing and coordinated implementation and user adoption.",
        "Facilitated communication and collaboration between mental health professionals and administrative staff."
      ]
    },
    {
      "slug": "globant",
      "role": "QA/QC Analyst at Globant",
      "company": "Globant",
      "period": "Jun 2011 - Sep 2013",
      "details": "Supported software quality across structured delivery teams through test planning, regression testing, defect validation, client communication and small-team leadership.",
      "responsibilities": [
        "Identified and reported issues and confirmed or validated issues reported by other areas.",
        "Executed regression and smoke tests.",
        "Planned tests and designed, reviewed and validated test cases.",
        "Prepared daily and weekly project status reports.",
        "Communicated directly with clients.",
        "Led a small team of three people."
      ]
    }
  ],
};

export function getExperienceBySlug(slug: string) {
  return resume.experience.find((item) => item.slug === slug);
}
