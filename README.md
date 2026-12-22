# Vadem Portfolio

Personal site of **Vasyl Demchuk**, Frontend / Full Stack Engineer (Angular, TypeScript, .NET,
PostgreSQL, SignalR). Built with Angular 22 and my own component library,
[`@vadem/ui`](https://www.npmjs.com/package/@vadem/ui).

**Live:** [vadem-portfolio.vercel.app](https://vadem-portfolio.vercel.app) · [українською](https://vadem-portfolio.vercel.app/uk)

![Social card](public/og-en.png)

## What's inside

- **Two prerendered languages.** `/` (English) and `/uk` (Ukrainian) are static HTML built by
  `@angular/ssr` (`outputMode: static`), then hydrated. A tiny inline script picks the visitor's
  language and theme before first paint, so there is no flash and no layout shift.
- **Live hero demo.** A small plant-monitor panel built from `@vadem/ui` charts and stats, fed by a
  simulated stream through signals. It pauses when off screen or in a background tab.
- **Tech stack** as short text rows; products carry one-color logos from [Simple Icons](https://simpleicons.org) (CC0),
  tree-shaken to the icons in use.
- **Project case studies** with browser and phone mockups, WebP screenshots with `srcset`.
- **Certifications strip**: scroll-snap, arrow buttons, keyboard and swipe; nothing auto-plays.
- **Measured in production** (Pixel 7, slow 4G, 4× CPU throttling): FCP 0.3–0.6 s, LCP 1.0–1.9 s,
  CLS ≤ 0.006, ~310 KB transferred.
- **Accessibility**: axe-clean (WCAG 2.2 AA) in dark and light themes, keyboard navigation,
  skip link, `prefers-reduced-motion` respected everywhere.

## Stack

Angular 22 (standalone, signals, OnPush, zoneless), `@angular/ssr` static prerender,
`@vadem/ui`, plain CSS on Vadem design tokens, Vitest, ESLint, GitHub Actions, Vercel.

## Structure

```text
src/app/
├── app.*              page shell: hero, experience, projects, education, contact
├── data.ts            all content (EN + UK): profile, jobs, projects, copy
├── stack.ts           tech stack data (logos, icons, images)
├── tech-stack.*       the stack as text rows by area
├── live-demo.ts       hero "line monitor" (simulated data)
├── certs.*            certifications strip
├── cv-menu.ts         one trigger, three CVs: Frontend, Full Stack, AI Native Fullstack
├── brand-icon.ts      GitHub / LinkedIn / Telegram / npm marks
└── reveal.ts          scroll-reveal directive (one shared IntersectionObserver)
```

## Scripts

```sh
npm ci
npm start       # dev server, http://localhost:4200
npm run lint
npm test        # Vitest: content integrity, utilities, page rendering
npm run build   # prerenders / and /uk into dist/portfolio/browser
```

CV text lives in `cv/content.mjs`; `npm run cv` prints the PDFs into `public/` and needs Chrome
(set `CHROME` to its path if it is not found). `npm run og` renders the share cards the same way.

Content changes go to `src/app/data.ts`; tests check that both languages stay in sync and that
every screenshot and CV file referenced there exists.
