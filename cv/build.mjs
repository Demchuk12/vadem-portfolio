/**
 * Prints the CVs from content.mjs to public/*.pdf with a local Chrome.
 * Usage: npm run cv   (set CHROME to the browser's path if it is not found)
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { CVS, EDUCATION, LANGUAGES, PERSON } from './content.mjs';

const root = resolve(import.meta.dirname, '..');
// Static weights: Chrome embeds a variable font as Type 3 outlines, which some CV parsers read badly.
const fontFace = (weight) =>
  `@font-face { font-family: Manrope; font-weight: ${weight}; src: url('${pathToFileURL(join(root, `cv/fonts/manrope-latin-${weight}.woff2`))}'); }`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const link = (label, href) => `<a href="${esc(href)}">${esc(label)}</a>`;
const list = (points = []) => (points.length ? `<ul>${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : '');
const section = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`;

const job = (j) => `<article>
  <header><h3>${esc(j.role)} <span>| ${esc(j.company)}</span></h3><time>${esc(j.period)}</time></header>
  <p class="sub">${esc(j.product)}</p>${list(j.points)}</article>`;

const project = (p) => `<article>
  <header><h3>${esc(p.name)} <span>| ${link(p.url.replace('https://', '').replace('www.', ''), p.url)}</span>${p.source ? ` <span>| ${link('GitHub', p.source)}</span>` : ''}</h3><em>${esc(p.stack)}</em></header>
  <p>${esc(p.text)}</p>${list(p.points)}</article>`;

const certificates = (rows) =>
  section('Certifications', rows.map(([issuer, names]) => `<p><b>${esc(issuer)}:</b> ${esc(names)} (Sep 2026)</p>`).join(''));

function page(cv) {
  const projects = section(cv.projectsTitle ?? 'Personal projects', cv.projects.map(project).join(''));
  const work = section('Work experience', cv.jobs.map(job).join(''));
  const certs = certificates(cv.certificates);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${esc(PERSON.name)} - ${esc(cv.role)} CV</title>
<style>
  ${fontFace(400)}
  ${fontFace(700)}
  @page { size: A4; margin: 13mm 15mm 14mm;
    @bottom-left { content: '${esc(PERSON.name)} | ${esc(cv.role)}'; font: 7pt Manrope; color: #5b6b63; }
    @bottom-right { content: counter(page) ' / ' counter(pages); font: 7pt Manrope; color: #5b6b63; } }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font: 8.8pt/1.42 Manrope, sans-serif; color: #1c2521; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 22pt; line-height: 1.1; letter-spacing: -0.02em; }
  .role { margin-top: 1mm; font-size: 11pt; font-weight: 700; color: #0b6b47; }
  .role span { font-weight: 400; color: #3d4a44; }
  .contacts { margin-top: 1.5mm; font-size: 8.3pt; color: #3d4a44; }
  .contacts a { color: #0b6b47; }
  section { margin-top: 4mm; }
  h2 { margin-bottom: 1.6mm; padding-bottom: 0.8mm; border-bottom: 0.3mm solid #b9d6c9; font-size: 10pt; color: #0b6b47; break-after: avoid; }
  article { margin-top: 2.4mm; break-inside: avoid; }
  h2 + article { margin-top: 0; }
  article header { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
  h3 { font-size: 9.4pt; }
  h3 span { color: #0b6b47; }
  time, em { flex: none; font-size: 8pt; font-style: normal; color: #5b6b63; }
  .sub { color: #5b6b63; font-size: 8.3pt; }
  ul { margin-top: 0.6mm; padding-left: 4mm; }
  li { margin-top: 0.5mm; }
  li::marker { color: #0b6b47; }
  section > p + p { margin-top: 0.7mm; }
</style></head><body>
<header><h1>${esc(PERSON.name)}</h1>
  <p class="role">${esc(cv.role)} <span>| ${esc(cv.tagline)}</span></p>
  <p class="contacts">${esc(PERSON.place)} | ${link(PERSON.email, `mailto:${PERSON.email}`)} | ${esc(PERSON.phone)}<br>
  ${PERSON.links.map(([label, href]) => link(label, href)).join(' | ')}</p></header>
<main>
${section('Professional summary', `<p>${esc(cv.summary)}</p>`)}
${section('Technical skills', cv.skills.map(([name, items]) => `<p><b>${esc(name)}:</b> ${esc(items)}</p>`).join(''))}
${cv.certificatesFirst ? certs : ''}
${cv.projectsFirst ? projects + work : work + projects}
${cv.certificatesFirst ? '' : certs}
${section('Education', `<p><b>${esc(EDUCATION.school)}</b><br>${esc(EDUCATION.degrees)}</p>`)}
${section('Languages', `<p>${esc(LANGUAGES)}</p>`)}
</main></body></html>`;
}

const chrome =
  process.env.CHROME ??
  { darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe' }[process.platform] ??
  'google-chrome';
const tmp = mkdtempSync(join(tmpdir(), 'cv-'));
try {
  for (const cv of CVS) {
    const html = join(tmp, `${cv.file}.html`);
    const pdf = join(root, 'public', `${cv.file}.pdf`);
    writeFileSync(html, page(cv));
    execFileSync(chrome, ['--headless', '--no-pdf-header-footer', '--allow-file-access-from-files', `--user-data-dir=${join(tmp, 'profile')}`, ...(process.env.CHROME_FLAGS?.split(' ') ?? []), `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: 'pipe' });
    console.log(pdf);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
