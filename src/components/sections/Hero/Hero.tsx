import { ArrowDown, ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { portfolioData, socialProfiles } from '../../../data/portfolioData.js';
import { Button } from '../../common/Button.js';
import { BrandIcon } from '../../common/Icons.js';

export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="site-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-intro">
              <p className="hero-role">{portfolioData.title}</p>
              <p className="availability"><span aria-hidden="true" /> Available for work</p>
            </div>
            <h1>{portfolioData.name}</h1>
            <p className="hero-description">
              {portfolioData.bio}
            </p>
            <div className="hero-actions">
              <Button href="#projects" size="lg" className="button-direction-down" iconRight={<ArrowDown size={16} aria-hidden="true" />}>View work</Button>
              <Button href="#contact" size="lg" variant="secondary" iconRight={<ArrowUpRight size={16} aria-hidden="true" />}>Get in touch</Button>
              <Button href="/kaleem-ullah-resume.pdf" target="_blank" size="lg" variant="outline" iconRight={<FileText size={16} aria-hidden="true" />}>View Résumé</Button>
            </div>
            <div className="hero-meta">
              <span><MapPin size={16} className="shrink-0" aria-hidden="true" /> {portfolioData.location} · Open to remote</span>
              <div className="hero-socials">
                {socialProfiles.map(({ label, href, brand }) => (
                  <a key={brand} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                    <BrandIcon brand={brand} size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-field" aria-hidden="true" />
            <img src="/kaleem-ullah-portrait.webp" alt={`Portrait of ${portfolioData.name}`} width="1000" height="750" fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  );
}
