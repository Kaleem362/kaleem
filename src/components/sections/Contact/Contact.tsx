import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData, socialProfiles } from '../../../data/portfolioData.js';
import { Container } from '../../common/Container.js';
import { BrandIcon } from '../../common/Icons.js';
import { ContactForm } from './ContactForm.js';
import './contact.css';

export function Contact() {
  return (
    <section id="contact" className="content-section contact-section" aria-labelledby="contact-form-title">
      <Container>
        <div className="contact-layout" data-reveal="">
          <div className="contact-compose">
            <ContactForm />
          </div>
          <aside className="contact-details" aria-label="Direct contact and social profiles">
            <div className="contact-art" aria-hidden="true">
              <img src="/contact-envelope.webp" alt="" width="640" height="480" loading="lazy" decoding="async" />
            </div>
            <ul className="contact-methods">
              <li>
                <a href={`mailto:${portfolioData.email}`}>
                  <span className="contact-method-icon"><Mail size={18} aria-hidden="true" /></span>
                  <span><span>Email</span><strong>{portfolioData.email}</strong></span>
                  <ArrowUpRight className="contact-method-arrow" size={17} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`tel:${portfolioData.phone}`}>
                  <span className="contact-method-icon"><Phone size={18} aria-hidden="true" /></span>
                  <span><span>Phone</span><strong>{portfolioData.phone}</strong></span>
                  <ArrowUpRight className="contact-method-arrow" size={17} aria-hidden="true" />
                </a>
              </li>
              <li className="contact-location">
                <span className="contact-method-icon"><MapPin size={18} aria-hidden="true" /></span>
                <span><span>Location</span><strong>{portfolioData.location} · {portfolioData.postalCode}</strong></span>
              </li>
            </ul>

            <ul className="contact-socials" aria-label="Social profiles">
              {socialProfiles.map(({ label, href, brand }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer"><BrandIcon brand={brand} size={15} /> {label}</a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </section>
  );
}
