import { z } from 'zod';

export const socialSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  url: z.string().min(1),
  handle: z.string().min(1),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  monogram: z.string().min(1).max(3),
  role: z.string().min(1),
  positioning: z.string().min(1),
  intro: z.string().min(1),
  bio: z.array(z.string().min(1)).min(1),
  location: z.string().min(1),
  email: z.string().email(),
  github: z.string().url(),
  linkedin: z.string().url(),
  x: z.string().url(),
  portfolioUrl: z.string().url(),
  resumeUrl: z.string().min(1),
  focusAreas: z.array(z.string().min(1)).min(1),
});

export const projectStatusSchema = z.enum([
  'stable',
  'pre-release',
  'release-candidate',
  'alpha',
  'archive',
]);

export const benchmarkItemSchema = z.object({
  workload: z.string().min(1),
  result: z.string().min(1),
  context: z.string().min(1),
});

export const projectScreenshotSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string().min(1),
  kind: z.enum(['screenshot', 'architecture-diagram']),
});

export const projectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(['Systems', 'AI Infrastructure', 'Backend', 'Media & CV', 'DevTools', 'Infrastructure']),
  tech: z.array(z.string().min(1)).min(1),
  github: z.string().url(),
  live: z.string().optional(),
  releaseTag: z.string().optional(),
  releaseUrl: z.string().url().optional(),
  status: projectStatusSchema,
  statusLabel: z.string().min(1),
  featured: z.boolean(),
  year: z.string().min(4),
  language: z.string().min(1),
  license: z.string().optional(),
  role: z.string().optional(),
  overview: z.string().optional(),
  problem: z.string().optional(),
  architectureSummary: z.string().optional(),
  architectureSteps: z.array(
    z.object({
      title: z.string().min(1),
      detail: z.string().min(1),
    })
  ).optional(),
  challenges: z.array(
    z.object({
      title: z.string().min(1),
      resolution: z.string().min(1),
    })
  ).optional(),
  decisions: z.array(z.string().min(1)).optional(),
  securityNotes: z.array(z.string().min(1)).optional(),
  benchmarks: z.array(benchmarkItemSchema).optional(),
  benchmarkContext: z.string().optional(),
  testingNotes: z.array(z.string().min(1)).optional(),
  limitations: z.array(z.string().min(1)).optional(),
  lessons: z.array(z.string().min(1)).optional(),
  screenshots: z.array(projectScreenshotSchema).optional(),
  highlights: z.array(z.string().min(1)).optional(),
  diagramId: z.enum(['omawall', 'career-scout-mcp', 'reelforge', 'brain-mcp']).optional(),
});

export const capabilityGroupSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
  evidenceSlugs: z.array(z.string().min(1)).min(1),
});

export const experienceSchema = z.object({
  id: z.string().min(1),
  company: z.string().min(1),
  role: z.string().min(1),
  duration: z.string().min(1),
  mode: z.string().min(1),
  location: z.string().min(1).optional(),
  achievements: z.array(z.string().min(1)).min(1),
  stack: z.array(z.string().min(1)).min(1),
});

export const educationSchema = z.object({
  id: z.string().min(1),
  degree: z.string().min(1),
  institution: z.string().min(1),
  location: z.string().min(1),
  duration: z.string().min(1),
  details: z.string().optional(),
});

export const certificationSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().min(1),
  issued: z.string().min(1),
  credentialId: z.string().optional(),
  category: z.enum(['Systems & Languages', 'Backend & Java', 'AI & Agents']),
  featured: z.boolean(),
  credentialUrl: z.string().url().optional(),
});

export const openSourceContributionSchema = z.object({
  repo: z.string().min(1),
  repoUrl: z.string().url(),
  summary: z.string().min(1),
  prCount: z.number().int().positive(),
  prUrls: z.array(z.string().url()).min(1),
});

export const openSourceSnapshotSchema = z.object({
  asOf: z.string().min(1),
  publicRepos: z.number().int().positive(),
  nonForkRepos: z.number().int().positive(),
  forkRepos: z.number().int().nonnegative(),
  externalMergedPrs: z.number().int().nonnegative(),
  externalReposCount: z.number().int().nonnegative(),
  topLanguages: z.array(z.object({ name: z.string().min(1), count: z.number().int().positive() })).min(1),
  contributions: z.array(openSourceContributionSchema),
});

export const writingPostSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  date: z.string().min(1),
  topic: z.enum(['Backend & Java', 'AI & Systems', 'DevOps & Infrastructure', 'Developer Tools', 'Career & Interviews']),
  url: z.string().url(),
  source: z.literal('LinkedIn'),
  tags: z.array(z.string().min(1)).min(1),
});

export const portfolioContentSchema = z.object({
  profile: profileSchema,
  socials: z.array(socialSchema).min(1),
  projects: z.array(projectSchema).min(1),
  capabilities: z.array(capabilityGroupSchema).min(1),
  experience: z.array(experienceSchema).min(1),
  education: z.array(educationSchema).min(1),
  certifications: z.array(certificationSchema).min(1),
  openSource: openSourceSnapshotSchema,
  writing: z.array(writingPostSchema).min(1),
  formspreeEndpoint: z.string().url(),
});

export type Social = z.infer<typeof socialSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type ProjectStatus = z.infer<typeof projectStatusSchema>;
export type CapabilityGroup = z.infer<typeof capabilityGroupSchema>;
export type ExperienceItem = z.infer<typeof experienceSchema>;
export type EducationItem = z.infer<typeof educationSchema>;
export type CertificationItem = z.infer<typeof certificationSchema>;
export type WritingPost = z.infer<typeof writingPostSchema>;
export type PortfolioContent = z.infer<typeof portfolioContentSchema>;
