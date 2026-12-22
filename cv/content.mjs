/**
 * Text of the CVs. `build.mjs` turns each entry of CVS into public/<file>.pdf.
 * Work history that all CVs share lives in JOBS; a CV can replace the bullets of any job.
 */

export const PERSON = {
  name: 'Vasyl Demchuk',
  place: 'Ukraine / Remote',
  email: 'vasyldemchuk1@gmail.com',
  phone: '+380 99 100 24 09',
  links: [
    ['vadem-portfolio.vercel.app', 'https://vadem-portfolio.vercel.app'],
    ['github.com/Demchuk12', 'https://github.com/Demchuk12'],
    ['LinkedIn', 'https://www.linkedin.com/in/vasyl-demchuk-152148255/'],
    ['Telegram: @inseyul', 'https://t.me/inseyul'],
  ],
};

const JOBS = {
  ostriv: {
    role: 'Full Stack Engineer (Contract)',
    company: 'Molochnyi Ostriv',
    period: 'Jul 2026 – Present',
    product: 'Factory automation and monitoring; HR and CRM platform',
    points: [
      'Lead two products end to end: a factory automation and real-time monitoring platform driven by PLC sensor data, and an internal HR and CRM platform.',
      'Developed the factory backend on .NET 10 with PostgreSQL, TimescaleDB for time-series sensor data, and Redis, and streamed live data to an Angular 22 frontend over SignalR.',
      'Reduced database load from live monitoring by replacing per-sensor polling with batched requests served from memory.',
      'Develop the HR and CRM platform with Angular 22 (SSR) and a Django API with Celery: no-code automation rules, webhooks, sandboxed custom functions, audit log, and document co-editing with version history.',
      'Orchestrate AI agents (Claude, Codex, Gemini): each subagent gets its own part of the work, and changes are reviewed and tested before release.',
    ],
  },
  binotel: {
    role: 'Frontend Engineer',
    company: 'Binotel',
    period: 'Dec 2025 – May 2026',
    product: 'smartCRM',
    points: [
      'Built reusable Angular 20 components and complex reactive forms for data-driven CRM workflows.',
      'Used RxJS, Signals-based UI state, NgRx 19, Angular Material, Highcharts, Ionic, and SCSS across complex interactive interfaces.',
      'Improved rendering and state-flow performance and used Sentry for production diagnostics.',
      'Introduced Claude-assisted development workflows and shared practical AI engineering techniques with teammates.',
    ],
  },
  polytech: {
    role: 'Frontend Engineer',
    company: 'Polytech Software',
    period: 'May 2025 – Dec 2025',
    product: 'Interactive sports products',
    points: [
      'Developed reusable, responsive Angular 19 interfaces and mobile-first product flows with TypeScript, RxJS, NGXS, and SCSS.',
      'Introduced lazy loading and optimized reactive data flows to improve loading behavior and runtime responsiveness.',
      'Supported CI/CD delivery and participated in architecture decisions and code reviews.',
    ],
  },
  concert: {
    role: 'Frontend Engineer',
    company: 'Concert.ua',
    period: 'May 2024 – Mar 2025',
    product: 'Ticketing platform',
    points: [
      'Delivered complex data tables, multi-step forms, and product workflows with Angular 16, TypeScript, RxJS, and NgRx, integrated with backend APIs.',
      'Refactored shared UI architecture and reusable libraries, contributing to a documented 20% improvement in performance and maintainability.',
      'Collaborated with backend, QA, design, and product teams.',
    ],
  },
  privat: {
    role: 'Frontend Engineer',
    company: 'PrivatBank',
    period: 'Oct 2021 – Apr 2024',
    product: 'Banking products',
    points: [
      'Built secure, responsive forms and data-intensive interfaces with Angular 15, TypeScript, RxJS, Angular Material, and SCSS.',
      'Contributed to Node.js/Express backend tasks and worked with React where required by the product.',
      'Added unit-test coverage with Karma and Jasmine and supported delivery through Jenkins, Docker, Postman, and Swagger.',
    ],
  },
  azsoft: {
    role: 'Frontend Developer',
    company: 'AzSoft Rocks',
    period: 'Sep 2020 – Sep 2021',
    product: 'Web applications',
    points: [
      'Implemented reusable Angular 12 features with TypeScript, RxJS, NGXS, Bootstrap, and SCSS.',
      'Integrated REST APIs and supported regression safety with Karma, Jasmine, and Cypress automated tests.',
    ],
  },
};

