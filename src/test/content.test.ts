import { describe, expect, it } from 'vitest';
import { archiveProjects, content, flagshipProjects, getProjectBySlug } from '@/data/content';
import { portfolioContentSchema } from '@/data/schema';

describe('canonical portfolio content', () => {
  it('validates against the strict Zod schema', () => {
    const parsed = portfolioContentSchema.safeParse(content);
    expect(parsed.success).toBe(true);
  });

  it('contains all 4 verified flagship case studies with unique slugs', () => {
    expect(flagshipProjects.map((p) => p.slug)).toEqual([
      'omawall',
      'career-scout-mcp',
      'reelforge',
      'brain-mcp',
    ]);
    const slugs = new Set(content.projects.map((p) => p.slug));
    expect(slugs.size).toBe(content.projects.length);
  });

  it('preserves all 9 original plus 7 verified additional archive projects', () => {
    expect(archiveProjects).toHaveLength(16);
    const daily = getProjectBySlug('daily-diary-ai');
    const library = getProjectBySlug('library-management-system');
    const prBot = getProjectBySlug('pr-review-bot');

    expect(daily?.github).toBe('https://github.com/yash1648/Daily-Dairy-AI');
    expect(library?.github).toBe('https://github.com/yash1648/LibraryManagementSystem-Hibernate');
    expect(prBot?.language).toBe('Java');
    expect(getProjectBySlug('microdocs-ai')?.github).toBe('https://github.com/yash1648/MicroDocsAI');
    expect(getProjectBySlug('certichain')?.live).toBe('https://certichain-alpha.vercel.app');
    expect(getProjectBySlug('ollama-rust')?.language).toBe('Rust');
  });

  it('includes verified GitHub open-source snapshot and X handle', () => {
    expect(content.profile.x).toBe('https://x.com/GrimRustDev');
    expect(content.openSource.publicRepos).toBe(63);
    expect(content.openSource.externalMergedPrs).toBe(6);
    expect(content.openSource.contributions).toHaveLength(3);
  });

  it('preserves all 16 external LinkedIn technical posts', () => {
    expect(content.writing).toHaveLength(16);
    for (const post of content.writing) {
      expect(post.source).toBe('LinkedIn');
      expect(post.url).toMatch(/^https:\/\/www\.linkedin\.com\//);
    }
  });

  it('reconciles education, certifications and avoids exposing personal phone numbers', () => {
    expect(content.education).toHaveLength(2);
    expect(content.education[0].duration).toBe('2025 – Present');
    expect(content.certifications).toHaveLength(3);
    const serialized = JSON.stringify(content);
    expect(serialized).not.toContain('8793741648');
  });

  it('links every capability group evidence slug to an existing project', () => {
    for (const group of content.capabilities) {
      expect(group.evidenceSlugs.length).toBeGreaterThan(0);
      for (const slug of group.evidenceSlugs) {
        expect(getProjectBySlug(slug)).toBeDefined();
      }
    }
  });
});
