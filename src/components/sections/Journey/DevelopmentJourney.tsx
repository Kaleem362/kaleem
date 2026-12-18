import { journeyMilestones } from '../../../data/journeyData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { TimelineMilestone } from './TimelineMilestone.js';

export function DevelopmentJourney() {
  return (
    <section id="journey" className="content-section section-tint">
      <Container>
        <SectionHeader title="Journey" />

        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
