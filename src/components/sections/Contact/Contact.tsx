import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData, socialProfiles } from '../../../data/portfolioData.js';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { ContactForm } from './ContactForm.js';

export function Contact() {
  return (
    <section id="contact" className="content-section section-tint">
      <Container>
        <SectionHeader
          badge="Contact"
          title="Let’s talk"
          subtitle="Get in touch about an engineering role or a project you’re planning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-surface border border-line p-6 space-y-6">
              <h3 className="text-lg font-bold text-ink font-display">Contact details</h3>

              <div className="space-y-4 text-sm font-sans">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="flex items-center gap-3.5 text-copy hover:text-accent transition-colors p-3 rounded-xl bg-raised border border-line-strong"
                >
                  <Mail className="w-5 h-5 text-accent shrink-0" />
                  <span className="wrap-anywhere text-xs sm:text-sm font-mono">{portfolioData.email}</span>
                </a>

                <a
                  href={`tel:${portfolioData.phone}`}
                  className="flex items-center gap-3.5 text-copy hover:text-accent transition-colors p-3 rounded-xl bg-raised border border-line-strong"
                >
                  <Phone className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-mono">{portfolioData.phone}</span>
                </a>

                <div className="flex items-center gap-3.5 text-copy p-3 rounded-xl bg-raised border border-line-strong">
                  <MapPin className="w-5 h-5 text-positive shrink-0" />
                  <span className="text-xs sm:text-sm">{portfolioData.location} · {portfolioData.postalCode}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-line">
                <div className="text-xs font-mono text-muted mb-3 uppercase">Social Profiles</div>
                <div className="flex flex-wrap items-center gap-2">
                  {socialProfiles.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-raised hover:bg-hover text-copy hover:text-ink transition-colors flex items-center gap-1.5 text-xs font-bold"
                    >
                      {label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-surface border border-line p-6 sm:p-8 backdrop-blur-md">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
