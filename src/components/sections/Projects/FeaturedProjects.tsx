import { projectsData } from '../../../data/projectsData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { ProjectCard } from './ProjectCard.js';

export function FeaturedProjects() {
  return (
    <section id="projects" className="content-section">
      <Container>
        <SectionHeader title="Selected work" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {projectsData.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </Container>
    </section>
  );
}
