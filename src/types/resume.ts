export type ExperienceItem = {
  slug: string;
  role: string;
  company: string;
  period: string;
  details: string;
  location?: string;
  responsibilities?: string[];
};

export type SocialLink = {
  label: string;
  href: string;
  image: string;
};

export type ExpertiseItem = {
  number: string;
  title: string;
  description: string;
  tools: string;
};

export type ProjectItem = {
  number: string;
  type: string;
  title: string;
  summary: string;
  tags: string[];
  href: string;
};

export type EducationItem = {
  period: string;
  title: string;
  institution: string;
  status?: string;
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
  metrics: { value: string; label: string }[];
  expertise: ExpertiseItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  skills: string[];
  highlights: string[];
};
