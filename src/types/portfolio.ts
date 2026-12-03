export type ProjectStatus = "Live Product" | "In Development" | "Concept & Prototype" | "Academic Research";

export type ProjectCategory =
  | "AI & EdTech"
  | "FinTech & Commerce"
  | "Productivity & AI"
  | "Research & Systems";

export type VisualMockupType =
  | "jambyte"
  | "datamesolution"
  | "finance"
  | "skillpath"
  | "actionai"
  | "bizmio";

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  role: string;
  summary: string;
  mockupType: VisualMockupType;
  isConceptualMockup: boolean;
  technologies: string[];
  links: {
    label: string;
    url: string;
  }[];
  overview: string;
  problemStatement: string;
  targetUsers: string;
  motivation: string;
  designApproach: string;
  keyFeatures: {
    implemented: string[];
    developing: string[];
    planned: string[];
  };
  challenges: string[];
  tradeoffs: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
}

export interface CompactProject {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  description: string;
  stackNote: string;
  url?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  track: "Professional" | "Teaching & Mentorship" | "Leadership & Volunteering";
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  skills: {
    name: string;
    evidenceLevel: "Production & Applied" | "Working Knowledge" | "Active Study & Research";
    evidenceNote: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  status: "Completed" | "In Progress";
  domain: "AI & Data" | "Design & Product" | "Software & Web" | "Systems & Security";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  details: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  organization: string;
  avatar: string;
  quote: string;
  context: string;
}

export interface DiscrepancyItem {
  topic: string;
  sourcesFound: string;
  currentDisplay: string;
  actionNeeded: string;
}

export interface RecommendedProject {
  title: string;
  priority: "Immediate Priority" | "Next Milestone" | "Capstone";
  whyItMatters: string;
  skillsDemonstrated: string[];
  careerTarget: "Frontend Engineering" | "AI Engineering" | "Full-Stack Product";
}
