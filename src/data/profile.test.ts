import { describe, it, expect } from 'vitest';
import { EARLIER_EXPERIENCE, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from './profile';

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

  it('aligns profile, experience, education, and skills with Cv_December', () => {
    expect(PROFILE.headline).toContain('Product Operations & Growth Lead');
    expect(PROFILE.linkedin).toBe('https://www.linkedin.com/in/aviv-ashkenazi-615661246');
    expect(EXPERIENCE[0].company).toBe('ClaimAI');
    expect(EXPERIENCE[0].role).toContain('Assistant to the CEO');
    expect(EXPERIENCE[0].note).toContain('salaried');
    expect(EARLIER_EXPERIENCE.length).toBe(3);
    expect(PROFILE.education.length).toBe(4);
    expect(PROFILE.education.some((e) => e.title.includes('Matriculation (Bagrut) with Extended Music Track'))).toBe(true);

    const allSkills = SKILL_GROUPS.flatMap((g) => g.categories.flatMap((c) => c.items));
    expect(allSkills.some((s) => /HubSpot|Monday\.com|Respond\.io/i.test(s))).toBe(false);
  });

  it('documents Four Beat Association marketing/vocational scope and Pisga Cyber / VoiceSpin chronology', () => {
    const pisga = EXPERIENCE.find((e) => e.company === 'Pisga Cyber');
    const voicespin = EXPERIENCE.find((e) => e.company === 'VoiceSpin');
    const fourBeat = EXPERIENCE.find((e) => e.company === 'Four Beat Association');

    expect(pisga?.note).toContain('Started prior to VoiceSpin');
    expect(voicespin?.note).toContain('8 months');
    expect(voicespin?.note).toContain('concurrent with Pisga Cyber');

    expect(fourBeat?.role).toContain('Marketing');
    expect(fourBeat?.role).toContain('Vocational');
    expect(fourBeat?.note).toContain('6 months');
    expect(fourBeat?.note).toContain('prior to Pisga Cyber & VoiceSpin');

    const fourBeatText = `${fourBeat?.summary} ${(fourBeat?.bullets || []).map((b) => `${b.label} ${b.detail}`).join(' ')}`;
    expect(fourBeatText).toContain('graphic design');
    expect(fourBeatText).toContain('adults on the autism spectrum');
    expect(fourBeatText).toContain('logistics');
    expect(fourBeatText).toContain('marketing');
    expect(fourBeatText).toContain('product sales');
  });
});
