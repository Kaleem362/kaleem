import { Cpu, Database, Layout, Server } from 'lucide-react';
import { expertisePillars } from '../../../data/expertiseData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';

export function TechnicalExpertise() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-6 h-6 text-accent" />;
      case 'Server': return <Server className="w-6 h-6 text-info" />;
      case 'Database': return <Database className="w-6 h-6 text-positive" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-violet" />;
      default: return <Server className="w-6 h-6 text-accent" />;
    }
  };

  return (
    <section id="expertise" className="content-section">
      <Container>
        <SectionHeader
          badge="Engineering"
          title="Technical Expertise"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {expertisePillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl bg-surface border border-line p-8 backdrop-blur-md hover:border-line-strong transition-all duration-300 space-y-5"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-raised border border-line-strong">
                  {getIcon(pillar.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ink font-display">{pillar.title}</h3>
                  <p className="text-xs font-mono text-accent mt-0.5">{pillar.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-copy leading-relaxed font-sans">
                {pillar.description}
              </p>

              <ul className="space-y-2 pt-2 border-t border-line text-xs sm:text-sm text-muted">
                {pillar.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-accent mt-1">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
