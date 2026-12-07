import { describe, it, expect } from 'vitest';
import { PROFILE, PROJECTS } from './profile';

describe('Portfolio Profile & Projects Integrity', () => {
  it('contains 11 unique projects with 10 live URLs matching PROFILE metrics', () => {
    expect(PROJECTS.length).toBe(11);
    const ids = new Set(PROJECTS.map((p) => p.id));
    expect(ids.size).toBe(PROJECTS.length);

    const liveProjects = PROJECTS.filter((p) => Boolean(p.liveUrl));
    expect(liveProjects.length).toBe(10);

    const shippedMetric = PROFILE.metrics.find((m) => m.label.includes('Shipped Apps'));
    expect(shippedMetric?.value).toBe(String(PROJECTS.length));
    expect(shippedMetric?.detail).toContain(String(liveProjects.length));
  });

  it('includes Lamdaa, Wan2GP live URL, and ClaimAI Public Demo Google Sheets', () => {
    const lamdaa = PROJECTS.find((p) => p.id === 'lamdaa');
    expect(lamdaa).toBeDefined();
    expect(lamdaa?.liveUrl).toBe('https://lamdaa.org');
    expect(lamdaa?.repoUrl).toBeUndefined();

    const wan2gp = PROJECTS.find((p) => p.id === 'wan2gp-studio');
    expect(wan2gp?.liveUrl).toBe('https://wan2gp-studio.avivashke95.workers.dev');

    const claimai = PROJECTS.find((p) => p.id === 'claimai-control-center');
    expect(claimai?.sheetUrl).toContain('1jrDxpp_TwxEx4VMlJVOLBabBkp6gLxIvKNJzavgW_i4');
    expect(claimai?.productSheetUrl).toContain('1nQZqduIYNY9CVsEvK1_JPztl445plljGeJi3S1A3JoQ');
  });

  it('ensures every project has HTTPS URLs and documented engineering standards', () => {
    for (const p of PROJECTS) {
      if (p.liveUrl) expect(p.liveUrl).toMatch(/^https:\/\//);
      if (p.repoUrl) expect(p.repoUrl).toMatch(/^https:\/\/github\.com\/avivashke\//);
      if (p.sheetUrl) expect(p.sheetUrl).toMatch(/^https:\/\/docs\.google\.com\/spreadsheets\/d\//);
      if (p.productSheetUrl) expect(p.productSheetUrl).toMatch(/^https:\/\/docs\.google\.com\/spreadsheets\/d\//);
      expect(Array.isArray(p.standards)).toBe(true);
      expect((p.standards || []).length).toBeGreaterThan(0);
    }
  });
});
