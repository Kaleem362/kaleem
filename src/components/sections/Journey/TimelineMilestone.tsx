import { ArrowUpRight } from 'lucide-react';
import type { JourneyMilestone } from '../../../types/index.js';

export function TimelineMilestone({ milestone }: { milestone: JourneyMilestone }) {
  return (
    <li data-reveal="">
      <a
        href={milestone.href}
        className="flex h-full items-start justify-between gap-3 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent"
      >
        <div>
          <p className="mb-1 text-xs font-mono text-accent">{milestone.period}</p>
          <h3 className="font-display font-bold text-ink">{milestone.title}</h3>
        </div>
        <ArrowUpRight size={15} className="shrink-0 text-accent mt-0.5" aria-hidden="true" />
      </a>
    </li>
  );
}
