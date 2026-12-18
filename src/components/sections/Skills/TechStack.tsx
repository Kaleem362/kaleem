import { useState } from 'react';
import { skillsCategories } from '../../../data/skillsData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { SkillCard } from './SkillCard.js';

const filters = ['All skills', ...skillsCategories.map(({ title }) => title)];

export function TechStack() {
  const [selectedFilter, setSelectedFilter] = useState(filters[0]);
  const filteredCategories = selectedFilter === filters[0]
    ? skillsCategories
    : skillsCategories.filter(({ title }) => title === selectedFilter);

  return (
    <section id="skills" className="content-section section-tint">
      <Container>
        <SectionHeader title="Skills and tools" />

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter skills">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setSelectedFilter(filter)}
              aria-pressed={selectedFilter === filter}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-colors border ${
                selectedFilter === filter
                  ? 'border-action bg-action text-on-action font-bold'
                  : 'bg-surface text-muted border-control-line hover:text-ink hover:border-accent'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCategories.map((category) => <SkillCard key={category.title} category={category} />)}
        </div>
      </Container>
    </section>
  );
}
