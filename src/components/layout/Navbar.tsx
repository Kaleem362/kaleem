import { useEffect, useState } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Code2, FolderOpen, GraduationCap, Mail, Menu, Moon, Sun, UserRound, X } from 'lucide-react';
import { useActiveSection } from '../../hooks/useActiveSection.js';

const links = [
  { label: 'Work', href: '#projects', Icon: FolderOpen },
  { label: 'About', href: '#about', Icon: UserRound },
  { label: 'Skills', href: '#skills', Icon: Code2 },
  { label: 'Experience', href: '#experience', Icon: BriefcaseBusiness },
  { label: 'Education', href: '#education', Icon: GraduationCap },
];
const mobileLinks = [...links, { label: 'Contact', href: '#contact', Icon: Mail }];
const sectionIds = [...links.map(({ href }) => href.slice(1)), 'contact'];

type Theme = 'light' | 'dark';

export function Navbar() {
  const activeSection = useActiveSection(sectionIds, 145);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const syncSystemTheme = () => {
      try {
        const saved = localStorage.getItem('portfolio-theme');
        if (saved === 'dark' || saved === 'light') return;
      } catch {
        // The system setting is still available when storage is restricted.
      }
      const nextTheme = preference.matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
    };

    preference.addEventListener('change', syncSystemTheme);
    return () => preference.removeEventListener('change', syncSystemTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The theme remains active for the current page.
    }
  }

  return (
    <header className="site-header">
      <div className="site-shell nav-inner">
        <a href="#hero" className="wordmark">
          <span className="brand-mark" aria-hidden="true">K</span>
          Kaleem Ullah<span className="wordmark-dot" aria-hidden="true">.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(({ label, href, Icon }) => (
            <a key={href} href={href} aria-current={href === `#${activeSection}` ? 'location' : undefined}>
              <Icon className="nav-link-icon" size={15} aria-hidden="true" /> {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-button"
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            onClick={toggleTheme}
          >
            {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>
          <a className="nav-contact" href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
        <div className="site-shell">
          {mobileLinks.map(({ label, href, Icon }) => (
            <a key={href} href={href} aria-current={href === `#${activeSection}` ? 'location' : undefined} onClick={() => setMenuOpen(false)}>
              <Icon className="nav-link-icon" size={17} aria-hidden="true" /> {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
