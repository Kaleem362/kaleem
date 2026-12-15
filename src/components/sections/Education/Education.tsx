import { ArrowUpRight, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationItems } from '../../../data/educationData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';

export function Education() {
  return (
    <section id="education" className="content-section">
      <Container>
        <SectionHeader title="Education" />

        <div className="max-w-4xl mx-auto space-y-5">
          {educationItems.map((item) => (
            <article key={item.degree} className="rounded-2xl bg-surface border border-line p-5 sm:p-8" data-reveal="">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-accent/10 text-accent shrink-0">
                    <GraduationCap className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-ink font-display">{item.degree}</h3>
                    <p className="text-sm font-semibold text-accent mt-1">
                      {item.institutionUrl ? (
                        <a href={item.institutionUrl} className="inline-flex items-center gap-1 underline underline-offset-4">
                          {item.institution} <ArrowUpRight size={13} className="shrink-0" aria-hidden="true" />
                        </a>
                      ) : item.institution}
                    </p>
                    <p className="flex items-start gap-1.5 text-sm text-muted mt-1">
                      <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {item.location}
                    </p>
                  </div>
                </div>
                <p className="flex items-center gap-1.5 text-xs font-mono text-muted bg-raised px-3 py-1.5 rounded-lg border border-line-strong">
                  <Calendar size={14} aria-hidden="true" /> {item.period}
                </p>
              </div>
              {item.description && <p className="mt-4 text-sm text-copy leading-relaxed">{item.description}</p>}
              {item.programUrl && (
                <a href={item.programUrl} className="mt-4 inline-block text-sm font-semibold text-accent underline underline-offset-4">
                  Official program page
                </a>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
