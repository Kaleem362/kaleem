import { ArrowRight, ArrowUpRight, Code2, Globe, MapPin, ShoppingBag, Smartphone } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Project } from '../../../types/index.js';

const categoryIcons: Record<string, ReactNode> = {
  'Travel and tourism': <MapPin size={19} />,
  'Affiliate catalog': <ShoppingBag size={19} />,
  'Retail showroom': <Smartphone size={19} />,
  'Web services': <Code2 size={19} />,
};

export function ProjectCard({ project }: { project: Project }) {
  const screenshot = project.screenshot ?? project.caseStudy?.previews.find(({ device }) => device === 'Desktop');

  return (
    <article className="project-card" data-project={project.id} data-reveal="">
      {screenshot && (
        <a
          href={screenshot.file}
          className="project-screenshot"
          target="_blank"
          rel="noreferrer"
          aria-label={`Open the full-size screenshot of ${project.title}`}
        >
          <img
            src={screenshot.file}
            alt={`${project.title} live homepage screenshot`}
            width={screenshot.width}
            height={screenshot.height}
            loading="lazy"
            decoding="async"
          />
        </a>
      )}
      <div className="project-content">
        <div className="project-heading">
          <span className="project-icon" aria-hidden="true">
            {categoryIcons[project.category] ?? <Globe size={19} />}
          </span>
          <p className="eyebrow">{project.category}</p>
        </div>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-actions">
          {project.caseStudy && (
            <a href={project.caseStudy.path} className="project-link" aria-label={`Read case study for ${project.title}`}>
              Read case study <ArrowRight size={15} aria-hidden="true" />
            </a>
          )}
          <a
            href={project.liveUrl}
            className="project-link"
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit website for ${project.title} (opens in a new tab)`}
          >
            Visit website <span className="project-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
          </a>
        </div>
      </div>
    </article>
  );
}
