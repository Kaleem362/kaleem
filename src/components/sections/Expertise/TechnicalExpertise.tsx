import { Award } from 'lucide-react';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';

const certifications = [
  'ReactJS Crash Course',
  'JavaScript and PHP Programming Course',
  'Introduction to HTML5',
  'Introduction to Cybersecurity Awareness',
  'Agile Project Management',
  'Hands-on Training Workshop on the Internet of Things',
];

export function TechnicalExpertise() {
  return (
    <section id="expertise" className="content-section">
      <Container>
        <SectionHeader title="Certifications and training" />
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certifications.map((certification) => (
            <li key={certification} className="flex items-center gap-3 rounded-xl bg-surface border border-line p-4" data-reveal="">
              <Award className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-ink">{certification}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
