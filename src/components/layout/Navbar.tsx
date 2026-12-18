import { useEffect, useRef, useState } from 'react';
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

export function Navbar({ homeHref = '' }: { homeHref?: string }) {
  const activeSection = useActiveSection(sectionIds, 145);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
    };

    preference.addEventListener('change', syncSystemTheme);
    return () => preference.removeEventListener('change', syncSystemTheme);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const mobileLayout = window.matchMedia('(max-width: 900px)');

    function closeOutside(event: Event) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (!event.matches) setMenuOpen(false);
    }

    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    mobileLayout.addEventListener('change', closeOnDesktop);

    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
      mobileLayout.removeEventListener('change', closeOnDesktop);
    };
  }, [menuOpen]);

  function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The theme remains active for the current page.
    }
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-shell nav-inner">
        <a href={homeHref || '#hero'} className="wordmark" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">K</span>
          Kaleem Ullah<span className="wordmark-dot" aria-hidden="true">.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(({ label, href, Icon }) => (
            <a key={href} href={homeHref + href} aria-current={!homeHref && href === `#${activeSection}` ? 'location' : undefined}>
              <Icon className="nav-link-icon" size={15} aria-hidden="true" /> {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-button"
            aria-label="Toggle color theme"
            title="Toggle color theme"
            onClick={toggleTheme}
          >
            <Moon className="theme-moon" size={18} aria-hidden="true" />
            <Sun className="theme-sun" size={18} aria-hidden="true" />
          </button>
          <a className="nav-contact" href={homeHref + '#contact'} aria-current={!homeHref && activeSection === 'contact' ? 'location' : undefined}>Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
          <button
            type="button"
            className="icon-button menu-toggle"
            ref={menuButtonRef}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Menu className="menu-open-icon" size={21} aria-hidden="true" />
            <X className="menu-close-icon" size={21} aria-hidden="true" />
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" data-open={menuOpen} inert={!menuOpen}>
        {mobileLinks.map(({ label, href, Icon }) => (
          <a key={href} href={homeHref + href} aria-current={!homeHref && href === `#${activeSection}` ? 'location' : undefined} onClick={() => setMenuOpen(false)}>
            <Icon className="nav-link-icon" size={18} aria-hidden="true" /> {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
