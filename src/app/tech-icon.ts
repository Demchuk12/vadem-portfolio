import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { VdIcon } from '@vadem/ui/icon';
import { siBootstrap, siNpm } from 'simple-icons';
import { TECH_GROUPS, type Tech } from './stack';

const TECH_BY_NAME = new Map<string, Omit<Tech, 'name'>>([
  ...TECH_GROUPS.flatMap(({ items }) => items.map((tech) => [tech.name, tech] as const)),
  ['Bootstrap', { logo: siBootstrap }],
  ['npm', { logo: siNpm }],
  ['LLM', { image: '/tech/llm.svg' }],
  ['AI', { image: '/tech/llm.svg' }],
  ['Edge Functions', { icon: 'rocket' }],
  ['Realtime', { icon: 'activity' }],
  ['PWA', { icon: 'monitor' }],
  ['IndexedDB', { icon: 'folder' }],
  ['Paraglide', { icon: 'globe' }],
]);

const ALIASES: Readonly<Record<string, string>> = {
  '.NET': '.NET 10',
  'CSS tokens': 'CSS',
  'Claude Code': 'Claude',
  'Claude MCP': 'Claude',
  'LLM APIs': 'LLM',
  SvelteKit: 'Svelte',
};

@Component({
  selector: 'pf-tech-icon',
  imports: [VdIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    @if (name() === '@vadem/ui') {
      <img class="logo--dark" src="/brand/vadem-mark-dark.svg" alt="" width="14" height="14" />
      <img class="logo--light" src="/brand/vadem-mark-light.svg" alt="" width="14" height="14" />
    } @else if (visual(); as tech) {
      @if (tech.logo) {
        <svg viewBox="0 0 24 24" focusable="false"><path [attr.d]="tech.logo.path" /></svg>
      } @else if (tech.image) {
        <img [src]="tech.image" alt="" width="14" height="14" />
      } @else if (tech.icon) {
        <vd-icon [name]="tech.icon" />
      }
    }
  `,
  styles: `
    :host { display: inline-flex; flex: none; align-items: center; }
    :host(:empty) { display: none; }
    svg, img, vd-icon { inline-size: var(--pf-tech-icon-size, 0.875rem); block-size: var(--pf-tech-icon-size, 0.875rem); }
    svg { fill: currentColor; }
    img { object-fit: contain; }
  `,
})
export class PfTechIcon {
  readonly name = input.required<string>();

  protected readonly visual = computed(() => {
    const name = this.name();
    const base = name.replace(/ \d+(?:\.\d+)*$/, '');
    return TECH_BY_NAME.get(name) ?? TECH_BY_NAME.get(ALIASES[base] ?? base);
  });
}
