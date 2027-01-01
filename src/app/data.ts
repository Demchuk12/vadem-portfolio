export type Lang = 'uk' | 'en';
export type L10n = Record<Lang, string>;

export interface Job {
  company: string;
  role: L10n;
  product: L10n;
  from: string; // ISO yyyy-mm
  /** Absent while the job is current. */
  to?: string;
  period: L10n;
  stack: string[];
  points: L10n[];
  current?: boolean;
}

export interface Project {
  id: string;
  name: L10n;
  /** Screenshots in public/projects, one per language: `<id>[-en].webp` (1280×800) and `<id>[-en]-640.webp`. */
  image: L10n;
  /** Optional phone screenshot: `<id>[-en]-mobile.webp` (780×1328) and `<id>[-en]-mobile-390.webp`. */
  mobile?: L10n;
  /** Shown above the name. */
  tagline: L10n;
  /** One or two sentences: what it is and who it is for. */
  summary: L10n;
  /** Three key facts, shown as a checklist. */
  features: L10n[];
  stack: string[];
  /** `href` is per language where the target site has a page for each. */
  links: { label: L10n; href: string | L10n; primary?: boolean }[];
}

/** Production origin, for canonical / hreflang / Open Graph URLs. */
export const SITE = 'https://vadem-portfolio.vercel.app';

export const PROFILE = {
  name: 'Vasyl Demchuk',
  email: 'vasyldemchuk1@gmail.com',
  telegram: 'https://t.me/inseyul',
  github: 'https://github.com/Demchuk12',
  linkedin: 'https://www.linkedin.com/in/vasyl-demchuk-152148255/',
  source: 'https://github.com/Demchuk12/vadem-portfolio',
  title: {
    uk: 'Frontend / Full Stack інженер',
    en: 'Frontend / Full Stack Engineer',
  } satisfies L10n,
};

