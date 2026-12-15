import { BookOpen, Code2, Cpu, Database, FileText, Layers, Palette, Presentation, ShieldCheck } from 'lucide-react';
import { BrandIcon } from '../../common/Icons.js';
import type { SkillCategory } from '../../../types/index.js';

const categoryIcons = {
  'Web development': <Code2 size={19} />,
  'Data & development tools': <Database size={19} />,
  'Systems fundamentals': <Cpu size={19} />,
  'Teaching & design tools': <BookOpen size={19} />,
} as const;

const topicIcons = {
  'Cybersecurity awareness': <ShieldCheck size={16} />,
  'Computer Science instruction': <Presentation size={16} />,
  'Microsoft Office': <FileText size={16} />,
  'Adobe Illustrator & Photoshop': <Palette size={16} />,
} as const;

export function SkillCard({ category }: { category: SkillCategory }) {
  return (
    <article className="rounded-2xl bg-surface border border-line p-6" data-reveal="">
      <h3 className="flex items-center gap-2.5 text-lg font-bold text-ink font-display mb-4 pb-2 border-b border-line">
        <span className="text-accent shrink-0" aria-hidden="true">
          {categoryIcons[category.title as keyof typeof categoryIcons] ?? <Layers size={19} />}
        </span>
        {category.title}
      </h3>
      <ul className="space-y-4">
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <p className="flex flex-wrap items-center gap-1.5 text-sm text-ink font-semibold">
              {skill.brands?.map((brand) => <BrandIcon key={brand} brand={brand} size={15} />)}
              {!skill.brands && (
                <span className="text-accent shrink-0" aria-hidden="true">
                  {topicIcons[skill.name as keyof typeof topicIcons] ?? <Layers size={16} />}
                </span>
              )}
              <span>{skill.name}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{skill.description}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
