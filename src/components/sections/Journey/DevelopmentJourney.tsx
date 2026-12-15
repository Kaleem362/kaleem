import { journeyMilestones } from '../../../data/journeyData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { TimelineMilestone } from './TimelineMilestone.js';

export function DevelopmentJourney() {
  return (
    <section id="journey" className="content-section section-tint">
      <Container>
        <SectionHeader
          badge="Journey"
          title="From computer science to web development and teaching"
        />

        <ol className="max-w-3xl mx-auto">
          {journeyMilestones.map((milestone) => (
            <TimelineMilestone
              key={milestone.title}
              milestone={milestone}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}
