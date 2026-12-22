import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Lang } from './data';
import { PfReveal } from './reveal';
import { TECH_GROUPS } from './stack';
import { PfTechIcon } from './tech-icon';

/** The stack as short text rows, one per area. Only the headline technologies get a logo. */
@Component({
  selector: 'pf-tech-stack',
  imports: [PfReveal, PfTechIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tech-stack.html',
  styleUrl: './tech-stack.css',
})
export class PfTechStack {
  readonly lang = input<Lang>('uk');
  protected readonly groups = TECH_GROUPS;
}