/** The full history, newest first; `changes` replaces the bullets of single jobs. */
const history = (changes = {}) =>
  Object.entries(JOBS).map(([id, job]) => ({ ...job, points: changes[id] ?? job.points }));

const UI = {
  name: 'Vadem UI',
  url: 'https://www.npmjs.com/package/@vadem/ui',
  stack: 'Angular 22, TypeScript, Playwright',
};
const QUIZ = {
  name: 'Vadem Quiz',
  url: 'https://vadem-quiz.vercel.app',
  stack: 'Angular 22, Supabase, PostgreSQL, LLM APIs',
};
const KOPIYCHYNA = {
  name: 'Kopiychyna',
  url: 'https://kopiychyna.vercel.app',
  stack: 'Angular 22, Supabase, PostgreSQL',
};
const TOURIST = {
  name: 'Tourist Report',
  url: 'https://tourist-report.vercel.app',
  stack: 'SvelteKit 5, TypeScript, IndexedDB',
};

const CERTIFICATES = [
  ['Hugging Face', 'AI Agents Fundamentals'],
  [
    'Anthropic, Claude Academy',
    'Model Context Protocol: Advanced topics; Introduction to Model Context Protocol; Claude Code in action; Claude 101',
  ],
];

export const CVS = [
  {
    file: 'Vasyl_Demchuk_Frontend_Engineer_CV',
    role: 'Frontend Engineer',
    tagline: 'Angular, TypeScript, RxJS, NgRx, Signals',
    summary:
      'Frontend Engineer with 5+ years of commercial experience building complex web applications across CRM, banking, ticketing, sports, and industrial monitoring. Deep expertise in Angular and TypeScript, with a focus on frontend architecture, reusable component systems, state management, complex reactive forms, and real-time, data-intensive UI. Author of an Angular component library published on npm. Comfortable across the stack with .NET, Django, and Node.js backends.',
    skills: [
      ['Frontend', 'Angular 12–22, TypeScript, JavaScript (ES6+), RxJS, Signals, NgRx (Store, SignalStore), NGXS, Reactive Forms, Vue.js, Svelte, React'],
      ['UI and styling', 'HTML5, CSS3, SCSS, Angular Material, PrimeNG, Tailwind CSS, Bootstrap, Highcharts, Ionic, Rive, Lottie'],
      ['Architecture', 'Component libraries, design systems, state management, lazy loading, performance, accessibility, real-time UI (SignalR)'],
      ['Testing', 'Vitest, Angular Testing Library, Playwright, Cypress, Jasmine, Karma'],
      ['Tools and delivery', 'Git, GitFlow, CI/CD, Jenkins, GitHub Actions, Docker, Postman, Swagger, Sentry'],
      ['Backend (working knowledge)', '.NET 10, Django, Node.js, Express, PostgreSQL, Redis, TimescaleDB, Supabase'],
      ['AI-assisted engineering', 'Claude, Codex, Gemini: agent orchestration, code review, refactoring, debugging'],
    ],
    jobs: history({
      ostriv: [
        'Lead two Angular 22 products: a factory automation and real-time monitoring platform driven by PLC sensor data, and an internal HR and CRM platform with SSR.',
        'Built live dashboards, process editors, and data-intensive views on Signals and NgRx SignalStore, with real-time updates over SignalR.',
        'Built a shared component library on Angular Aria and CDK with light and dark themes, used by both products.',
        'Covered key flows with Vitest, Angular Testing Library, and Playwright, and enforced module boundaries with ESLint.',
        'Develop the supporting .NET 10 and Django backends, and orchestrate AI agents that each handle their own part of the work.',
      ],
      polytech: [
        ...JOBS.polytech.points.slice(0, 2),
        'Integrated Rive and Lottie animations and supported CI/CD delivery for interactive experiences.',
        'Participated in architecture decisions, reusable component development, and code reviews.',
      ],
      concert: [
        ...JOBS.concert.points.slice(0, 2),
        'Improved state-management patterns and predictable data flows across data-intensive interfaces.',
        'Developed components reused across several product areas together with backend, QA, design, and product teams.',
      ],
    }),
    projects: [
      { ...UI, text: 'Angular component library published on npm as @vadem/ui: 70+ components on signals and OnPush, design tokens with dark and light themes, WAI-ARIA keyboard support, axe and visual regression checks in CI.' },
      { ...QUIZ, text: 'Real-time quiz game: a host runs it, players buzz in from their phones, and a clean screen goes to a Discord stream. Feature-Sliced Design, installable PWA, multi-browser Playwright tests.' },
      { ...KOPIYCHYNA, text: 'Envelope budgeting app for two people with changes synced in real time.' },
      { ...TOURIST, text: 'Offline-first PWA for tour group leaders: tours, tourists, excursions, and printable reports.' },
    ],
    certificates: CERTIFICATES,
  },
  {
    file: 'Vasyl_Demchuk_Full_Stack_Engineer_CV',
    role: 'Full Stack Engineer',
    tagline: '.NET, Django, Angular, TypeScript, PostgreSQL',
    summary:
      'Full Stack Engineer with 5+ years of commercial web development experience and a strong Angular and TypeScript foundation. Currently leads two products: a factory automation and real-time monitoring platform on .NET 10 and Angular 22 that processes and streams PLC sensor data, and an HR and CRM platform on Django and Angular 22. Previous experience in banking, CRM, and ticketing products, including Node.js/Express backend work, REST API integration, and CI/CD delivery.',
    skills: [
      ['Backend', '.NET 10, C#, Entity Framework Core, Python, Django, Celery, REST APIs, webhooks, SignalR (real-time streaming), Node.js, Express, Supabase Edge Functions'],
      ['Databases', 'PostgreSQL, TimescaleDB (time series), Redis'],
      ['Frontend', 'Angular 12–22, TypeScript, JavaScript (ES6+), RxJS, Signals, NgRx, NGXS, Vue.js, Svelte, React, HTML5, CSS3, SCSS, Tailwind CSS, Angular Material, Highcharts'],
      ['Architecture', 'Real-time data pipelines, industrial/IoT data (PLC sensors), reusable component systems, state management, performance optimization'],
      ['DevOps and tools', 'Docker, Jenkins, GitHub Actions, CI/CD, Git, GitFlow, Postman, Swagger, Sentry'],
      ['Testing', 'Vitest, Playwright, Cypress, Jasmine, Karma, pgTAP'],
      ['AI-assisted engineering', 'Claude, Codex, Gemini: agent orchestration, code review, refactoring, debugging'],
    ],
    jobs: history(),
    projects: [
      { ...QUIZ, text: 'Real-time quiz game with all rules in PostgreSQL functions covered by pgTAP tests, a race-safe "first press wins" buzzer decided by one atomic update, and an Edge Function that writes quiz rounds with LLMs.' },
      { ...KOPIYCHYNA, text: 'Envelope budgeting app for two people with changes synced in real time.' },
      { ...UI, text: 'Angular component library published on npm as @vadem/ui: 70+ accessible components on signals, used in my portfolio site and Vadem Quiz.' },
      { ...TOURIST, text: 'Offline-first PWA for tour group leaders: tours, tourists, excursions, and printable reports.' },
    ],
    certificates: CERTIFICATES,
  },
  {
    file: 'Vasyl_Demchuk_AI_Native_Fullstack_Engineer_CV',
    role: 'AI Native Fullstack Engineer',
    tagline: 'AI agent orchestration, LLM features, Angular, .NET, Django',
    summary:
      'Full Stack Engineer with 5+ years of commercial experience who builds software by orchestrating AI agents. Leads two commercial products this way: AI plans and coordinates, subagents each do their own part, and nothing ships without review, tests, and human approval. Also builds LLM features, including a quiz generator that works across several model providers. Strong engineering base: Angular, TypeScript, .NET 10, Django, PostgreSQL, and real-time systems.',
    skills: [
      ['AI agent orchestration', 'Claude Code, Codex, Gemini; task decomposition, subagents with separate roles, contract-first briefs, agent code review, project rules (CLAUDE.md, AGENTS.md), reusable agent skills'],
      ['LLM integration', 'Gemini, OpenAI, Anthropic, Groq, and OpenRouter APIs; prompt design, structured output (JSON Schema, tool use), output validation, provider fallback, rate limits and quotas'],
      ['Backend and data', '.NET 10, C#, Python, Django, Celery, REST APIs, SignalR, Node.js, Express, Supabase Edge Functions, PostgreSQL, TimescaleDB, Redis'],
      ['Frontend', 'Angular 12–22, TypeScript, RxJS, Signals, NgRx, SignalStore, NGXS, Svelte, Vue.js, React, SCSS, design systems'],
      ['Quality and delivery', 'Playwright, Vitest, Jasmine, Karma, Cypress, pgTAP, GitHub Actions, Jenkins, Docker, Sentry'],
    ],
    projectsTitle: 'AI projects',
    projectsFirst: true,
    projects: [
      {
        ...QUIZ,
        source: 'https://github.com/Demchuk12/vadem-quiz',
        text: 'Real-time quiz game where AI writes whole rounds from a topic and edits questions by instruction.',
        points: [
          'Put every model behind one provider interface with an adapter per API format; "auto" mode moves to the next provider when one fails or runs out of quota.',
          'Bound replies to JSON Schema or a forced tool call, then checked them in code for repeats and for questions that give away their answer. Only flawed questions go back to the model.',
          'Kept the app\'s provider keys out of the client: calls run in a Supabase Edge Function with daily limits; hosts can use their own key, which is never stored or logged on the server.',
          'Kept a person in control: AI output lands in an editable draft with undo, and photos come from Wikipedia under free licences instead of generated images.',
        ],
      },
      {
        ...UI,
        source: 'https://github.com/Demchuk12/vadem-ui-angular',
        text: 'Angular component library published on npm as @vadem/ui, developed with AI agents under strict engineering control.',
        points: [
          'Set up shared rules for Claude Code and Codex plus task-specific agent skills for new components, specs, tokens, accessibility checks, and design review.',
          'Backed agent work with automated gates in CI: lint, unit tests, axe and keyboard tests, visual regression, and package checks.',
        ],
      },
    ],
    jobs: history({
      ostriv: [
        JOBS.ostriv.points[0],
        'Use AI as an orchestrator: a lead agent plans the work, fixes the API contract, and reviews, while subagents build the backend and frontend from separate briefs with strict limits.',
        'Set the quality gate for agent code: review, automated tests, mutation checks, migrations run both ways, and live checks in the browser. Production releases need human approval.',
        'Keep plans, decisions, and architecture rules in the repositories so every agent works from the same context.',
        'Shipped this way on .NET 10, TimescaleDB, SignalR, and Angular 22 for the factory, and on Django, Celery, and Angular 22 for HR and CRM: automation rules, webhooks, sandboxed functions, and document co-editing.',
      ],
      binotel: [
        JOBS.binotel.points[3],
        'Built reusable Angular 20 components and complex reactive forms for data-driven CRM workflows with NgRx 19 and Signals.',
        JOBS.binotel.points[2],
      ],
      polytech: JOBS.polytech.points.slice(0, 2),
      concert: JOBS.concert.points.slice(0, 2),
      privat: JOBS.privat.points.slice(0, 2),
      azsoft: ['Implemented reusable Angular 12 features, integrated REST APIs, and covered them with Karma, Jasmine, and Cypress tests.'],
    }),
    certificates: CERTIFICATES,
    certificatesFirst: true,
  },
];

export const EDUCATION = {
  school: 'Ternopil Ivan Puluj National Technical University',
  degrees: "Master's in Cyber Security, Bachelor's in Computer Science, Junior Specialist in Computer Science",
};
export const LANGUAGES = 'Ukrainian: Fluent | English: Intermediate+';
