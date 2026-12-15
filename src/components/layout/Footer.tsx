import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { portfolioData, socialProfiles } from '../../data/portfolioData.js';
import { BrandIcon } from '../common/Icons.js';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <div>
          <a href="#hero" className="wordmark">
            <span className="brand-mark" aria-hidden="true">K</span>
            Kaleem Ullah<span className="wordmark-dot" aria-hidden="true">.</span>
          </a>
          <p>© {new Date().getFullYear()} {portfolioData.name}</p>
        </div>
        <div className="footer-links">
          {socialProfiles.map(({ label, href, brand }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              <BrandIcon brand={brand} /> {label} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
          <a href="#hero">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
