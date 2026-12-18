import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { Project } from '../../../types/index.js';
import { Button } from '../../common/Button.js';
import { CaseStudyPreviews } from './CaseStudyPreviews.js';
import './featured-case-study.css';

export function FeaturedCaseStudy({ project }: { project: Project }) {
  const { caseStudy } = project;
  if (!caseStudy) return null;

  return (
    <article id={project.id} className="featured-case" data-reveal="" aria-labelledby={`${project.id}-title`}>
      <div className="featured-case-heading">
        <div>
          <p className="eyebrow">Featured case study</p>
          <h3 id={`${project.id}-title`}>{project.title}</h3>
          <p className="featured-case-description">{project.description}</p>
        </div>
        <div className="case-actions">
          {caseStudy.path && (
            <Button href={caseStudy.path} variant="secondary" iconRight={<ArrowRight size={17} />}>
              Read case study
            </Button>
          )}
          <Button href={project.liveUrl} target="_blank" variant="primary" iconRight={<ArrowUpRight size={17} />}>
            Visit live website
          </Button>
        </div>
      </div>

      <CaseStudyPreviews title={project.title} previews={caseStudy.previews} />

      <div className="case-details">
        {caseStudy.contribution && (
          <div>
            <h4>My role</h4>
            <p>{caseStudy.contribution.role}</p>
          </div>
        )}
        <div>
          <h4>{caseStudy.contribution ? 'Features I built' : 'Project highlights'}</h4>
          <ul>
            {(caseStudy.contribution?.features ?? caseStudy.sections.map(({ description }) => description)).map((feature) => (
              <li key={feature}><CheckCircle2 size={16} aria-hidden="true" /><span>{feature}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
