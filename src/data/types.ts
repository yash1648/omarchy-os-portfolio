export type Social = {
  id: string;
  name: string;
  url: string;
  handle: string;
};

export type Profile = {
  name: string;
  shortName: string;
  monogram: string;
  role: string;
  positioning: string;
  intro: string;
  bio: string[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  portfolioUrl: string;
  resumeUrl: string;
  focusAreas: string[];
};

export type ProjectStatus =
  | 'stable'
  | 'pre-release'
  | 'release-candidate'
  | 'alpha'
  | 'archive';

export type BenchmarkItem = {
  workload: string;
  result: string;
  context: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  kind: 'screenshot' | 'architecture-diagram';
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Systems' | 'AI Infrastructure' | 'Backend' | 'Media & CV' | 'DevTools' | 'Infrastructure';
  tech: string[];
  github: string;
  live?: string;
  releaseTag?: string;
  releaseUrl?: string;
  status: ProjectStatus;
  statusLabel: string;
  featured: boolean;
  year: string;
  language: string;
  license?: string;
  role?: string;
  overview?: string;
  problem?: string;
  architectureSummary?: string;
  architectureSteps?: { title: string; detail: string }[];
  challenges?: { title: string; resolution: string }[];
  decisions?: string[];
  securityNotes?: string[];
  benchmarks?: BenchmarkItem[];
  benchmarkContext?: string;
  testingNotes?: string[];
  limitations?: string[];
  lessons?: string[];
  screenshots?: ProjectScreenshot[];
  highlights?: string[];
  diagramId?: 'omawall' | 'career-scout-mcp' | 'reelforge' | 'brain-mcp';
};

export type CapabilityGroup = {
  id: string;
  title: string;
  summary: string;
  skills: string[];
  evidenceSlugs: string[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  duration: string;
  mode: string;
  achievements: string[];
  stack: string[];
};

export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  details?: string;
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
};

export type WritingPost = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  topic: 'Backend & Java' | 'AI & Systems' | 'DevOps & Infrastructure' | 'Developer Tools' | 'Career & Interviews';
  url: string;
  source: 'LinkedIn';
  tags: string[];
};

export type PortfolioContent = {
  profile: Profile;
  socials: Social[];
  projects: Project[];
  capabilities: CapabilityGroup[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  writing: WritingPost[];
  formspreeEndpoint: string;
};
