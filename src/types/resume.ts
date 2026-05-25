export type ExperienceItem = {
  slug: string;
  role: string;
  company: string;
  period: string;
  details: string;
};

export type SocialLink = {
  label: string;
  href: string;
  image: string;
};

export type ResumeProfile = {
  name: string;
  eyebrow: string;
  heroHeading: string;
  title: string;
  aboutSummary: string;
  aboutHighlights: string[];
  email: string;
  socials: SocialLink[];
  experience: ExperienceItem[];
  skills: string[];
  highlights: string[];
};