export const JOBS: Job[] = [
  {
    company: 'Molochnyi Ostriv',
    role: { uk: 'Full Stack Engineer (контракт)', en: 'Full Stack Engineer (Contract)' },
    product: {
      uk: 'Автоматизація заводу; платформа HR і CRM',
      en: 'Factory automation; HR and CRM platform',
    },
    from: '2026-07',
    period: { uk: 'лип 2026 – зараз', en: 'Jul 2026 – Present' },
    stack: ['Angular 22', '.NET 10', 'Django', 'PostgreSQL', 'TimescaleDB', 'Redis', 'SignalR', 'Celery', 'AI agents'],
    current: true,
    points: [
      {
        uk: 'Веду два продукти від початку до кінця: автоматизацію й моніторинг заводу в реальному часі на даних PLC-сенсорів та внутрішню платформу HR і CRM.',
        en: 'Lead two products end to end: factory automation with real-time monitoring driven by PLC sensor data, and an internal HR and CRM platform.',
      },
      {
        uk: 'Завод: бекенд на .NET 10 з PostgreSQL, TimescaleDB і Redis, живі дані через SignalR у фронтенд на Angular 22.',
        en: 'Factory: .NET 10 backend with PostgreSQL, TimescaleDB, and Redis, streaming live data over SignalR to an Angular 22 frontend.',
      },
      {
        uk: 'HR і CRM: Angular 22 та Django з Celery. Правила автоматизації, вебхуки, власні функції в ізольованому середовищі, спільне редагування документів.',
        en: 'HR and CRM: Angular 22 and Django with Celery. Automation rules, webhooks, sandboxed custom functions, and document co-editing.',
      },
      {
        uk: 'Працюю з AI як оркестратор: ділю роботу між субагентами, кожен робить свою частину, а зміни проходять рев’ю й тести перед релізом.',
        en: 'Use AI as an orchestrator: work is split between subagents that each do their own part, and changes are reviewed and tested before release.',
      },
    ],
  },
  {
    company: 'Binotel',
    role: { uk: 'Frontend Engineer', en: 'Frontend Engineer' },
    product: { uk: 'smartCRM', en: 'smartCRM' },
    from: '2025-12', to: '2026-05',
    period: { uk: 'гру 2025 – трав 2026', en: 'Dec 2025 – May 2026' },
    stack: ['Angular 20', 'NgRx 19', 'Signals', 'RxJS', 'Highcharts', 'Sentry'],
    points: [
      {
        uk: 'Багаторазові Angular 20 компоненти та складні реактивні форми для CRM-процесів.',
        en: 'Reusable Angular 20 components and complex reactive forms for data-driven CRM workflows.',
      },
      {
        uk: 'Покращив продуктивність рендерингу та потоків стану; Sentry для діагностики на проді.',
        en: 'Improved rendering and state-flow performance; used Sentry for production diagnostics.',
      },
      {
        uk: 'Впровадив робочі процеси з Claude та ділився практиками AI-розробки з командою.',
        en: 'Introduced Claude-assisted workflows and shared practical AI engineering techniques with the team.',
      },
    ],
  },
  {
    company: 'Polytech Software',
    role: { uk: 'Frontend Engineer', en: 'Frontend Engineer' },
    product: { uk: 'Інтерактивні спортивні продукти', en: 'Interactive sports products' },
    from: '2025-05', to: '2025-12',
    period: { uk: 'трав 2025 – гру 2025', en: 'May 2025 – Dec 2025' },
    stack: ['Angular 19', 'NGXS', 'RxJS', 'SCSS'],
    points: [
      {
        uk: 'Адаптивні mobile-first інтерфейси на Angular 19 з TypeScript, RxJS, NGXS.',
        en: 'Reusable, responsive Angular 19 interfaces and mobile-first product flows with RxJS and NGXS.',
      },
      {
        uk: 'Lazy loading та оптимізація реактивних потоків даних; CI/CD, архітектурні рішення, code review.',
        en: 'Lazy loading and optimized reactive data flows; CI/CD delivery, architecture decisions and code reviews.',
      },
    ],
  },
  {
    company: 'Concert.ua',
    role: { uk: 'Frontend Engineer', en: 'Frontend Engineer' },
    product: { uk: 'Квиткова платформа', en: 'Ticketing platform' },
    from: '2024-05', to: '2025-03',
    period: { uk: 'трав 2024 – бер 2025', en: 'May 2024 – Mar 2025' },
    stack: ['Angular 16', 'NgRx', 'RxJS', 'TypeScript'],
    points: [
      {
        uk: 'Складні таблиці, багатокрокові форми й продуктові флоу, інтегровані з бекенд API.',
        en: 'Complex data tables, multi-step forms and product workflows integrated with backend APIs.',
      },
      {
        uk: 'Рефакторинг спільної UI-архітектури й бібліотек: задокументоване покращення продуктивності та підтримуваності на 20%.',
        en: 'Refactored shared UI architecture and libraries, contributing to a documented 20% improvement in performance and maintainability.',
      },
    ],
  },
  {
    company: 'PrivatBank',
    role: { uk: 'Frontend Engineer', en: 'Frontend Engineer' },
    product: { uk: 'Банківські продукти', en: 'Banking products' },
    from: '2021-10', to: '2024-04',
    period: { uk: 'жов 2021 – квіт 2024', en: 'Oct 2021 – Apr 2024' },
    stack: ['Angular 15', 'Node.js', 'Express', 'React', 'Jenkins', 'Docker'],
    points: [
      {
        uk: 'Захищені адаптивні форми та інтерфейси з великими обсягами даних на Angular 15.',
        en: 'Secure, responsive forms and data-intensive interfaces with Angular 15.',
      },
      {
        uk: 'Задачі на Node.js/Express бекенді, React де потрібно; Jenkins, Docker, Postman, Swagger, юніт-тести на Karma та Jasmine.',
        en: 'Node.js/Express backend tasks, React where required; delivery via Jenkins and Docker, Postman and Swagger, Karma and Jasmine unit tests.',
      },
    ],
  },
  {
    company: 'AzSoft Rocks',
    role: { uk: 'Frontend Developer', en: 'Frontend Developer' },
    product: { uk: 'Веб-застосунки', en: 'Web applications' },
    from: '2020-09', to: '2021-09',
    period: { uk: 'вер 2020 – вер 2021', en: 'Sep 2020 – Sep 2021' },
    stack: ['Angular 12', 'NGXS', 'Cypress', 'Bootstrap'],
    points: [
      {
        uk: 'Багаторазові фічі на Angular 12, інтеграція REST API, автотести на Karma, Jasmine та Cypress.',
        en: 'Reusable Angular 12 features, REST API integration, regression safety with Karma, Jasmine and Cypress.',
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'vadem-ui',
    image: { uk: 'projects/vadem-ui.webp', en: 'projects/vadem-ui-en.webp' },
    mobile: { uk: 'projects/vadem-ui-mobile.webp', en: 'projects/vadem-ui-en-mobile.webp' },
    name: { uk: 'Vadem UI', en: 'Vadem UI' },
    tagline: { uk: 'Власна Angular UI-бібліотека', en: 'My own Angular UI library' },
    summary: {
      uk: 'Моя Angular UI-бібліотека, опублікована в npm як @vadem/ui. На ній зроблено цей сайт, Vadem CRM, Vadem Quiz і Копійчину.',
      en: 'My Angular UI library, published on npm as @vadem/ui. This site, Vadem CRM, Vadem Quiz and Kopiychyna are built with it.',
    },
    features: [
      { uk: '70+ компонентів на signals і OnPush', en: '70+ components built on signals and OnPush' },
      { uk: 'Темна й світла теми на дизайн-токенах', en: 'Dark and light themes from design tokens' },
      { uk: 'Доступність за WAI-ARIA, клавіатура, українська й англійська', en: 'WAI-ARIA accessibility, keyboard support, English and Ukrainian' },
    ],
    stack: ['Angular 22', 'TypeScript', 'CSS tokens', 'Playwright', 'npm'],
    links: [
      {
        label: { uk: 'Сайт бібліотеки', en: 'Library site' },
        href: { uk: 'https://demchuk12.github.io/vadem-ui-angular/uk/', en: 'https://demchuk12.github.io/vadem-ui-angular/' },
        primary: true,
      },
      { label: { uk: 'npm', en: 'npm' }, href: 'https://www.npmjs.com/package/@vadem/ui' },
      { label: { uk: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Demchuk12/vadem-ui-angular' },
    ],
  },
  {
    id: 'vadem-crm',
    image: { uk: 'projects/vadem-crm.webp', en: 'projects/vadem-crm-en.webp' },
    mobile: { uk: 'projects/vadem-crm-mobile.webp', en: 'projects/vadem-crm-en-mobile.webp' },
    name: { uk: 'Vadem CRM', en: 'Vadem CRM' },
    tagline: { uk: 'CRM для управління продажами', en: 'Sales management CRM' },
    summary: {
      uk: 'Власний CRM-проєкт на Angular і .NET: угоди, ліди, контакти, задачі та аналітика продажів. Публічне інтерактивне демо працює на вигаданих даних прямо у браузері, без реєстрації.',
      en: 'A personal CRM project built with Angular and .NET: deals, leads, contacts, tasks, and sales analytics. The public interactive demo runs entirely in your browser with fictional data and no sign-up.',
    },
    features: [
      { uk: 'Kanban-воронка угод, ліди та каталог клієнтів', en: 'Kanban deal pipeline, leads, and customer directory' },
      { uk: 'Задачі, звіти, аналітика та CSV-імпорт', en: 'Tasks, reports, analytics, and CSV import' },
      { uk: 'Адаптивний UI на @vadem/ui, дві мови й теми', en: 'Responsive @vadem/ui interface, two languages and themes' },
    ],
    stack: ['Angular 22', '@vadem/ui', 'NgRx Signals', 'TypeScript', '.NET 10', 'EF Core', 'PostgreSQL', 'OpenAPI', 'Playwright'],
    links: [
      {
        label: { uk: 'Спробувати демо', en: 'Try the demo' },
        href: { uk: 'https://vadem-crm-demo.vercel.app/?lang=uk', en: 'https://vadem-crm-demo.vercel.app/?lang=en' },
        primary: true,
      },
    ],
  },
  {
    id: 'vadem-quiz',
    image: { uk: 'projects/vadem-quiz.webp', en: 'projects/vadem-quiz-en.webp' },
    mobile: { uk: 'projects/vadem-quiz-mobile.webp', en: 'projects/vadem-quiz-en-mobile.webp' },
    name: { uk: 'Vadem Quiz', en: 'Vadem Quiz' },
    tagline: { uk: 'Живий квіз для друзів з AI-генерацією', en: 'Live quiz board game with AI generation' },
    summary: {
      uk: 'Квіз-гра для компанії друзів: ведучий запускає питання, гравці тиснуть кнопку з телефонів, а табло транслюється в Discord.',
      en: 'A quiz board game for friends: the host opens a question, players buzz in from their phones, and the board goes to a Discord stream.',
    },
    features: [
      { uk: 'AI пише раунди за темою, редагує питання й підбирає фото з Wikipedia', en: 'AI writes rounds from a topic, edits questions and picks photos from Wikipedia' },
      { uk: 'Gemini безкоштовно або свій ключ: ChatGPT, Claude, Groq, Mistral, OpenRouter', en: 'Gemini for free or your own key: ChatGPT, Claude, Groq, Mistral, OpenRouter' },
      { uk: 'Кнопка «хто перший» у реальному часі на Supabase Realtime', en: 'First-press-wins buzzer in real time on Supabase Realtime' },
    ],
    stack: ['Angular 22', '@vadem/ui', 'Supabase', 'Edge Functions', 'LLM APIs', 'Realtime', 'PWA'],
    links: [
      { label: { uk: 'Спробувати демо', en: 'Try the demo' }, href: 'https://vadem-quiz.vercel.app', primary: true },
      { label: { uk: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Demchuk12/vadem-quiz' },
    ],
  },
  {
    id: 'tourist-report',
    image: { uk: 'projects/tourist-report.webp', en: 'projects/tourist-report-en.webp' },
    mobile: { uk: 'projects/tourist-report-mobile.webp', en: 'projects/tourist-report-en-mobile.webp' },
    name: { uk: 'Tourist Report', en: 'Tourist Report' },
    tagline: { uk: 'Звітність для керівників туристичних груп', en: 'Reporting for tour group leaders' },
    summary: {
      uk: 'Робочий інструмент для керівників туристичних груп: тури, туристи й екскурсії, готові до звітності.',
      en: 'A working tool for tour group leaders: tours, tourists and excursions, ready for reporting.',
    },
    features: [
      { uk: 'Календар турів і глобальний пошук (Ctrl+K)', en: 'Tour calendar and global search (Ctrl+K)' },
      { uk: 'Підсумки за кожним туром і звіт у PDF для друку', en: 'Per-tour totals and a printable PDF report' },
      { uk: 'Працює офлайн: IndexedDB і PWA, українська й англійська', en: 'Works offline: IndexedDB and PWA, English and Ukrainian' },
    ],
    stack: ['SvelteKit 5', 'TypeScript', 'IndexedDB', 'Paraglide', 'PWA'],
    links: [
      { label: { uk: 'Спробувати демо', en: 'Try the demo' }, href: 'https://tourist-report.vercel.app', primary: true },
      { label: { uk: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Demchuk12/tourist-report' },
    ],
  },
  {
    id: 'kopiychyna',
    image: { uk: 'projects/kopiychyna.webp', en: 'projects/kopiychyna-en.webp' },
    mobile: { uk: 'projects/kopiychyna-mobile.webp', en: 'projects/kopiychyna-en-mobile.webp' },
    name: { uk: 'Копійчина', en: 'Kopiychyna' },
    tagline: { uk: 'Сімейний бюджет за методом конвертів', en: 'Envelope budgeting for a household' },
    summary: {
      uk: 'Сімейний бюджет на двох за методом конвертів. Розподіляйте дохід між витратами й заощадженнями та стежте за спільним бюджетом.',
      en: 'An envelope budgeting app for two. Allocate income to spending and savings, and keep track of a shared household budget.',
    },
    features: [
      { uk: 'Витрати одразу оновлюють залишок у відповідному конверті', en: 'Expenses update the balance of the corresponding envelope' },
      { uk: 'Зміни синхронізуються в реальному часі для обох учасників', en: 'Changes sync in real time for both people' },
      {
        uk: 'Поради щодо бюджету й застосунок, який можна встановити на телефон або комп’ютер',
        en: 'Budget insights and an app you can install on a phone or computer',
      },
    ],
    stack: ['Angular 22', '@vadem/ui', 'Supabase', 'PostgreSQL', 'Playwright', 'PWA'],
    links: [
      { label: { uk: 'Спробувати демо', en: 'Try the demo' }, href: 'https://kopiychyna.vercel.app', primary: true },
      { label: { uk: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Demchuk12/kopiychyna' },
    ],
  },
];

export const COPY = {
  uk: {
    navLabel: 'Розділи сторінки',
    metaTitle: 'Vasyl Demchuk — Frontend / Full Stack інженер',
    ogAlt: 'Vasyl Demchuk, Frontend / Full Stack інженер. Автор @vadem/ui',
    metaDescription: 'Vasyl Demchuk, Frontend / Full Stack інженер: Angular, TypeScript, .NET, PostgreSQL, SignalR. Досвід, проєкти та CV.',
    nav: { about: 'Про мене', stack: 'Стек', experience: 'Досвід', projects: 'Проєкти', contact: 'Контакти' },
    hero: {
      eyebrow: 'Відкритий до пропозицій',
      facts: ['Україна', 'Віддалено', 'UTC+2', 'Англійська: B2', 'Магістр, кібербезпека'],
      lead: 'Розробляю застосунки на Angular для бізнесу й моніторингу виробництва в реальному часі. Веду два продукти: автоматизацію заводу та HR/CRM-платформу. Автор @vadem/ui, бібліотеки компонентів, на якій побудовано цей сайт.',
      cta: 'Написати мені',
    },
    stats: [
      { label: 'Років досвіду', value: '5+', caption: 'комерційна розробка' },
      { label: 'Компаній', value: '6', caption: 'банк, CRM, квитки, спорт, завод' },
      { label: 'Версії Angular', value: '12–22', caption: 'у продакшені' },
    ],
    stackTitle: 'Технологічний стек',
    stackLead: 'Щоденні інструменти й ті, якими впевнено користуюся за потреби.',
    expTitle: 'Досвід',
    expLead: 'Від новіших до старіших позицій.',
    expLabel: 'Історія роботи',
    now: 'Зараз',
    showMore: 'Деталі попередніх позицій',
    showLess: 'Згорнути деталі',
    projTitle: 'Пет-проєкти',
    projLead: 'Те, що я будую для себе й друзів.',
    shotAlt: (name: string) => `Скріншот ${name}`,
    eduTitle: 'Освіта і мови',
    edu: 'Тернопільський національний технічний університет імені Івана Пулюя',
    degrees: ['Магістр, Кібербезпека', 'Бакалавр, Інформатика', 'Молодший спеціаліст, Інформатика'],
    langsTitle: 'Мови',
    langs: [
      { name: 'Українська', level: 'Вільно' },
      { name: 'Англійська', level: 'B2' },
    ],
    contactTitle: 'Давайте працювати разом',
    copyEmail: 'Скопіювати email',
    copied: 'Скопійовано',
    copying: 'Копіюю…',
    copyError: 'Спробуйте ще',
    copyErrorMsg: 'Не вдалося скопіювати. Виділіть адресу й скопіюйте вручну.',
    contactLead: 'Розглядаю full-time, контракт / B2B (ФОП) і part-time. Пишіть на пошту або в Telegram.',
    builtWith: 'Зроблено на Angular 22 і @vadem/ui',
    source: 'Код сайту',
    theme: 'Тема',
    themes: { auto: 'Авто', light: 'Світла', dark: 'Темна' },
    lang: 'Мова',
    skip: 'Перейти до змісту',
  },
  en: {
    navLabel: 'Page sections',
    metaTitle: 'Vasyl Demchuk — Frontend / Full Stack Engineer',
    ogAlt: 'Vasyl Demchuk, Frontend / Full Stack Engineer. Author of @vadem/ui',
    metaDescription: 'Vasyl Demchuk, Frontend / Full Stack Engineer: Angular, TypeScript, .NET, PostgreSQL, SignalR. Experience, side projects and CV.',
    nav: { about: 'About', stack: 'Stack', experience: 'Experience', projects: 'Projects', contact: 'Contact' },
    hero: {
      eyebrow: 'Open to work',
      facts: ['Ukraine', 'Remote', 'UTC+2', 'English: B2', "Master's, Cyber Security"],
      lead: 'I build Angular applications for business and real-time factory monitoring. I lead two products: factory automation and an HR/CRM platform. I also wrote @vadem/ui, the component library behind this site.',
      cta: 'Get in touch',
    },
    stats: [
      { label: 'Years of experience', value: '5+', caption: 'commercial development' },
      { label: 'Companies', value: '6', caption: 'banking, CRM, ticketing, sports, industrial' },
      { label: 'Angular versions', value: '12–22', caption: 'in production' },
    ],
    stackTitle: 'Tech stack',
    stackLead: 'What I work with every day, and what I am comfortable with when needed.',
    expTitle: 'Experience',
    expLead: 'Most recent first.',
    expLabel: 'Work history',
    now: 'Current',
    showMore: 'Details of earlier roles',
    showLess: 'Hide details',
    projTitle: 'Side projects',
    projLead: 'Things I build for myself and friends.',
    shotAlt: (name: string) => `${name} screenshot`,
    eduTitle: 'Education & languages',
    edu: 'Ternopil Ivan Puluj National Technical University',
    degrees: ["Master's, Cyber Security", "Bachelor's, Computer Science", 'Junior Specialist, Computer Science'],
    langsTitle: 'Languages',
    langs: [
      { name: 'Ukrainian', level: 'Fluent' },
      { name: 'English', level: 'B2' },
    ],
    contactTitle: "Let's work together",
    copyEmail: 'Copy email',
    copied: 'Copied',
    copying: 'Copying…',
    copyError: 'Try again',
    copyErrorMsg: 'Could not copy. Select the address and copy it manually.',
    contactLead: 'Open to full-time, contract / B2B and part-time roles. Reach me by email or Telegram.',
    builtWith: 'Built with Angular 22 and @vadem/ui',
    source: 'Source code',
    theme: 'Theme',
    themes: { auto: 'Auto', light: 'Light', dark: 'Dark' },
    lang: 'Language',
    skip: 'Skip to content',
  },
} as const;
