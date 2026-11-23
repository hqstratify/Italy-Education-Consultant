import { useState } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Phone, AlertCircle } from 'lucide-react';
import { Eyebrow } from './ui/Section';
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
  // Brief 2.1 H marks Name and Phone as the required fields. Email is
  // validated only once something has been typed, so an optional field can
  // never block the form.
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

/**
 * The enquiry form (brief 2.1 H). Shared by the homepage and every guide
 * page, so the fields, validation and GA4 conversion stay identical
 * everywhere. Guide pages pass their own heading and formId.
 */
export default function LeadForm({
  heading = 'Book your free profile check',
  intro = 'Tell us a little about yourself and Italy Education Consultants will come back with guidance built around your profile.',
  formId = 'profile_check_homepage',
}) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const update = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      const firstInvalid = document.getElementById(Object.keys(nextErrors)[0]);
      firstInvalid?.focus();
      return;
    }

    setSending(true);
    setSendError('');
    try {
      await sendEnquiry({ ...values, formId, location: 'Homepage profile check' });
      trackLead(formId);
      setSubmitted(true);
    } catch {
      // Honest failure: never show a success panel for an undelivered enquiry.
      setSendError(
        'We couldn’t send your details just now. Please try again in a moment, or call us directly.'
      );
    } finally {
      setSending(false);
    }
  };

  const inputProps = (key) => ({
    id: key,
    name: key,
    value: values[key],
    onChange: update(key),
    className: `field-input ${errors[key] ? 'border-terracotta focus:border-terracotta' : ''}`,
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  return (
    <section id="counselling" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="container">
        <div className="grid overflow-hidden rounded-[2rem] border border-forest/10 shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left rail */}
          <div className="grain bg-forest px-8 py-12 sm:px-12 lg:py-16">
            <Eyebrow tone="light">Free Profile Check</Eyebrow>
            <h2 className="max-w-[16ch] text-display-md text-balance text-ivory">
              {heading}
            </h2>
            <p className="mt-6 max-w-prose text-[16px] leading-relaxed text-sage/85">
              {intro}
            </p>

            <ul className="mt-10 space-y-4 border-t border-ivory/15 pt-8">
              {[
                'An honest read on your eligibility',
                'Programme and university direction',
                'Scholarship opportunities worth exploring',
                'A clear view of costs and timelines',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-sage/90">
                  <CheckCircle2
                    size={17}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-terracotta-400"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-ivory px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
            {submitted ? (
              <div role="status" className="flex h-full flex-col justify-center py-8 text-center">
                <CheckCircle2 size={44} aria-hidden="true" className="mx-auto text-forest" />
                <h3 className="mt-6 text-display-md text-forest">Thank you, {values.name.split(' ')[0]}.</h3>
                <p className="mx-auto mt-4 max-w-[42ch] text-[15.5px] leading-relaxed text-charcoal/70">
                  Your details have been recorded. To reach a counsellor straight away, give us a
                  call — we’ll take you through your options for Italy.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={PHONE_HREF}
                    aria-label={`Call us on ${PHONE_DISPLAY}`}
                    className="btn-primary"
                  >
                    <Phone size={17} aria-hidden="true" />
                    Call {PHONE_DISPLAY}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(EMPTY);
                      setSubmitted(false);
                    }}
                    className="btn-secondary"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="relative">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Full Name" error={errors.name}>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      required
                      {...inputProps('name')}
                    />
                  </Field>

                  <Field id="phone" label="Phone Number" error={errors.phone}>
                    <input
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="+91 00000 00000"
                      required
                      {...inputProps('phone')}
                    />
                  </Field>

                  <Field id="email" label="Email Address" error={errors.email} optional>
                    <input
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      {...inputProps('email')}
                    />
                  </Field>

                  <Field id="city" label="City" error={errors.city} optional>
                    <input
                      type="text"
                      autoComplete="address-level2"
                      placeholder={CITY_PLACEHOLDER}
                      {...inputProps('city')}
                    />
                  </Field>

                  <Field id="qualification" label="Current Qualification" error={errors.qualification}>
                    <select required {...inputProps('qualification')}>
                      <option value="">Select…</option>
                      {QUALIFICATION_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>

                  <Field id="course" label="Preferred Course" error={errors.course}>
                    <select required {...inputProps('course')}>
                      <option value="">Select…</option>
                      {COURSE_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>

                  <div className="sm:col-span-2">
                    <Field id="intake" label="Preferred Intake" error={errors.intake}>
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
                  <label htmlFor="company">Company</label>
                  <input
                    id="company"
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
                  {sending ? 'Sending…' : 'Submit'}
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
