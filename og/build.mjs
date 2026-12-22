/**
 * Renders the share cards to public/og-<lang>.png (1200×630) with a local Chrome.
 * Usage: npm run og   (set CHROME to the browser's path if it is not found)
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const asset = (path) => pathToFileURL(join(root, path)).href;
const font = (subset) => asset(`node_modules/@vadem/ui/fonts/manrope/manrope-${subset}.woff2`);

const CARDS = {
  en: {
    title: 'Frontend / Full Stack Engineer',
    text: 'Angular applications for business and real‑time factory monitoring. Author of @vadem/ui.',
    status: 'Open to work',
    metric: 'Temperature',
    value: '75.6 °C',
  },
  uk: {
    title: 'Frontend / Full Stack інженер',
    text: 'Застосунки на Angular для бізнесу й моніторингу виробництва в реальному часі. Автор @vadem/ui.',
    status: 'Відкритий до пропозицій',
    metric: 'Температура',
    value: '75,6 °C',
  },
};

// The line of the site's hero monitor, as fixed points so that every build gives the same picture.
const LINE = [8, 22, 48, 40, 38, 52, 52, 60, 46, 84, 92, 96, 88, 118, 114, 130, 112, 108, 124, 134, 132, 132, 150, 134, 124, 142];
const points = LINE.map((y, i) => `${(i * 380) / (LINE.length - 1)},${180 - y}`).join(' ');

const page = (lang, c) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
  @font-face { font-family: Manrope; font-weight: 200 800; src: url('${font('latin')}'); unicode-range: U+0000-00FF, U+2000-206F, U+2212; }
  @font-face { font-family: Manrope; font-weight: 200 800; src: url('${font('cyrillic')}'); unicode-range: U+0400-045F, U+0490-0491; }
  * { box-sizing: border-box; margin: 0; }
  body { inline-size: 1200px; block-size: 630px; overflow: hidden; padding: 72px; background: #0c110e; color: #f1f4f2;
    font: 500 28px/1.45 Manrope; display: grid; grid-template-columns: 1fr 428px; gap: 56px; align-items: center; }
  .mark { display: block; inline-size: 72px; margin-block-end: 40px; }
  h1 { white-space: nowrap; font-size: 76px; font-weight: 700; line-height: 1.02; letter-spacing: -0.03em; }
  h2 { margin-block: 18px 26px; font-size: 32px; font-weight: 500; line-height: 1.25; color: #7fcf9f; }
  p { color: #b3bbb6; }
  .status { display: flex; align-items: center; gap: 12px; margin-block-start: 30px; font-size: 24px; color: #f1f4f2; }
  .status::before { content: ''; inline-size: 14px; block-size: 14px; border-radius: 4px; background: #539f68; }
  .monitor { padding: 24px; border: 1px solid #2d3531; border-radius: 20px; background: #161c18; }
  .monitor small { display: block; font-size: 22px; color: #b3bbb6; }
  .monitor strong { display: block; margin-block-end: 20px; font-size: 52px; line-height: 1.2; letter-spacing: -0.02em; }
  svg { display: block; inline-size: 100%; }
</style><body>
  <main>
    <img class="mark" src="${asset('public/brand/vadem-mark-dark.svg')}" alt="">
    <h1>Vasyl Demchuk</h1><h2>${c.title}</h2><p>${c.text}</p>
    <div class="status">${c.status}</div>
  </main>
  <div class="monitor"><small>${c.metric}</small><strong>${c.value}</strong>
    <svg viewBox="0 0 380 190" fill="none">
      <path d="M0 60H380M0 120H380M0 180H380" stroke="#2d3531" stroke-dasharray="2 6"/>
      <polygon points="0,180 ${points} 380,180" fill="#539f68" fill-opacity="0.16"/>
      <polyline points="${points}" stroke="#539f68" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>
  </div>
</body></html>`;

const chrome =
  process.env.CHROME ??
  { darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe' }[process.platform] ??
  'google-chrome';
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
try {
  for (const [lang, card] of Object.entries(CARDS)) {
    const html = join(tmp, `${lang}.html`);
    const png = join(root, 'public', `og-${lang}.png`);
    writeFileSync(html, page(lang, card));
    execFileSync(chrome, ['--headless', '--hide-scrollbars', '--window-size=1200,630', '--allow-file-access-from-files', `--user-data-dir=${join(tmp, 'profile')}`, ...(process.env.CHROME_FLAGS?.split(' ') ?? []), `--screenshot=${png}`, pathToFileURL(html).href], { stdio: 'pipe' });
    console.log(png);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
