import { ArrowUpRight, Columns3, MessageSquareText, ShoppingBag } from 'lucide-react';
import type { Project } from '../../../types/index.js';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}

const presentation = {
  devpulse: {
    category: 'Developer community',
    Icon: MessageSquareText,
    summary: 'A space for developers to share projects, discuss code, and collaborate on repositories.',
  },
  shopvibe: {
    category: 'E-commerce',
    Icon: ShoppingBag,
    summary: 'An online store with product filtering, checkout, real-time inventory, and a seller dashboard.',
  },
  cloudsync: {
    category: 'Team productivity',
    Icon: Columns3,
    summary: 'A workspace for software teams to manage tasks, plan sprints, and track milestones.',
  },
};

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const name = project.title.split(' — ')[0];
  const details = presentation[project.id as keyof typeof presentation];

  return (
    <article className="project-card" data-reveal="">
      <div className="project-content">
        {details && (
          <div className="project-heading">
            <span className="project-icon" aria-hidden="true"><details.Icon size={19} /></span>
            <p className="eyebrow">{details.category}</p>
          </div>
        )}
        <h3>{name}</h3>
        <p className="project-description">{details?.summary ?? project.description}</p>
        <ul className="project-tags" aria-label="Technologies">
          {project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <button
          type="button"
          className="project-link"
          aria-label={`Read ${name} case study`}
          onClick={() => onOpenCaseStudy(project)}
        >
          Read case study <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
