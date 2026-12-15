import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, CircleAlert, LoaderCircle, Mail, Tag, UserRound } from 'lucide-react';
import { portfolioData } from '../../../data/portfolioData.js';
import { Button } from '../../common/Button.js';

const endpoint = '/api/contact';
const messageLimit = 2000;

type Status = 'idle' | 'sending' | 'success' | 'error' | 'unavailable';

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', placeholder: 'Jane Smith', maxLength: 100, Icon: UserRound },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'jane@example.com', maxLength: 254, Icon: Mail },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', placeholder: 'What would you like to discuss?', maxLength: 140, Icon: Tag },
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [messageLength, setMessageLength] = useState(0);
  const sending = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!name || !email || !subject || !message) {
      setStatus('error');
      form.reportValidity();
      return;
    }

    sending.current = true;
    setStatus('sending');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          botcheck: data.has('botcheck'),
        }),
        signal: AbortSignal.timeout(25000),
      });
      const result: { success?: boolean } = await response.json();

      if (!response.ok || result.success !== true) {
        setStatus(response.status === 503 ? 'unavailable' : 'error');
        return;
      }

      form.reset();
      setMessageLength(0);
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  return (
    <form className="contact-form" action={endpoint} method="post" onSubmit={handleSubmit} aria-labelledby="contact-form-title">
      <header className="contact-form-header">
        <h2 id="contact-form-title">Let’s talk</h2>
        <p>Have a project in mind or want to discuss a role? Send me a message.</p>
      </header>

      <fieldset disabled={status === 'sending'} className="contact-fields">
        {fields.map(({ name, label, type, autoComplete, placeholder, maxLength, Icon }) => (
          <div key={name} className="contact-field">
            <label htmlFor={`contact-${name}`}>{label}</label>
            <div className="contact-input-wrap">
              <Icon size={17} aria-hidden="true" />
              <input
                id={`contact-${name}`}
                name={name}
                type={type}
                autoComplete={autoComplete}
                placeholder={placeholder}
                maxLength={maxLength}
                pattern={type === 'text' ? '.*\\S.*' : undefined}
                required
              />
            </div>
          </div>
        ))}

        <div className="contact-field">
          <label htmlFor="contact-message">Message</label>
          <div className="contact-textarea-wrap">
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me a little about your project or opportunity."
              rows={5}
              maxLength={messageLimit}
              aria-describedby="contact-message-limit"
              onChange={({ currentTarget }) => {
                currentTarget.setCustomValidity(currentTarget.value && !currentTarget.value.trim() ? 'Enter a message.' : '');
                setMessageLength(currentTarget.value.length);
              }}
              required
            />
            <span id="contact-message-limit" className="contact-counter">{messageLength} / {messageLimit} characters</span>
          </div>
        </div>

        <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      </fieldset>

      <div className="contact-form-footer">
        <Button
          type="submit"
          className="contact-submit"
          disabled={status === 'sending'}
          iconRight={status === 'sending' ? <LoaderCircle size={17} className="contact-spinner" /> : <ArrowUpRight size={17} />}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
      </div>

      <div className="contact-feedback" aria-live="polite" aria-atomic="true">
        {status === 'success' && (
          <p data-state="success"><CheckCircle2 size={19} aria-hidden="true" /> Thanks, your message was submitted.</p>
        )}
        {(status === 'error' || status === 'unavailable') && (
          <p data-state="error">
            <CircleAlert size={19} aria-hidden="true" />
            <span>
              {status === 'unavailable' ? 'The contact form is temporarily unavailable.' : 'Your message couldn’t be submitted. Check your details and try again.'}{' '}
              <a href={`mailto:${portfolioData.email}`}>Email me directly</a>.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
