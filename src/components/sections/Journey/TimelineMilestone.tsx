import type { JourneyMilestone } from '../../../types/index.js';

export function TimelineMilestone({ milestone }: { milestone: JourneyMilestone }) {
  return (
    <li className="relative pl-8 sm:pl-10 pb-7 last:pb-0 group" data-reveal="">
      <span className="absolute left-[11px] top-3 bottom-0 w-[2px] bg-line group-last:hidden" aria-hidden="true" />
      <span className="absolute left-0 top-2 w-6 h-6 rounded-full bg-surface border-2 border-accent" aria-hidden="true" />

      <div className="rounded-2xl bg-surface border border-line p-5 sm:p-7">
        <p className="text-xs text-accent font-mono mb-2">{milestone.period}</p>
        <h3 className="text-xl font-bold text-ink font-display">{milestone.title}</h3>
        <p className="text-sm text-copy mt-2 leading-relaxed">{milestone.description}</p>
      </div>
    </li>
  );
}
