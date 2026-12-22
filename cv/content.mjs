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
    product: 'Factory process automation and real-time plant monitoring',
    points: [
      'Designed and built a factory process automation system and a real-time plant monitoring platform driven by PLC sensor data, end to end.',
      'Developed the backend on .NET 10 with PostgreSQL for operational data, TimescaleDB for time-series sensor data, and Redis for caching.',
      'Implemented real-time delivery of sensor readings and live production data to the UI using SignalR.',
      'Built the monitoring frontend in Angular 22 with live dashboards and data-intensive views.',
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
      'Frontend Engineer with 5+ years of commercial experience building complex web applications across CRM, banking, ticketing, sports, and industrial monitoring. Deep expertise in Angular and TypeScript, with a focus on frontend architecture, reusable component systems, state management, complex reactive forms, and real-time, data-intensive UI. Author of an Angular component library published on npm. Comfortable across the stack with .NET and Node.js backends.',
    skills: [
      ['Frontend', 'Angular 12–22, TypeScript, JavaScript (ES6+), RxJS, Signals, NgRx, NGXS, Reactive Forms, Vue.js, Svelte, React'],
      ['UI and styling', 'HTML5, CSS3, SCSS, Angular Material, PrimeNG, Tailwind CSS, Bootstrap, Highcharts, Ionic, Rive, Lottie'],
      ['Architecture', 'Component libraries, design systems, state management, lazy loading, performance, accessibility, real-time UI (SignalR)'],
      ['Testing', 'Jasmine, Karma, Cypress, Playwright, Vitest'],
      ['Tools and delivery', 'Git, GitFlow, CI/CD, Jenkins, GitHub Actions, Docker, Postman, Swagger, Sentry'],
      ['Backend (working knowledge)', '.NET 10, Node.js, Express, PostgreSQL, Redis, TimescaleDB, Supabase'],
      ['AI-assisted engineering', 'Claude, Codex: refactoring, debugging, workflow automation'],
    ],
    jobs: history({
      ostriv: [
        'Built the Angular 22 frontend of a plant monitoring platform: live dashboards and data-intensive views fed by PLC sensor data.',
        'Implemented real-time UI updates from SignalR streams of sensor and live production data.',
        'Developed the supporting backend on .NET 10 with PostgreSQL, TimescaleDB (time-series sensor data), and Redis.',
        'Own the system end to end, from data ingestion to the user interface.',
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
    tagline: '.NET, Angular, TypeScript, PostgreSQL, SignalR',
    summary:
      'Full Stack Engineer with 5+ years of commercial web development experience and a strong Angular and TypeScript foundation. Designed and built a factory process automation and real-time monitoring system on .NET 10 and Angular 22, using PostgreSQL, TimescaleDB, Redis, and SignalR to process and stream PLC sensor data. Previous experience in banking, CRM, and ticketing products, including Node.js/Express backend work, REST API integration, and CI/CD delivery.',
    skills: [
      ['Backend', '.NET 10, C#, REST APIs, SignalR (real-time streaming), Node.js, Express, Supabase Edge Functions'],
      ['Databases', 'PostgreSQL, TimescaleDB (time series), Redis'],
      ['Frontend', 'Angular 12–22, TypeScript, JavaScript (ES6+), RxJS, Signals, NgRx, NGXS, Vue.js, Svelte, React, HTML5, CSS3, SCSS, Tailwind CSS, Angular Material, Highcharts'],
      ['Architecture', 'Real-time data pipelines, industrial/IoT data (PLC sensors), reusable component systems, state management, performance optimization'],
      ['DevOps and tools', 'Docker, Jenkins, GitHub Actions, CI/CD, Git, GitFlow, Postman, Swagger, Sentry'],
      ['Testing', 'Jasmine, Karma, Cypress, Playwright, Vitest, pgTAP'],
      ['AI-assisted engineering', 'Claude, Codex: refactoring, debugging, workflow automation'],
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
    tagline: 'LLM features, AI agents, Angular, TypeScript, .NET',
    summary:
      'Full Stack Engineer with 5+ years of commercial experience who ships LLM features in products and uses AI coding agents in daily work. Built an AI quiz generator that runs across several model providers with schema-bound output, automatic repair of flawed answers, fallbacks, and usage limits. Introduced Claude-assisted workflows to a product team. Strong engineering base: Angular and TypeScript, .NET 10, PostgreSQL, and real-time systems, from banking and CRM to factory monitoring.',
    skills: [
      ['LLM integration', 'Gemini, OpenAI, Anthropic, Groq, and OpenRouter APIs; prompt design, structured output (JSON Schema, tool use), output validation, provider fallback, rate limits and quotas'],
      ['AI-assisted engineering', 'Claude Code, Codex, project rules (CLAUDE.md, AGENTS.md), reusable agent skills, refactoring, debugging, workflow automation'],
      ['Backend and data', '.NET 10, C#, REST APIs, SignalR, Node.js, Express, Supabase Edge Functions, PostgreSQL, TimescaleDB, Redis'],
      ['Frontend', 'Angular 12–22, TypeScript, RxJS, Signals, NgRx, NGXS, Svelte, Vue.js, React, SCSS, design systems'],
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
        'Developed the .NET 10 backend with PostgreSQL, TimescaleDB, and Redis, and streamed live sensor data to an Angular 22 frontend over SignalR.',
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
