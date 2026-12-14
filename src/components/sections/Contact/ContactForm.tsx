import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../../data/portfolioData.js';
import { Button } from '../../common/Button.js';

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
];

const inputStyle = 'block w-full rounded-lg bg-surface border border-line-strong p-3 text-ink text-sm';

export function ContactForm() {
  const [draftRequested, setDraftRequested] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject')));
    const body = encodeURIComponent(`${data.get('message')}\r\n\r\nFrom ${data.get('name')}\r\n${data.get('email')}`);

    window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
    setDraftRequested(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map(({ name, label, type, autoComplete }) => (
          <label key={name} className={name === 'subject' ? 'sm:col-span-2' : ''}>
            <span className="block text-sm font-bold text-copy mb-1.5">{label}</span>
            <input className={inputStyle} name={name} type={type} autoComplete={autoComplete} required />
          </label>
        ))}
      </div>
      <label className="block">
        <span className="block text-sm font-bold text-copy mb-1.5">Message</span>
        <textarea className={inputStyle} name="message" rows={4} required />
      </label>
      <Button type="submit" iconRight={<ArrowUpRight size={16} aria-hidden="true" />}>Open email draft</Button>
      <p className="text-sm text-muted" role="status">
        {draftRequested ? `If your email app didn’t open, you can write to ${portfolioData.email}.` : 'Opens your email app with your message ready to send.'}
      </p>
    </form>
  );
}
