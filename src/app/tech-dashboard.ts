import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { VdBadge } from '@vadem/ui/badge';
import { VdButton } from '@vadem/ui/button';
import { VdCard } from '@vadem/ui/card';
import { VdIcon } from '@vadem/ui/icon';
import type { Lang } from './data';
import { PfTechIcon } from './tech-icon';
import { PfReveal } from './reveal';
import { TECH_GROUPS, luminance } from './stack';

const TEXT = {
  uk: { core: 'Основний стек', showAll: 'Показати весь стек', showLess: 'Згорнути' },
  en: { core: 'Core stack', showAll: 'Show full stack', showLess: 'Show less' },
} as const;

@Component({
  selector: 'pf-tech-dashboard',
  imports: [PfTechIcon, PfReveal, VdBadge, VdButton, VdCard, VdIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tech-dashboard.html',
  styleUrl: './tech-dashboard.css',
})
export class PfTechDashboard {
  readonly lang = input<Lang>('uk');
  protected readonly t = computed(() => TEXT[this.lang()]);
  /** Phones show only the core stack until asked for more; wider screens always show everything. */
  protected readonly expanded = signal(false);

  protected readonly groups = TECH_GROUPS.map((g) => ({
    ...g,
    items: g.items.map((it) => ({
      ...it,
      // Near-black brand colors (Angular, Express) disappear on dark surfaces: use the text color.
      brand: it.logo && luminance(it.logo.hex) > 0.05 ? `#${it.logo.hex}` : null,
    })),
  }));
  protected readonly core = TECH_GROUPS.flatMap((g) => g.items.filter((i) => i.core));
}
