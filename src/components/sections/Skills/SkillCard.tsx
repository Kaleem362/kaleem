import type { SkillCategory } from '../../../types/index.js';

interface SkillCardProps {
  category: SkillCategory;
}

export function SkillCard({ category }: SkillCardProps) {
  return (
    <div className="rounded-2xl bg-surface border border-line p-6 backdrop-blur-md hover:border-line-strong transition-all duration-300">
      <h3 className="text-lg font-bold text-ink font-display mb-4 pb-2 border-b border-line flex items-center justify-between">
        <span>{category.title}</span>
        <span className="text-xs font-mono text-accent">{category.skills.length} skills</span>
      </h3>

      <div className="space-y-4">
        {category.skills.map((skill) => (
          <div key={skill.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-ink font-semibold">{skill.name}</span>
              <span className="text-accent">{skill.level}%</span>
            </div>

            <div className="w-full h-1.5 bg-raised rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${skill.level}%` }}
              />
            </div>

            <p className="text-[11px] text-muted leading-tight font-sans">
              {skill.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
