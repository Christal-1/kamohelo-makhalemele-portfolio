'use client';

import { FormEvent, useState } from 'react';
import { Copy, Mail, Send } from 'lucide-react';

type Opportunity =
  | 'Collaboration'
  | 'Job Opportunity'
  | 'Project Enquiry'
  | 'General Enquiry'
  | 'Marketing role'
  | 'Commercial role';

type Draft = {
  subject: string;
  body: string;
};

const recipient = 'kmakhalemele174@gmail.com';

function opportunityTemplate(
  opportunity: Opportunity,
  name: string,
  email: string,
  message: string
): Draft {
  const visitorName = name || '[Name]';
  const visitorEmail = email || '[Email]';
  const visitorMessage = message.trim();
  const messageSection = visitorMessage
    ? `\n\n${visitorMessage}`
    : '\n\n[Please add a short description of your enquiry.]';

  if (
    opportunity === 'Job Opportunity'
    || opportunity === 'Marketing role'
    || opportunity === 'Commercial role'
  ) {
    return {
      subject: 'Job Opportunity | Kamohelo Makhalemele',
      body:
        `Hi Kamohelo,\n\n`
        + `I hope you're doing well. My name is ${visitorName}, and I'm writing to introduce a job opportunity that may interest you.\n\n`
        + `I'd like to share the following details:${messageSection}\n\n`
        + `Please let me know if you'd be open to discussing the role and the next steps.\n\n`
        + `Best regards,\n${visitorName}\n${visitorEmail}`,
    };
  }

  if (opportunity === 'Project Enquiry') {
    return {
      subject: 'Project Enquiry | Kamohelo Makhalemele',
      body:
        `Hi Kamohelo,\n\n`
        + `I hope you're well. My name is ${visitorName}, and I'm reaching out to discuss a project or potential working opportunity.\n\n`
        + `Here are the details I'd like to share:${messageSection}\n\n`
        + `I'd appreciate the opportunity to discuss the scope, timing and how we might work together.\n\n`
        + `Kind regards,\n${visitorName}\n${visitorEmail}`,
    };
  }

  if (opportunity === 'Collaboration') {
    return {
      subject: 'Collaboration Opportunity | Kamohelo Makhalemele',
      body:
        `Hi Kamohelo,\n\n`
        + `I hope you're doing well. My name is ${visitorName}, and I'm reaching out because I'm interested in exploring a potential collaboration with you.\n\n`
        + `I'd like to share the following:${messageSection}\n\n`
        + `I'd welcome the opportunity to discuss this further and explore how we might work together.\n\n`
        + `Kind regards,\n${visitorName}\n${visitorEmail}`,
    };
  }

  return {
    subject: 'General Enquiry | Kamohelo Makhalemele',
    body:
      `Hi Kamohelo,\n\n`
      + `I hope you're well. My name is ${visitorName}, and I'm reaching out with a general enquiry.\n\n`
      + `I'd like to share the following:${messageSection}\n\n`
      + `Thank you for taking the time to read my message. I look forward to hearing from you.\n\n`
      + `Kind regards,\n${visitorName}\n${visitorEmail}`,
  };
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [opportunity, setOpportunity] = useState<Opportunity>('Collaboration');
  const [message, setMessage] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [subjectEdited, setSubjectEdited] = useState(false);
  const [bodyEdited, setBodyEdited] = useState(false);
  const [status, setStatus] = useState('');

  function generateDraft(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const nextDraft = opportunityTemplate(opportunity, name.trim(), email.trim(), message);

    setDraft((current) => ({
      subject: subjectEdited && current ? current.subject : nextDraft.subject,
      body: bodyEdited && current ? current.body : nextDraft.body,
    }));
    setStatus('Draft generated. Review and edit it before opening your email application.');
  }

  function handleOpportunityChange(nextOpportunity: Opportunity) {
    setOpportunity(nextOpportunity);
    if (!draft) return;

    const nextDraft = opportunityTemplate(nextOpportunity, name.trim(), email.trim(), message);
    setDraft({
      subject: subjectEdited ? draft.subject : nextDraft.subject,
      body: bodyEdited ? draft.body : nextDraft.body,
    });
  }

  async function copyDraft() {
    if (!draft) return;
    const text = `Subject: ${draft.subject}\n\n${draft.body}`;

    try {
      await navigator.clipboard.writeText(text);
      setStatus('Email draft copied to your clipboard.');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      setStatus(
        copied
          ? 'Email draft copied to your clipboard.'
          : 'Copy was blocked. You can select and copy the preview manually.'
      );
    }
  }

  function openEmailApp() {
    if (!draft) return;
    const subject = encodeURIComponent(draft.subject);
    const body = encodeURIComponent(draft.body);
    setStatus('Opening your email application. Review the draft and send it yourself.');
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={generateDraft}>
      <div className="contact-form-row">
        <label>
          <span>Name</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
      </div>

      <label>
        <span>Opportunity type</span>
        <select
          name="opportunity"
          value={opportunity}
          onChange={(event) => handleOpportunityChange(event.target.value as Opportunity)}
        >
          <option value="Collaboration">Collaboration</option>
          <option value="Job Opportunity">Job Opportunity</option>
          <option value="Project Enquiry">Project Enquiry</option>
          <option value="General Enquiry">General Enquiry</option>
          <option value="Marketing role">Marketing role</option>
          <option value="Commercial role">Commercial role</option>
        </select>
      </label>

      <label>
        <span>Message</span>
        <textarea
          name="message"
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
        />
      </label>

      <button className="button button-dark" type="submit">
        Generate Email Draft <Send size={16} aria-hidden="true" />
      </button>

      {draft && (
        <div className="email-preview" aria-label="Editable email draft">
          <div className="email-preview-heading">
            <span>Email preview</span>
            <small>Editable draft</small>
          </div>
          <label>
            <span>Subject</span>
            <input
              type="text"
              value={draft.subject}
              onChange={(event) => {
                setSubjectEdited(true);
                setDraft({ ...draft, subject: event.target.value });
              }}
            />
          </label>
          <label>
            <span>Email body</span>
            <textarea
              rows={12}
              value={draft.body}
              onChange={(event) => {
                setBodyEdited(true);
                setDraft({ ...draft, body: event.target.value });
              }}
            />
          </label>
          <div className="email-preview-actions">
            <button className="email-preview-button" type="button" onClick={openEmailApp}>
              Open in Email App <Mail size={15} aria-hidden="true" />
            </button>
            <button
              className="email-preview-button email-preview-button-secondary"
              type="button"
              onClick={copyDraft}
            >
              Copy Email <Copy size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <p className="contact-form-status" role="status" aria-live="polite">{status}</p>
      <small>
        Review and send the draft from your own email application. Details are not stored on this website.
      </small>
    </form>
  );
}
