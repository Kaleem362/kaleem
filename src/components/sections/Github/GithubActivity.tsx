import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../../../data/portfolioData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { Button } from '../../common/Button.js';
import { BrandIcon } from '../../common/Icons.js';

export function GithubActivity() {
  return (
    <section id="github" className="content-section section-tint">
      <Container>
        <SectionHeader title="GitHub" />
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-surface border border-line p-5 sm:p-7" data-reveal="">
          <div className="flex items-center gap-3">
            <BrandIcon brand="github" size={24} />
            <p className="font-semibold text-ink">@{portfolioData.githubUsername}</p>
          </div>
          <Button variant="outline" size="sm" href={portfolioData.github} target="_blank" iconRight={<ExternalLink className="w-4 h-4" aria-hidden="true" />}>
            View GitHub profile
          </Button>
        </div>
      </Container>
    </section>
  );
}
