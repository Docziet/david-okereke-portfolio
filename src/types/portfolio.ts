export type ProjectStatus =
  | "Live"
  | "In Development"
  | "Prototype"
  | "Research Completed"
  | "Concept";

export type PortfolioSection =
  | "live"
  | "under-development"
  | "business-infra"
  | "ux-prototype"
  | "concept";

export type ProjectCategory =
  | "AI and Intelligent Applications"
  | "Software Development"
  | "EdTech"
  | "FinTech"
  | "SaaS and Business Applications"
  | "Product Design"
  | "UX/UI Prototypes"
  | "Business Technology";

export type GalleryLayoutStyle =
  | "hero-split"
  | "laptop-mobile"
  | "before-after"
  | "editorial-gallery";

export type VisualMockupType =
  | "jambyte"
  | "datamesolution-evolution"
  | "finance"
  | "bizmio"
  | "dwellingly"
  | "mentorgrid"
  | "skillpath"
  | "actionai"
  | "ux-dreamfund"
  | "ux-brainbench"
  | "ux-airbnb"
  | "ux-piggyvest";

export type VerificationTier =
  | "User-Confirmed"
  | "Extracted from Research Document"
  | "Independently Verified"
  | "Under Active Development"
  | "Awaiting Evidence";

export interface ProjectMediaItem {
  id: string;
  url: string;
  caption: string;
  altText: string;
  kind: "cover" | "desktop" | "mobile" | "dashboard" | "architecture" | "before-after";
  isFeatured: boolean;
  order: number;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  portfolioSection: PortfolioSection;
  category: ProjectCategory;
  tags?: string[];
  status: ProjectStatus;
  publishState: "published" | "draft";
  featured: boolean;
  year: string;
  role: string;
  summary: string;
  liveUrl?: string;
  secondaryUrl?: string;
  prototypeUrl?: string;
  videoUrl?: string;
  repoUrl?: string;
  mockupType: VisualMockupType;
  isConceptualMockup: boolean;
  layoutStyle: GalleryLayoutStyle;
  gallery: ProjectMediaItem[];
  technologies: string[];
  visualIdentityNote?: string;
  disclaimerNote?: string;
  verificationTier?: VerificationTier;
  links: {
    label: string;
    url: string;
  }[];
  overview: string;
  problemStatement: string;
  targetUsers: string;
  motivation: string;
  designApproach: string;
  uxDetails?: {
    designChallenge: string;
    designObjectives: string[];
    userJourney: string;
    wireframesNote: string;
    desktopMobileNote: string;
    designDecisions: string[];
  };
  keyFeatures: {
    implemented: string[];
    developing: string[];
    planned: string[];
  };
  challenges: string[];
  tradeoffs: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
  missingVerificationItems?: string[];
}

export interface ResearchItem {
  id: string;
  title: string;
  category: string;
  classification?: string;
  academicInstitution: string;
  department?: string;
  qualification?: string;
  courseCode?: string;
  authors?: string;
  supervisor?: string;
  lecturer?: string;
  myContribution?: string;
  completionDate: string;
  status: "Research Completed" | "In Progress" | "Awaiting Publication" | "Draft";
  publishState: "published" | "draft";
  isPrivate: boolean;
  verificationTier?: VerificationTier;
  abstract: string;
  plainSummary: string;
  researchProblem: string;
  objectives: string[];
  methodology: string;
  tools: string[];
  keyFindings: string[];
  contribution: string;
  driveUrl?: string;
  missingFlag?: string;
}

export interface PortfolioInsight {
  id: string;
  title: string;
  kind: "Article" | "Project Update" | "LinkedIn Draft" | "AI Review";
  publishState: "published" | "draft";
  summary: string;
  body: string;
  tags: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface EditableProfileData {
  fullName: string;
  tagline: string;
  subheadline: string;
  bioPrimary: string;
  bioSecondary: string;
  location: string;
  availability: string;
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
  imageUrl?: string;
  credentialUrl?: string;
  description?: string;
  publishState?: "published" | "draft";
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
  tier: VerificationTier;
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
