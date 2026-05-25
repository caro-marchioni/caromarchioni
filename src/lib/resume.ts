import type { ResumeProfile } from "@/types/resume";

export const resume: ResumeProfile = {
  name: "Carolina Marchioni Reyes",
  eyebrow: "People-centered business & operations support",
  heroHeading: "Helping small & medium businesses to thrive",
  title:
    "Supporting business owners growing teams, improve processes, strengthen client experience and bring more structure to day-to-day operations.",
  aboutSummary:
    "I work across operations, quality, client experience, and team support, with experience spanning digital products, clinics, and small service businesses. My background combines QA, process improvement, psychology, and teaching, which means I tend to approach business problems through both structure and people.",
  aboutHighlights: [
    "Support for small businesses, clinics, and growing teams that need clearer systems and steadier day-to-day operations.",
    "Work shaped by quality oversight, service design, training, and practical coordination across stakeholders.",
    "A people-centered approach informed by a psychology degree and university teaching experience.",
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
    {
      label: "Instagram",
      image: "instagram-icon.png",
      href: "https://www.instagram.com/",
    },
  ],
  experience: [
    {
      slug: "fx-digital",
      role: "QA Analyst | Automation & Quality Engineering",
      company: "FX Digital",
      period: "Jan 2025 - Present",
      details:
        "Contributes to cross-platform OTT and connected TV quality initiatives across Roku, Android TV, tvOS, Vega OS, Comcast, Rogers, Fetch, and iOS. Works with Appium, TypeScript, BDD/Gherkin, GitLab CI/CD, visual validation tooling, regression automation, exploratory testing, localization, release support, production issue investigation, and QA workflow improvements while mentoring junior QA team members.",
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
  skills: [
    "Problem Solving",
    "Quality Assurance",
    "Digital Business Management",
    "Tailwind CSS",
    "Product UX",
    "Content Strategy",
    "Client Communication",
    "Project Delivery",
  ],
  highlights: [
    "Translates ambiguous goals into clean, usable processes that improve user and client experience.",
    "Balances visual polish with maintainable implementation.",
    "Comfortable owning projects from first brief to shipped release.",
  ],
};

export function getExperienceBySlug(slug: string) {
  return resume.experience.find((item) => item.slug === slug);
}
