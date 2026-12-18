import { ArrowLeft, ArrowUpRight, CalendarRange, ListChecks, MessagesSquare, MonitorSmartphone, Smartphone, Tag } from 'lucide-react';
import type { CaseStudyIcon, Project } from '../../../types/index.js';
import { Button } from '../../common/Button.js';
import { Container } from '../../common/Container.js';
import { CaseStudyPreviews } from './CaseStudyPreviews.js';
import './featured-case-study.css';
import './project-case-study.css';

const icons = {
  layout: MonitorSmartphone,
  list: ListChecks,
  message: MessagesSquare,
  calendar: CalendarRange,
  phone: Smartphone,
  tag: Tag,
} satisfies Record<CaseStudyIcon, typeof MonitorSmartphone>;

export function ProjectCaseStudy({ project }: { project: Project }) {
  const { caseStudy } = project;
  if (!caseStudy) return null;

  return (
    <Container>
      <article id="hero" className="project-case" aria-labelledby="case-title">
        <a className="project-case-back" href="/#projects"><ArrowLeft size={16} aria-hidden="true" /> Back to selected work</a>
        <header className="project-case-hero">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1 id="case-title">{project.title}</h1>
            <p className="featured-case-description">{project.description}</p>
          </div>
          <div className={caseStudy.contribution ? 'project-case-role' : 'project-case-website'}>
            {caseStudy.contribution && (
              <>
                <h2>My role</h2>
                <p>{caseStudy.contribution.role}</p>
              </>
            )}
            <Button href={project.liveUrl} target="_blank" iconRight={<ArrowUpRight size={17} aria-hidden="true" />}>
              Visit live website
            </Button>
          </div>
        </header>

        <section className="project-case-screens" aria-label="Website screenshots">
          <CaseStudyPreviews title={project.title} previews={caseStudy.previews} />
        </section>

        <section className="project-case-contributions" aria-labelledby="case-highlights">
          <h2 id="case-highlights">{caseStudy.contribution ? 'What I built' : 'Project highlights'}</h2>
          <div className="project-case-grid">
            {caseStudy.sections.map(({ title, description, icon }) => {
              const Icon = icons[icon];
              return (
                <div key={title} className="project-case-feature">
                  <Icon size={22} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </article>
    </Container>
  );
}
