import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { VdBadge } from '@vadem/ui/badge';
import { VdButton } from '@vadem/ui/button';
import { VdCopyButton } from '@vadem/ui/copy-button';
import {
  VdCard,
  VdCardHeader,
  VdCardTitle,
} from '@vadem/ui/card';
import { VdIcon } from '@vadem/ui/icon';
import { VdSegment, VdSegmented } from '@vadem/ui/segmented';
import { VdStat } from '@vadem/ui/stat';
import {
  VdTimeline,
  VdTimelineItem,
  VdTimelineTime,
  VdTimelineTitle,
} from '@vadem/ui/timeline';
import { PfBrandIcon, brandOf } from './brand-icon';
import { PfCerts } from './certs';
import { PfCvMenu } from './cv-menu';
import { PfLiveDemoEn, PfLiveDemoUk } from './live-demo';
import { PfReveal } from './reveal';
import { PfTechIcon } from './tech-icon';
import { PfTechStack } from './tech-stack';
import { COPY, JOBS, type Lang, PROFILE, PROJECTS, SITE } from './data';

type Theme = 'auto' | 'light' | 'dark';

const langOf = (path: string): Lang => (/^\/uk([/?#]|$)/.test(path) ? 'uk' : 'en');

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: the choice just won't persist */
  }
}

@Component({
  selector: 'pf-root',
  imports: [
    NgTemplateOutlet,
    PfBrandIcon,
    PfCerts,
    PfCvMenu,
    PfLiveDemoEn,
    PfLiveDemoUk,
    PfReveal,
    PfTechIcon,
    PfTechStack,
    VdBadge,
    VdButton,
    VdCopyButton,
    VdCard,
    VdCardHeader,
    VdCardTitle,
    VdIcon,
    VdSegment,
    VdSegmented,
    VdStat,
    VdTimeline,
    VdTimelineItem,
    VdTimelineTime,
    VdTimelineTitle,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly injector = inject(Injector);

  protected readonly profile = PROFILE;
  protected readonly brandOf = brandOf;
  protected readonly projects = PROJECTS;
  protected readonly year = new Date().getFullYear();

  /**
   * The URL decides the language (`/uk` or `/`), so the prerendered HTML and the hydrated app always
   * agree. The visitor's preference is applied before first paint by the redirect in index.html.
   */
  protected readonly lang = signal<Lang>(langOf(this.doc.location?.pathname ?? '/'));
  protected readonly theme = signal<Theme>(this.initialTheme());
  /** Section crossing the upper third of the viewport. */
  private readonly inView = signal<string>('');
  /** Contact is too short to reach that line on tall screens, so the end of the page counts as Contact. */
  private readonly atPageEnd = signal(false);
  /** Section to highlight in the nav; Certifications and Education match no nav item. */
  protected readonly active = computed(() => (this.atPageEnd() ? 'contact' : this.inView()));
  /** The mobile tab bar stays out of the way while the hero (with its own CTAs) is on screen. */
  protected readonly pastHero = computed(() => this.active() !== '' && this.active() !== 'top');
  /** Every job is listed; older ones show only their heading until details are asked for. */
  protected readonly showAllJobs = signal(false);
  protected readonly detailedJobsCount = 3;
  protected readonly sections = [
    { id: 'experience', icon: 'activity' },
    { id: 'projects', icon: 'folder' },
    { id: 'stack', icon: 'layout-dashboard' },
    { id: 'contact', icon: 'mail' },
  ] as const;

  protected readonly t = computed(() => COPY[this.lang()]);
  /** Jobs as render-ready rows, newest first (the data is already in that order). */
  protected readonly jobs = computed(() => {
    const l = this.lang();
    return JOBS.map((j) => ({
      ...j,
      roleText: j.role[l],
      productText: j.product[l],
      periodText: j.period[l],
      points: j.points.map((p) => p[l]),
      datetime: j.from,
    }));
  });

  constructor() {
    // Runs during prerender too, so each language's HTML carries its own head tags.
    effect(() => {
      const l = this.lang();
      const t = COPY[l];
      const url = l === 'uk' ? `${SITE}/uk` : SITE;
      this.doc.documentElement.lang = l;
      this.title.setTitle(t.metaTitle);
      this.meta.updateTag({ name: 'description', content: t.metaDescription });
      this.meta.updateTag({ property: 'og:title', content: t.metaTitle });
      this.meta.updateTag({ property: 'og:description', content: t.metaDescription });
      this.meta.updateTag({ property: 'og:url', content: url });
      this.meta.updateTag({ property: 'og:locale', content: l === 'uk' ? 'uk_UA' : 'en_US' });
      this.meta.updateTag({ property: 'og:image', content: `${SITE}/og-${l}.png` });
      this.meta.updateTag({ property: 'og:image:alt', content: t.ogAlt });
      this.meta.updateTag({ name: 'twitter:title', content: t.metaTitle });
      this.meta.updateTag({ name: 'twitter:image', content: `${SITE}/og-${l}.png` });
      this.setLink('canonical', url);
      this.setLink('alternate', SITE, 'en');
      this.setLink('alternate', `${SITE}/uk`, 'uk');
      this.setLink('alternate', SITE, 'x-default');
    });
    effect(() => {
      const th = this.theme();
      this.doc.documentElement.setAttribute('data-theme', th);
      write('pf-theme', th);
    });
    // Follow the URL, so the browser's Back and Forward buttons switch the language too.
    const navigation = this.router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) this.lang.set(langOf(e.urlAfterRedirects));
    });
    inject(DestroyRef).onDestroy(() => navigation.unsubscribe());
    this.watchSections();
  }

  /** Creates or updates one <link> in <head>, keyed by rel (+ hreflang for alternates). */
  private setLink(rel: string, href: string, hreflang?: string): void {
    const head = this.doc.head;
    const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    let link = head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private watchSections(): void {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) this.inView.set(e.target.id);
        },
        { rootMargin: '-35% 0px -60% 0px' },
      );
      for (const el of this.doc.querySelectorAll('main > section[id]')) io.observe(el);
      const view = this.doc.defaultView;
      const root = this.doc.documentElement;
      const onScroll = () => this.atPageEnd.set(root.scrollTop > 0 && root.scrollTop + root.clientHeight >= root.scrollHeight - 2);
      onScroll();
      view?.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => {
        io.disconnect();
        view?.removeEventListener('scroll', onScroll);
      });
    });
  }

  /** Hiding the details shortens the page above the button, so bring the button back into view. */
  protected toggleJobs(event: Event): void {
    const button = event.currentTarget as HTMLElement;
    this.showAllJobs.update((v) => !v);
    if (this.showAllJobs()) return;
    afterNextRender(
      () => {
        if (button.getBoundingClientRect().top < 0) button.scrollIntoView({ block: 'center', behavior: 'instant' });
      },
      { injector: this.injector },
    );
  }

  protected setLang(v: string | null): void {
    if (v !== 'uk' && v !== 'en') return;
    write('pf-lang', v);
    void this.router.navigateByUrl(v === 'uk' ? '/uk' : '/');
  }

  protected setTheme(v: string | null): void {
    if (v !== 'auto' && v !== 'light' && v !== 'dark') return;
    const reduce = this.doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = this.doc as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !reduce) {
      doc.startViewTransition(() => {
        this.theme.set(v);
        this.doc.documentElement.setAttribute('data-theme', v);
      });
    } else {
      this.theme.set(v);
    }
  }

  /**
   * In-page link with an explicit path: `<base href="/">` would resolve a bare `#id` on /uk to `/#id`
   * and leave the Ukrainian page.
   */
  protected anchor(id: string): string {
    return `${this.lang() === 'uk' ? '/uk' : '/'}#${id}`;
  }

  /** "vadem-quiz.vercel.app" for the browser-frame address bar. */
  protected host(url: string): string {
    return new URL(url).host + new URL(url).pathname.replace(/\/$/, '');
  }

  /** Link target, for links that differ by language. */
  protected url(href: string | Record<Lang, string>): string {
    return typeof href === 'string' ? href : href[this.lang()];
  }

  protected tx<T extends Record<Lang, string>>(v: T): string {
    return v[this.lang()];
  }

  private initialTheme(): Theme {
    const saved = read('pf-theme');
    return saved === 'light' || saved === 'dark' || saved === 'auto' ? saved : 'dark';
  }
}
