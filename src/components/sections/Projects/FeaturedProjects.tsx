import { projectsData } from '../../../data/projectsData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { ProjectCard } from './ProjectCard.js';
import { FeaturedCaseStudy } from './FeaturedCaseStudy.js';

const caseStudies = projectsData.filter((project) => project.featured && project.caseStudy);
const otherProjects = projectsData.filter((project) => !caseStudies.includes(project));

export function FeaturedProjects() {
  return (
    <section id="projects" className="content-section">
      <Container>
        <SectionHeader title="Selected work" />

        {caseStudies.map((project) => <FeaturedCaseStudy key={project.id} project={project} />)}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {otherProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </Container>
    </section>
  );
}
