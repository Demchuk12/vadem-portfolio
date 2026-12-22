import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { COPY, JOBS, PROJECTS } from './data';

const publicFile = (p: string) => resolve(process.cwd(), 'public', p);

describe('content data', () => {
  it('has the same copy keys in both languages', () => {
    expect(Object.keys(COPY.en).sort()).toEqual(Object.keys(COPY.uk).sort());
  });

  it('gives every job text in both languages, newest first', () => {
    for (const job of JOBS) {
      for (const l10n of [job.role, job.product, job.period, ...job.points]) {
        expect(l10n.uk.trim()).not.toBe('');
        expect(l10n.en.trim()).not.toBe('');
      }
    }
    const starts = JOBS.map((j) => j.from);
    expect([...starts].sort().reverse()).toEqual(starts);
  });

  it('gives every project three features and https links', () => {
    for (const p of PROJECTS) {
      expect(p.features).toHaveLength(3);
      expect(p.links.flatMap((l) => (typeof l.href === 'string' ? [l.href] : [l.href.uk, l.href.en])).every((h) => h.startsWith('https://'))).toBe(true);
      expect(p.links.filter((l) => l.primary)).toHaveLength(1);
    }
  });

  it('ships the desktop and optional phone screenshots in both sizes', () => {
    for (const { image, mobile } of PROJECTS) {
      for (const file of [image.uk, image.en]) {
        expect(existsSync(publicFile(file))).toBe(true);
        expect(existsSync(publicFile(file.replace('.webp', '-640.webp')))).toBe(true);
      }
      for (const file of mobile ? [mobile.uk, mobile.en] : []) {
        expect(existsSync(publicFile(file))).toBe(true);
        expect(existsSync(publicFile(file.replace('.webp', '-390.webp')))).toBe(true);
      }
    }
  });

  it('ships a share card for each language', () => {
    for (const lang of ['en', 'uk']) expect(existsSync(publicFile(`og-${lang}.png`))).toBe(true);
  });

  it('ships every CV file', () => {
    expect(existsSync(publicFile('Vasyl_Demchuk_Frontend_Engineer_CV.pdf'))).toBe(true);
    expect(existsSync(publicFile('Vasyl_Demchuk_Full_Stack_Engineer_CV.pdf'))).toBe(true);
    expect(existsSync(publicFile('Vasyl_Demchuk_AI_Native_Fullstack_Engineer_CV.pdf'))).toBe(true);
  });

  it('gives an end date to every job except the current one', () => {
    for (const job of JOBS) expect(Boolean(job.to), job.company).toBe(!job.current);
  });
});
