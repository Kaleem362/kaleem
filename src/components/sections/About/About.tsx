import { BookOpen, GraduationCap } from 'lucide-react';
import { currentEducation } from '../../../data/educationData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';

export function About() {
  return (
    <section id="about" className="content-section">
      <Container>
        <SectionHeader title="About me" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-4 text-copy leading-relaxed">
            <p>
              Since February 2026, I’ve been pursuing a master’s degree in Computer Engineering at{' '}
              <a href={currentEducation.institutionUrl} className="font-semibold text-accent underline underline-offset-4">
                {currentEducation.institution}
              </a>{' '}
              in {currentEducation.location}.
            </p>
            <p>I graduated in Computer Science from the University of Malakand. During my internship at Ford9 Solutions, I worked with HTML, CSS, JavaScript, React, React Native, Express.js, and Node.js.</p>
            <p>I taught Computer Science and ran practical labs for Intermediate students at DAWN School and College System and Al-Azhar Educational Institute. Alongside teaching, I prepared assessments and helped manage academic records and schedules.</p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="flex items-center gap-3 rounded-xl bg-surface border border-line p-4">
              <GraduationCap className="w-5 h-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-ink">BS in Computer Science</h3>
                <p className="text-sm text-muted">University of Malakand, 2020–2024</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-surface border border-line p-4">
              <BookOpen className="w-5 h-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-ink">Computer Science Lecturer</h3>
                <p className="text-sm text-muted">Intermediate (ICS) teaching and computer labs</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
