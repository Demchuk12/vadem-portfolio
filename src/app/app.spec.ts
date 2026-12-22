import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  async function render() {
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the English page at /', async () => {
    const el = await render();
    expect(el.querySelector('.hero__role')?.textContent?.trim()).toBe('Frontend / Full Stack Engineer');
    expect(el.querySelector('h1')?.textContent).toContain('Vasyl Demchuk');
  });

  it('lists every role and shows the details of older ones on request', async () => {
    const el = await render();
    expect(el.querySelectorAll('.vd-timeline-item')).toHaveLength(6);
    expect(el.querySelector('.jobs')?.textContent).toContain('PrivatBank');
    expect(el.querySelectorAll('.jobs .points')).toHaveLength(3);
    const more = el.querySelector<HTMLButtonElement>('.more button')!;
    expect(more.getAttribute('aria-expanded')).toBe('false');
    more.click();
    TestBed.tick();
    expect(el.querySelectorAll('.jobs .points')).toHaveLength(6);
    expect(more.getAttribute('aria-expanded')).toBe('true');
  });

  it('offers every CV and every contact channel', async () => {
    const el = await render();
    const hrefs = [...el.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('Vasyl_Demchuk_Frontend_Engineer_CV.pdf');
    expect(hrefs).toContain('Vasyl_Demchuk_Full_Stack_Engineer_CV.pdf');
    expect(hrefs).toContain('Vasyl_Demchuk_AI_Native_Fullstack_Engineer_CV.pdf');
    expect(hrefs).toContain('mailto:vasyldemchuk1@gmail.com');
    expect(hrefs).toContain('https://t.me/inseyul');
  });

  it('keeps in-page links on the current language page and follows the URL back', async () => {
    const el = await render();
    const router = TestBed.inject(Router);
    const navLinks = () => [...el.querySelectorAll('.nav a')].map((a) => a.getAttribute('href'));
    const settle = async (url: string) => {
      await router.navigateByUrl(url);
      TestBed.tick();
    };

    await settle('/uk');
    expect(navLinks()).toEqual(['/uk#experience', '/uk#projects', '/uk#stack', '/uk#contact']);
    expect(el.querySelector('.skip')?.getAttribute('href')).toBe('/uk#main');
    expect(document.documentElement.lang).toBe('uk');

    await settle('/');
    expect(navLinks()).toEqual(['/#experience', '/#projects', '/#stack', '/#contact']);
    expect(document.documentElement.lang).toBe('en');
  });

  it('orders the page sections like the navigation, projects before the stack', async () => {
    const el = await render();
    const ids = [...el.querySelectorAll('main > section[id]')].map((s) => s.id).filter((id) => id !== 'top');
    expect(ids).toEqual(['experience', 'projects', 'stack', 'certs', 'education', 'contact']);
  });

  it('links to the library site in the page language', async () => {
    const el = await render();
    const library = () => el.querySelector<HTMLAnchorElement>('#projects .case__links a')?.href;
    expect(library()).toBe('https://demchuk12.github.io/vadem-ui-angular/');
    await TestBed.inject(Router).navigateByUrl('/uk');
    TestBed.tick();
    expect(library()).toBe('https://demchuk12.github.io/vadem-ui-angular/uk/');
  });

  it('pauses and resumes the hero monitor', async () => {
    const el = await render();
    const button = el.querySelector<HTMLButtonElement>('.demo__state button')!;
    expect(button.textContent?.trim()).toBe('Pause');
    button.click();
    TestBed.tick();
    expect(button.textContent?.trim()).toBe('Resume');
  });

  it('gives products a logo and leaves concepts as text', async () => {
    const el = await render();
    const withLogo = [...el.querySelectorAll('.tech')].filter((t) => t.querySelector('pf-tech-icon')).map((t) => t.textContent?.trim());
    expect(el.querySelectorAll('.tech--core pf-tech-icon')).toHaveLength(5);
    expect(withLogo).toContain('RxJS');
    expect(withLogo).not.toContain('REST APIs');
    expect(withLogo).not.toContain('IoT / PLC data');
  });
});
