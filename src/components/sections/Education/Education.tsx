import { GraduationCap, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { educationItems } from '../../../data/educationData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';

export function Education() {
  return (
    <section id="education" className="content-section">
      <Container>
        <SectionHeader
          badge="Background"
          title="Education"
        />

        <div className="max-w-4xl mx-auto">
          {educationItems.map((item) => (
            <div
              key={item.degree}
              className="rounded-2xl bg-surface border border-line p-8 backdrop-blur-md space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-accent/10 border border-accent/20 text-accent">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-ink font-display">{item.degree}</h3>
                    <p className="text-sm font-mono text-accent mt-1">{item.institution}</p>
                  </div>
                </div>

                <span className="text-xs font-mono text-muted bg-raised px-3 py-1.5 rounded-lg border border-line-strong">
                  {item.period}
                </span>
              </div>

              <p className="text-sm text-copy leading-relaxed font-sans">
                {item.description}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-line">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted font-semibold flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-accent" /> Academic Pillars & Rigor
                </h4>
                {item.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-copy">
                    <CheckCircle2 className="w-4 h-4 text-positive shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted font-semibold mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-accent" /> Core Computer Science Curriculum
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {item.coreSubjects.map((subject) => (
                    <div
                      key={subject}
                      className="p-2.5 rounded-xl bg-raised border border-line-strong text-xs font-mono text-copy flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>{subject}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
