import { useState } from 'react';
import { skillsCategories } from '../../../data/skillsData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { SkillCard } from './SkillCard.js';

export function TechStack() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filteredCategories = selectedFilter === 'all'
    ? skillsCategories
    : skillsCategories.filter(c => c.title.toLowerCase().includes(selectedFilter.toLowerCase()));

  return (
    <section id="skills" className="content-section section-tint">
      <Container>
        <SectionHeader
          badge="Toolkit"
          title="Skills and technologies"
          subtitle="Explore the tools I use across the frontend, backend, and database."
        />

        <div className="flex flex-wrap gap-2 mb-12">
          {['all', 'Frontend', 'Backend', 'Database', 'CS Fundamentals'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter === 'CS Fundamentals' ? 'CS' : filter)}
              aria-pressed={selectedFilter === filter || (filter === 'CS Fundamentals' && selectedFilter === 'CS')}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                (selectedFilter === filter || (filter === 'CS Fundamentals' && selectedFilter === 'CS'))
                  ? 'bg-action text-on-action font-bold shadow-md shadow-accent/20'
                  : 'bg-surface text-muted border border-line hover:text-ink hover:border-line-strong'
              }`}
            >
              {filter === 'all' ? 'All skills' : filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCategories.map((category) => (
            <SkillCard key={category.title} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}
