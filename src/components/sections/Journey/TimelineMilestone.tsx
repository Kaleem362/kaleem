import { CheckCircle2 } from 'lucide-react';
import type { JourneyMilestone } from '../../../types/index.js';

interface TimelineMilestoneProps {
  milestone: JourneyMilestone;
}

export function TimelineMilestone({ milestone }: TimelineMilestoneProps) {
  return (
    <div className="relative pl-8 sm:pl-10 pb-12 last:pb-0 group" data-reveal="">
      <div className="absolute left-[11px] top-3 bottom-0 w-[2px] bg-raised group-last:hidden" />

      <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-surface border-2 border-accent flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/20 transition-all">
        <div className="w-2 h-2 rounded-full bg-accent" />
      </div>

      <div className="rounded-2xl bg-surface border border-line p-6 sm:p-7 backdrop-blur-md hover:border-line-strong transition-all">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-0.5 rounded border border-accent/20">
            {milestone.phase} • {milestone.period}
          </span>
        </div>

        <h3 className="text-xl font-bold text-ink font-display">{milestone.title}</h3>
        <p className="text-xs font-mono text-muted mt-1">{milestone.subtitle}</p>

        <p className="text-sm text-copy mt-4 leading-relaxed font-sans">
          {milestone.description}
        </p>

        <div className="mt-4 space-y-1.5">
          <span className="text-xs font-mono font-semibold text-muted uppercase tracking-wider">
            Key Competencies Acquired:
          </span>
          {milestone.keyLearnings.map((learning, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-copy">
              <CheckCircle2 className="w-3.5 h-3.5 text-positive mt-0.5 shrink-0" />
              <span>{learning}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-line">
          {milestone.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-raised text-copy border border-line-strong"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
