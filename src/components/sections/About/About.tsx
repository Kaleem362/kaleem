import { currentEducation } from '../../../data/educationData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';

export function About() {
  return (
    <section id="about" className="content-section">
      <Container>
        <SectionHeader title="About me" />

        <p className="max-w-3xl text-copy text-base sm:text-lg leading-relaxed">
          I bring a teaching perspective to web development, shaped by my experience explaining Computer Science concepts and leading practical labs.
          Since February 2026, I’ve been pursuing a master’s in Computer Engineering at{' '}
          <a href={currentEducation.institutionUrl} className="font-semibold text-accent underline underline-offset-4">
            {currentEducation.institution}
          </a>{' '}
          in {currentEducation.location}.
        </p>
      </Container>
    </section>
  );
}
