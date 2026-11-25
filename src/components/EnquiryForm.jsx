import { useState } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Phone, AlertCircle } from 'lucide-react';
import { trackLead } from '../lib/analytics';
import { sendEnquiry } from '../lib/enquiry';
import {
  COURSE_OPTIONS,
  QUALIFICATION_OPTIONS,
  INTAKE_OPTIONS,
  CITY_PLACEHOLDER,
  PHONE_HREF,
  PHONE_DISPLAY,
} from '../data/site';

/**
 * ---------------------------------------------------------------------------
 * THE ENQUIRY FORM — one implementation, used everywhere
 * ---------------------------------------------------------------------------
 * Every enquiry on the site renders this component, so the fields, their
 * order, the labels, the validation, the honeypot, the GA4 conversion and the
 * delivery path are identical on the homepage, on every guide page, on every
 * location page and on /contact/.
 *
 * The field order is fixed and is the one the owner specified:
 *
 *   1. Full Name          (required)
 *   2. Phone Number       (required)
 *   3. Email Address      (optional)
 *   4. City               (optional)
 *   5. Current Qualification (required)
 *   6. Preferred Course   (required)
 *   7. Preferred Intake   (required)
 *
 * Callers supply only context: `formId` for the analytics event, `location`
 * for the subject line of the email that reaches the business, and `tone` so
 * the form can sit on a dark panel as well as a light card. Nothing a caller
 * passes can add, remove or reorder a field — that is the point of this file.
 *
 * `sendEnquiry` throws on failure, so a visitor is never shown a success
 * panel for an enquiry that did not actually arrive.
 * ---------------------------------------------------------------------------
 */

const EMPTY = {
  company: '', // honeypot
  name: '',
  phone: '',
  email: '',
  city: '',
  qualification: '',
  course: '',
  intake: '',
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  if (!/^[+\d][\d\s-]{7,17}$/.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  // Email is optional, so it is validated only once something has been typed:
  // an optional field must never be able to block the form.
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!values.qualification) errors.qualification = 'Please select your current qualification.';
  if (!values.course) errors.course = 'Please select a preferred course area.';
  if (!values.intake) errors.intake = 'Please select a preferred intake.';
  return errors;
}

function Field({ id, label, error, optional = false, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && (
          <span className="ml-1.5 font-normal normal-case tracking-normal text-charcoal/35">
            (optional)
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[12.5px] text-terracotta-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm({
  formId = 'enquiry',
  location = 'Website',
  submitLabel = 'Submit',
  successTitle = 'Thank you. We have your details.',
  successBody = 'One of our counsellors will call you about your Italy plans. If it is urgent, call us directly.',
  idPrefix = '',
}) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  // Two forms can share a page (a location page has one in the hero card and
  // the footer CTA scrolls to it), so ids are prefixable to stay unique.
  const domId = (key) => `${idPrefix}${key}`;

  const update = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      document.getElementById(domId(Object.keys(nextErrors)[0]))?.focus();
      return;
    }

    setSending(true);
    setSendError('');
    try {
      await sendEnquiry({ ...values, formId, location });
      trackLead(formId);
      setSubmitted(true);
    } catch {
      setSendError(
        'We couldn’t send your details just now. Please try again in a moment, or call us directly.'
      );
    } finally {
      setSending(false);
    }
  };

  const inputProps = (key) => ({
    id: domId(key),
    name: key,
    value: values[key],
    onChange: update(key),
    className: `field-input ${errors[key] ? 'border-terracotta focus:border-terracotta' : ''}`,
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `${domId(key)}-error` : undefined,
  });

  if (submitted) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-forest/10 text-forest">
          <CheckCircle2 size={26} aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-[26px] leading-snug text-forest">{successTitle}</h3>
        <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-charcoal/70">
          {successBody}
        </p>
        <a href={PHONE_HREF} className="btn-secondary mt-6">
          <Phone size={16} aria-hidden="true" />
          Call {PHONE_DISPLAY}
        </a>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY);
            setSubmitted(false);
          }}
          className="mt-4 text-[13.5px] font-semibold text-terracotta underline underline-offset-4"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={domId('name')} label="Full Name" error={errors.name}>
          <input
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            required
            {...inputProps('name')}
          />
        </Field>

        <Field id={domId('phone')} label="Phone Number" error={errors.phone}>
          <input
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 00000 00000"
            required
            {...inputProps('phone')}
          />
        </Field>

        <Field id={domId('email')} label="Email Address" error={errors.email} optional>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            {...inputProps('email')}
          />
        </Field>

        <Field id={domId('city')} label="City" error={errors.city} optional>
          <input
            type="text"
            autoComplete="address-level2"
            placeholder={CITY_PLACEHOLDER}
            {...inputProps('city')}
          />
        </Field>

        <Field id={domId('qualification')} label="Current Qualification" error={errors.qualification}>
          <select required {...inputProps('qualification')}>
            <option value="">Select…</option>
            {QUALIFICATION_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>

        <Field id={domId('course')} label="Preferred Course" error={errors.course}>
          <select required {...inputProps('course')}>
            <option value="">Select…</option>
            {COURSE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field id={domId('intake')} label="Preferred Intake" error={errors.intake}>
            <select required {...inputProps('intake')}>
              <option value="">Select…</option>
              {INTAKE_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={domId('company')}>Company</label>
        <input
          id={domId('company')}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company || ''}
          onChange={update('company')}
        />
      </div>

      {sendError && (
        <div
          role="alert"
          className="mt-6 flex gap-3 rounded-xl border border-terracotta/30 bg-terracotta-50 p-5 text-[14.5px] leading-relaxed text-terracotta-700"
        >
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>
            {sendError}{' '}
            <a href={PHONE_HREF} className="font-semibold underline underline-offset-2">
              {PHONE_DISPLAY}
            </a>
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={sending}
        className="btn-accent group mt-8 w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sending ? 'Sending…' : submitLabel}
        <ArrowRight
          size={17}
          aria-hidden="true"
          className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
        />
      </button>

      <p className="mt-4 text-center text-[13.5px] text-charcoal/60">
        No pressure. Just a clearer understanding of your options.
      </p>

      <p className="mt-5 flex items-start justify-center gap-2 text-center text-[12.5px] leading-relaxed text-charcoal/50">
        <ShieldCheck size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
        Your details are only used to contact you regarding your study plans.
      </p>
    </form>
  );
}
