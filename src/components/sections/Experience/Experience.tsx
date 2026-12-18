import { ArrowUpRight, Calendar, CheckCircle2, FileText, MapPin } from 'lucide-react';
import { experienceItems } from '../../../data/experienceData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { BrandIcon } from '../../common/Icons.js';
import { Button } from '../../common/Button.js';
import type { BrandName } from '../../../types/index.js';

const technologyBrands: Record<string, BrandName | undefined> = {
  HTML: 'html5',
  CSS: 'css',
  JavaScript: 'javascript',
  React: 'react',
  'React Native': 'react',
  'Express.js': 'express',
  'Node.js': 'nodedotjs',
};

export function Experience() {
  return (
    <section id="experience" className="content-section section-tint">
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <SectionHeader title="Work experience" className="mb-0" />
          <Button href="/kaleem-ullah-resume.pdf" target="_blank" variant="secondary" icon={<FileText size={17} />} iconRight={<ArrowUpRight size={16} />}>
            View résumé <span className="text-xs text-muted">PDF</span>
          </Button>
        </div>

        <div className="space-y-4">
          {experienceItems.map((exp) => (
            <article key={exp.role} className="rounded-2xl bg-surface border border-line p-5 sm:p-6 grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-7" data-reveal="">
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-bold text-ink font-display">{exp.role}</h3>
                  {exp.institution && <p className="mt-1 font-semibold text-accent">{exp.institution}</p>}
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" /> {exp.location}
                  </p>
                </div>

                <p className="inline-flex items-center gap-2 text-xs font-mono text-muted bg-raised px-3 py-1.5 rounded-lg border border-line-strong">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> {exp.period}
                </p>
              </div>

              <div className="space-y-3 border-t border-line pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                <ul className="space-y-2 text-sm text-copy">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-positive shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-wrap gap-1.5" aria-label="Tools">
                  {exp.technologies.map((tech) => {
                    const brand = technologyBrands[tech];
                    return (
                      <li key={tech} className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-raised text-copy border border-line-strong">
                        {brand && <BrandIcon brand={brand} size={13} />}
                        {tech}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
