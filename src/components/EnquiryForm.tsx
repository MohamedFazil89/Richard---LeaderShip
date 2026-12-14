import { useEffect, useState, type FormEvent } from 'react';
import type { ContactFormContent } from '../lib/content';

type FieldName = 'name' | 'organisation' | 'email' | 'phone' | 'interest';
type FormStatus = 'idle' | 'sending' | 'success' | 'error';

interface ApiResponse {
  ok?: boolean;
  fieldErrors?: Partial<Record<FieldName, string>>;
}

interface Props {
  content: ContactFormContent;
  initialSuccess: boolean;
}

function isApiResponse(value: unknown): value is ApiResponse {
  if (!value || typeof value !== 'object') return false;
  const result = value as Record<string, unknown>;
  if (typeof result.ok !== 'boolean') return false;
  if (result.fieldErrors === undefined) return true;
  if (!result.fieldErrors || typeof result.fieldErrors !== 'object') return false;
  return Object.values(result.fieldErrors).every((message) => typeof message === 'string');
}

export default function EnquiryForm({ content, initialSuccess }: Props) {
  const [status, setStatus] = useState<FormStatus>(initialSuccess ? 'success' : 'idle');
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [failureMessage, setFailureMessage] = useState(content.errorMessage);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('sent') === '1') {
      setStatus('success');
    }
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const errors: Partial<Record<FieldName, string>> = {};
    const name = String(formData.get('name') ?? '').trim();
    const organisation = String(formData.get('organisation') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const interest = String(formData.get('interest') ?? '');
    if (name.length < 2) errors.name = content.fieldErrors.name;
    if (organisation.length < 2) errors.organisation = content.fieldErrors.organisation;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = content.fieldErrors.email;
    const digitCount = phone.replace(/[^\d]/g, '').length;
    if (digitCount < 8 || digitCount > 15) errors.phone = content.fieldErrors.phone;
    if (!content.interestOptions.some((option) => option.value === interest)) {
      errors.interest = content.fieldErrors.interest;
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('idle');
      window.requestAnimationFrame(() => {
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    setStatus('sending');
    setFieldErrors({});

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const payload: unknown = await response.json();

      if (!isApiResponse(payload)) {
        throw new Error('The enquiry service returned an unexpected response.');
      }

      if (!response.ok || !payload.ok) {
        const errors = payload.fieldErrors ?? {};
        if (Object.keys(errors).length > 0) {
          setFieldErrors(errors);
          window.requestAnimationFrame(() => {
            form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
          });
        }
        setFailureMessage(response.status >= 500 ? content.serverError : content.errorMessage);
        setStatus('error');
        return;
      }

      form.reset();
      setStatus('success');
    } catch {
      setFailureMessage(content.errorMessage);
      setStatus('error');
    }
  }

  function getError(field: FieldName) {
    return fieldErrors[field];
  }

  return (
    <form
      className="enquiry-form"
      action="/api/enquiry"
      method="post"
      onSubmit={submit}
      onChange={() => {
        setFieldErrors({});
        if (status === 'error') setStatus('idle');
      }}
    >
      <p className="form-required-note">{content.requiredNote}</p>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="enquiry-name">{content.nameLabel} <span aria-hidden="true">*</span></label>
          <input
            id="enquiry-name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            aria-invalid={Boolean(getError('name'))}
            aria-describedby={getError('name') ? 'enquiry-name-error' : undefined}
          />
          {getError('name') && <span className="field-error" id="enquiry-name-error">{getError('name')}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-organisation">{content.organisationLabel} <span aria-hidden="true">*</span></label>
          <input
            id="enquiry-organisation"
            name="organisation"
            autoComplete="organization"
            required
            minLength={2}
            aria-invalid={Boolean(getError('organisation'))}
            aria-describedby={getError('organisation') ? 'enquiry-organisation-error' : undefined}
          />
          {getError('organisation') && <span className="field-error" id="enquiry-organisation-error">{getError('organisation')}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-email">{content.emailLabel} <span aria-hidden="true">*</span></label>
          <input
            id="enquiry-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(getError('email'))}
            aria-describedby={getError('email') ? 'enquiry-email-error' : undefined}
          />
          {getError('email') && <span className="field-error" id="enquiry-email-error">{getError('email')}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-phone">{content.phoneLabel} <span aria-hidden="true">*</span></label>
          <input
            id="enquiry-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            pattern="(?=(?:[^0-9]*[0-9]){8,15}[^0-9]*$)[+()0-9 .-]+"
            aria-invalid={Boolean(getError('phone'))}
            aria-describedby={getError('phone') ? 'enquiry-phone-error' : undefined}
          />
          {getError('phone') && <span className="field-error" id="enquiry-phone-error">{getError('phone')}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-interest">{content.interestLabel} <span aria-hidden="true">*</span></label>
          <select
            id="enquiry-interest"
            name="interest"
            required
            defaultValue=""
            aria-invalid={Boolean(getError('interest'))}
            aria-describedby={getError('interest') ? 'enquiry-interest-error' : undefined}
          >
            <option value="" disabled>{content.interestPlaceholder}</option>
            {content.interestOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          {getError('interest') && <span className="field-error" id="enquiry-interest-error">{getError('interest')}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-team-size">{content.teamSizeLabel} <span className="optional-label">({content.optionalLabel})</span></label>
          <input id="enquiry-team-size" name="teamSize" inputMode="numeric" />
        </div>

        <div className="form-field form-field-wide">
          <label htmlFor="enquiry-month">{content.preferredMonthLabel} <span className="optional-label">({content.optionalLabel})</span></label>
          <input id="enquiry-month" name="preferredMonth" />
        </div>

        <div className="form-field form-field-wide">
          <label htmlFor="enquiry-message">{content.messageLabel} <span className="optional-label">({content.optionalLabel})</span></label>
          <textarea id="enquiry-message" name="message" rows={4} maxLength={1200} />
        </div>
      </div>

      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="enquiry-website">{content.honeypotLabel}</label>
        <input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? content.sendingLabel : content.submitLabel}
          <span aria-hidden="true">↗</span>
        </button>
        <p className="form-privacy">{content.privacyNote} <a href="/privacy">{content.privacyLinkLabel}</a></p>
      </div>

      <p
        className={`form-status form-status-${status}`}
        role={status === 'error' ? 'alert' : 'status'}
        aria-live={status === 'error' ? 'assertive' : 'polite'}
        aria-atomic="true"
      >
        {status === 'success' ? content.successMessage : status === 'error' ? failureMessage : ''}
      </p>
    </form>
  );
}
