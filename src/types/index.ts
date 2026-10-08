export type Theme = "light" | "dark" | "system";

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: string;
};

export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  author: string;
  email: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
};

export type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export type BadgeVariant = "default" | "accent" | "outline" | "subtle";
export type BadgeSize = "sm" | "md";

export type InputVariant = "default" | "dark";

export type ProjectLevel = 1 | 2 | 3;

export type ProjectTag =
  | "AI"
  | "Automation"
  | "CRM"
  | "Backend"
  | "Frontend"
  | "Full Stack"
  | "Business Software"
  | "Experiments"
  | "Research"
  | "Learning";

export type ArchitectureLayer = {
  name: string;
  items: string[];
};

export type Project = {
  slug: string;
  name: string;
  level: ProjectLevel;
  tags: ProjectTag[];
  summary: string;
  readingTime?: string;
  status?: string;
  year?: string;
  role?: string;
  tech?: string[];
  links: { live?: string; source?: string; caseStudy: string };
  features?: string[];
  executiveSummary?: string[];
  problem?: string[];
  research?: string[];
  engineeringDecisions?: { decision: string; rationale: string; alternatives?: string[] }[];
  architecture?: ArchitectureLayer[];
  timeline?: { milestone: string; date: string; description: string }[];
  challenges?: { title: string; body: string }[];
  results?: string[];
  hindsight?: string[];
  lessons?: string[];
  constraints?: {
    budget?: string;
    timeline?: string;
    teamSize?: string;
    technicalLimitations?: string[];
    businessLimitations?: string[];
    changingRequirements?: string[];
    unknowns?: string[];
  };
  failureAnalysis?: {
    title: string;
    body: string;
  }[];
  designDecisions?: {
    area: string;
    decision: string;
    rationale: string;
  }[];
  evolution?: {
    version: string;
    description: string;
    architecture: string[];
  }[];
};

export type NotebookEntry = {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string[];
};

export type BuildLogEntry = {
  date: string;
  changes: { description: string; reason: string }[];
};

export type RoadmapStatus = "completed" | "in-progress" | "planned";

export type RoadmapItem = {
  title: string;
  status: RoadmapStatus;
  description: string;
};

export type ChangelogEntry = {
  version: string;
  date: string;
  summary: string;
  highlights: string[];
};

export type SkillTier = "professional" | "projects" | "learning";

export type EducationItem = {
  institution: string;
  program: string;
  status: string;
  expectedGraduation: string;
};

export type ExperienceItem = {
  organization: string;
  role: string;
  status: string;
  summary: string;
  highlights: string[];
};

export type Person = {
  name: string;
  professionalTitle: string;
  location: string;
  availability: string;
  tagline: string;
  positioning: string;
  about: string[];
  targetRoles: string[];
  values: string[];
  howHeThinks: string[];
  motivates: string[];
  enjoys: string[];
  workingStyle: string[];
  learning: string[];
  futureDirection: string;
  outsideCode: string;
  experience: ExperienceItem[];
  education: EducationItem;
  currentWork: ExperienceItem;
};
