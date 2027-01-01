import type { VdIconName } from '@vadem/ui/icon';
import {
  type SimpleIcon,
  siAngular, siClaude, siCss, siCypress, siDjango, siDocker, siDotnet, siExpress, siGit, siGooglegemini,
  siGithubactions, siHtml5, siIonic, siJasmine, siJavascript, siMaterialdesign, siNestjs, siNgrx, siNodedotjs,
  siPostgresql, siPostman, siPrisma, siPython, siReact, siRedis, siSass, siSentry, siSupabase, siSvelte,
  siOpenapiinitiative, siSwagger, siTailwindcss, siTelegram, siTimescale, siTypescript, siVercel, siVuedotjs,
} from 'simple-icons';
import type { L10n } from './data';

/** One technology: a Simple Icons mark, a local image, or a Vadem icon. */
export interface Tech {
  name: string;
  logo?: SimpleIcon;
  icon?: VdIconName;
  image?: string;
  /** Headline stack from the CV title. */
  core?: boolean;
}

export interface TechGroup {
  id: string;
  label: L10n;
  hint: L10n;
  items: Tech[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'frontend',
    label: { uk: 'Frontend', en: 'Frontend' },
    hint: { uk: 'Angular 12–22 у продакшені з 2020 року', en: 'Angular 12–22 in production since 2020' },
    items: [
      { name: 'Angular', logo: siAngular, core: true },
      { name: 'TypeScript', logo: siTypescript, core: true },
      { name: 'RxJS', image: '/tech/rxjs.svg' },
      { name: 'Signals', icon: 'activity' },
      { name: 'NgRx', logo: siNgrx },
      { name: 'NgRx Signals', logo: siNgrx },
      { name: 'NGXS', image: '/tech/ngxs.png' },
      { name: 'JavaScript', logo: siJavascript },
      { name: 'Vue.js', logo: siVuedotjs },
      { name: 'Svelte', logo: siSvelte },
      { name: 'React', logo: siReact },
      { name: 'Angular Material', logo: siMaterialdesign },
      { name: 'Highcharts', image: '/tech/highcharts.svg' },
      { name: 'Ionic', logo: siIonic },
      { name: 'Tailwind CSS', logo: siTailwindcss },
      { name: 'SCSS', logo: siSass },
      { name: 'HTML5', logo: siHtml5 },
      { name: 'CSS', logo: siCss },
    ],
  },
  {
    id: 'backend',
    label: { uk: 'Backend і дані', en: 'Backend & data' },
    hint: { uk: 'Real-time потоки і часові ряди', en: 'Real-time streams and time series' },
    items: [
      { name: '.NET 10', logo: siDotnet, core: true },
      { name: 'EF Core', logo: siDotnet },
      { name: 'C#', image: '/tech/csharp.svg' },
      { name: 'SignalR', image: '/tech/signalr.svg', core: true },
      { name: 'PostgreSQL', logo: siPostgresql, core: true },
      { name: 'TimescaleDB', logo: siTimescale },
      { name: 'Redis', logo: siRedis },
      { name: 'Node.js', logo: siNodedotjs },
      { name: 'Express', logo: siExpress },
      { name: 'NestJS', logo: siNestjs },
      { name: 'Python', logo: siPython },
      { name: 'Django', logo: siDjango },
      { name: 'Prisma', logo: siPrisma },
      { name: 'Supabase', logo: siSupabase },
      { name: 'REST APIs', icon: 'globe' },
      { name: 'OpenAPI', logo: siOpenapiinitiative },
      { name: 'Telegram Bot API', logo: siTelegram },
    ],
  },
  {
    id: 'arch',
    label: { uk: 'Архітектура', en: 'Architecture' },
    hint: { uk: 'Як я будую системи', en: 'How I build systems' },
    items: [
      { name: 'Real-time pipelines', icon: 'activity' },
      { name: 'IoT / PLC data', icon: 'monitor' },
      { name: 'Component systems', icon: 'layout-dashboard' },
      { name: 'State management', icon: 'git-branch' },
      { name: 'Design systems', icon: 'star' },
      { name: 'Modular monolith', icon: 'layout-dashboard' },
      { name: 'RBAC / ownership scope', icon: 'shield' },
      { name: 'Workflow automation', icon: 'git-branch' },
    ],
  },
  {
    id: 'tools',
    label: { uk: 'Інструменти й тести', en: 'Tools & testing' },
    hint: { uk: 'Доставка й якість', en: 'Delivery and quality' },
    items: [
      { name: 'Git', logo: siGit },
      { name: 'GitHub Actions', logo: siGithubactions },
      { name: 'Vercel', logo: siVercel },
      { name: 'Docker', logo: siDocker },
      { name: 'Jenkins', image: '/tech/jenkins.svg' },
      { name: 'Postman', logo: siPostman },
      { name: 'Swagger', logo: siSwagger },
      { name: 'Sentry', logo: siSentry },
      { name: 'Jasmine', logo: siJasmine },
      { name: 'Karma', image: '/tech/karma.svg' },
      { name: 'Cypress', logo: siCypress },
      { name: 'Playwright', image: '/tech/playwright.svg' },
      { name: 'xUnit', icon: 'check-circle' },
      { name: 'API contract testing', icon: 'check-circle' },
    ],
  },
  {
    id: 'ai',
    label: { uk: 'AI у розробці', en: 'AI-assisted' },
    hint: { uk: 'У щоденній роботі та в продуктах', en: 'In daily work and in products' },
    items: [
      { name: 'Claude', logo: siClaude },
      { name: 'Codex', image: '/tech/codex.svg' },
      { name: 'Gemini API', logo: siGooglegemini },
      { name: 'Google AI Studio', image: '/tech/google-ai-studio.svg' },
    ],
  },
];

/** Relative luminance of a #rrggbb brand color (WCAG formula). */
export function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
