import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { portfolioData } from '../../../data/portfolioData.js';
import { Button } from '../../common/Button.js';
import { Github } from '../../common/Icons.js';

export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="site-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-role">Full-stack developer</p>
            <h1>{portfolioData.name}</h1>
            <p className="hero-description">
              I’m a computer science graduate building web applications with React, TypeScript, Node.js, and MongoDB.
            </p>
            <div className="hero-actions">
              <Button href="#projects" size="lg" iconRight={<ArrowDown size={16} aria-hidden="true" />}>View work</Button>
              <Button href="#contact" size="lg" variant="secondary" iconRight={<ArrowUpRight size={16} aria-hidden="true" />}>Get in touch</Button>
            </div>
            <div className="hero-meta">
              <span><MapPin size={16} className="shrink-0" aria-hidden="true" /> {portfolioData.location} · Open to remote</span>
              <a href={portfolioData.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github width={17} height={17} /></a>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/portfolio-studio.webp" alt="" width="1000" height="750" fetchPriority="high" />
            <p className="availability"><span aria-hidden="true" /> Available for work</p>
          </div>
        </div>
      </div>
    </section>
  );
}
