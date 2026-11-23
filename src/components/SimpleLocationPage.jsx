import { useState } from 'react';
import {
  ChevronRight,
  Phone,
  MapPin,
  Clock,
  Navigation,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Globe,
  ArrowRight,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import Reveal from './ui/Reveal';
import { trackLead } from '../lib/analytics';
import { sendEnquiry } from '../lib/enquiry';
import {
  SITE_ORIGIN,
  PHONE_DISPLAY,
  PHONE_HREF,
  COUNSELLING_ANCHOR,
} from '../data/site';
import { branchBySlug, branchPath, LOCATIONS_HUB } from '../data/branches';

/**
 * ---------------------------------------------------------------------------
 * SimpleLocationPage — the short location format
 * ---------------------------------------------------------------------------
 * Used by every location except Delhi, which keeps its long guide page.
 * Reuses the site's existing Navbar, Footer, colour tokens and type scale;
 * no new branding or layout language.
 *
 * Honesty rules baked in, not optional:
 *   - An address, phone, hours and map link render ONLY for type 'office'.
 *   - A 'service-area' renders "Online consultations · Visit our Delhi
 *     office" and never an address, even if `pendingAddress` holds one.
 *   - Schema follows the same split: LocalBusiness for an office, Service
 *     with areaServed (and no address) for a service area.
 * ---------------------------------------------------------------------------
 */

const DESTINATIONS = ['Italy', 'Other European country', 'Not sure yet'];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your full name.';
  if (!/^[+\d][\d\s-]{7,17}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = 'Please enter a valid email address.';
  return e;
}

function Field({ id, label, error, optional = false, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {optional ? (
          <span className="ml-1.5 font-normal normal-case tracking-normal text-charcoal/35">
            (optional)
          </span>
        ) : (
          <>
            <span aria-hidden="true" className="ml-1 text-terracotta">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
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

function EnquiryForm({ branch }) {
  const EMPTY = {
    company: '', // honeypot
    name: '',
    phone: '',
    email: '',
    destination: 'Italy',
    message: '',
  };
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const update = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((p) => (p[k] ? { ...p, [k]: undefined } : p));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }
    setStatus('sending');
    try {
      await sendEnquiry({
        ...values,
        formId: `loc_${branch.slug}`,
        location: `${branch.city} location page`,
      });
      trackLead(`loc_${branch.slug}`);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const input = (k) => ({
    id: k,
    name: k,
    value: values[k],
    onChange: update(k),
    className: `field-input ${errors[k] ? 'border-terracotta focus:border-terracotta' : ''}`,
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `${k}-error` : undefined,
  });

  if (status === 'sent') {
    return (
      <div role="status" className="py-8 text-center">
        <CheckCircle2 size={40} aria-hidden="true" className="mx-auto text-forest" />
        <h3 className="mt-5 font-display text-[26px] text-forest">
          Thank you, {values.name.split(' ')[0]}.
        </h3>
        <p className="mx-auto mt-3 max-w-[40ch] text-[15.5px] leading-relaxed text-charcoal/70">
          Your enquiry has reached our Delhi team. A counsellor will be in touch during business
          hours.
        </p>
        <a href={PHONE_HREF} className="btn-secondary mt-6">
          <Phone size={16} aria-hidden="true" />
          Call {PHONE_DISPLAY}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      <p className="mb-6 text-[13px] text-charcoal/50">
        Fields marked <span className="text-terracotta">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full Name" error={errors.name}>
          <input type="text" autoComplete="name" placeholder="Your full name" required {...input('name')} />
        </Field>

        <Field id="phone" label="Phone Number" error={errors.phone}>
          <input
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 00000 00000"
            required
            {...input('phone')}
          />
        </Field>

        <Field id="email" label="Email Address" error={errors.email} optional>
          <input type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" {...input('email')} />
        </Field>

        <Field id="destination" label="Preferred Study Destination" optional>
          <select {...input('destination')}>
            {DESTINATIONS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field id="message" label="Message" optional>
            <textarea
              rows={4}
              placeholder="Your course, your marks, and what you'd like help with."
              {...input('message')}
              className={`${input('message').className} min-h-[110px] resize-y`}
            />
          </Field>
        </div>
      </div>

      {/* Hidden location field, so every enquiry says which page it came from. */}
      <input type="hidden" name="location" value={`${branch.city} location page`} readOnly />

      {/* Honeypot — invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`company-${branch.slug}`}>Company</label>
        <input
          id={`company-${branch.slug}`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={update('company')}
        />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="mt-6 flex gap-3 rounded-xl border border-terracotta/30 bg-terracotta-50 p-5 text-[14.5px] leading-relaxed text-terracotta-700"
        >
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>
            <strong className="font-semibold">We couldn’t send your enquiry just now.</strong> Please
            try again in a moment, or call us on{' '}
            <a href={PHONE_HREF} className="font-semibold underline underline-offset-2">
              {PHONE_DISPLAY}
            </a>
            .
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-accent group mt-7 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-10"
      >
        {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
        <Send size={16} aria-hidden="true" className="transition-transform duration-300 ease-premium group-hover:translate-x-0.5" />
      </button>

      <p className="mt-5 flex items-start gap-2 text-[12.5px] leading-relaxed text-charcoal/50">
        <ShieldCheck size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
        Your details are only used to respond to your enquiry.
      </p>
    </form>
  );
}

export default function SimpleLocationPage({ slug }) {
  const branch = branchBySlug(slug);
  if (!branch) throw new Error(`Unknown branch slug ${slug}`);

  const isOffice = branch.type === 'office';
  const path = branchPath(branch);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: `${SITE_ORIGIN}${LOCATIONS_HUB}` },
      { '@type': 'ListItem', position: 3, name: branch.city, item: `${SITE_ORIGIN}${path}` },
    ],
  };

  // An office gets a LocalBusiness with its real address. A service area gets
  // a Service with areaServed and deliberately no address at all.
  const placeSchema = isOffice
    ? {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: `Italy Education Consultants — ${branch.city}`,
        url: `${SITE_ORIGIN}${path}`,
        telephone: branch.office.phoneDisplay,
        address: {
          '@type': 'PostalAddress',
          streetAddress: branch.office.address.join(' ').replace(/,$/, ''),
          addressLocality: 'New Delhi',
          addressRegion: 'Delhi',
          postalCode: '110015',
          addressCountry: 'IN',
        },
        parentOrganization: { '@id': `${SITE_ORIGIN}/#organization` },
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `Italy education consultancy for students in ${branch.city}`,
        serviceType:
          'Study in Italy consultancy: admissions, scholarships and student visa guidance',
        url: `${SITE_ORIGIN}${path}`,
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        areaServed:
          branch.region === 'international'
            ? { '@type': 'Country', name: branch.city }
            : { '@type': 'City', name: branch.city },
        availableChannel: [{ '@type': 'ServiceChannel', serviceType: 'Online consultation' }],
      };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ivory"
      >
        Skip to main content
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }}
      />

      <Navbar linkPrefix="/" />

      <main id="main">
        {/* ---------------- Intro + form ---------------- */}
        <section className="bg-ivory pt-[calc(var(--nav-h)+2.5rem)]">
          <div className="container pb-16 lg:pb-20">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/45">
                <li>
                  <a href="/" className="transition-colors hover:text-terracotta">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={13} className="text-charcoal/30" />
                </li>
                <li>
                  <a href={LOCATIONS_HUB} className="transition-colors hover:text-terracotta">
                    Locations
                  </a>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={13} className="text-charcoal/30" />
                </li>
                <li aria-current="page" className="text-terracotta">
                  {branch.city}
                </li>
              </ol>
            </nav>

            <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div className="animate-fade-up">
                <h1 className="max-w-[18ch] text-display-lg text-balance text-forest">
                  Italy Education Consultants in {branch.city}
                </h1>

                <div className="mt-7 space-y-5">
                  {branch.intro.map((t, i) => (
                    <p
                      key={i}
                      className="max-w-prose text-[16.5px] leading-relaxed text-charcoal/75 text-pretty"
                    >
                      {t}
                    </p>
                  ))}
                </div>

                {/* ---------- Office card / service-area card ---------- */}
                {isOffice ? (
                  <div className="mt-9 rounded-2xl border border-forest/10 bg-white p-7">
                    <h2 className="font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-charcoal/45">
                      Our {branch.city} office
                    </h2>
                    <div className="mt-4 flex gap-4">
                      <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-terracotta" />
                      <address className="not-italic text-[15.5px] leading-relaxed text-charcoal/80">
                        {branch.office.address.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                    <div className="mt-4 flex gap-4">
                      <Clock size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-terracotta" />
                      <p className="text-[15.5px] text-charcoal/80">{branch.office.hours}</p>
                    </div>
                    <div className="mt-4 flex gap-4">
                      <Phone size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-terracotta" />
                      <a
                        href={branch.office.phoneHref}
                        className="text-[15.5px] tabular-nums text-charcoal/80 transition-colors hover:text-forest"
                      >
                        {branch.office.phoneDisplay}
                      </a>
                    </div>
                    <a
                      href={branch.office.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary mt-6"
                    >
                      <Navigation size={16} aria-hidden="true" />
                      Get Directions
                    </a>
                  </div>
                ) : (
                  <div className="mt-9 rounded-2xl border border-forest/10 bg-white p-7">
                    <h2 className="flex items-center gap-2.5 font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-charcoal/45">
                      <Globe size={14} aria-hidden="true" className="text-terracotta" />
                      Online across {branch.city} · Delhi office
                    </h2>
                    <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-charcoal/75">
                      We do not have an office in {branch.city}. Counselling, document checks and
                      application work are handled online, and you are welcome to visit our only
                      office in Rajouri Garden, New Delhi at any stage.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a href={PHONE_HREF} className="btn-secondary">
                        <Phone size={16} aria-hidden="true" />
                        Call {PHONE_DISPLAY}
                      </a>
                      <a href="/contact/" className="btn-secondary">
                        <MapPin size={16} aria-hidden="true" />
                        Delhi office details
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* ---------- Enquiry form ---------- */}
              <Reveal
                delay={80}
                id="enquiry"
                className="scroll-mt-28 rounded-[2rem] border border-forest/10 bg-white p-6 shadow-soft sm:p-8"
              >
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">
                  Free Profile Evaluation
                </p>
                <h2 className="text-[26px] leading-snug text-forest">
                  Tell us about your plans
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-charcoal/65">
                  Share a few details and our Delhi team will come back with guidance built around
                  your profile.
                </p>
                <div className="mt-7">
                  <EnquiryForm branch={branch} />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- CTA band ---------------- */}
        <section className="grain bg-forest py-14 sm:py-16">
          <div className="container">
            <Reveal className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <div>
                <h2 className="max-w-[24ch] text-display-md text-balance text-ivory">
                  Get a Free Profile Evaluation
                </h2>
                <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-sage/85">
                  Find out which Italian universities fit your marks, your budget and your course —
                  before you apply anywhere.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <a href={PHONE_HREF} className="btn-light">
                  <Phone size={17} aria-hidden="true" />
                  Call {PHONE_DISPLAY}
                </a>
                <a href="#enquiry" className="btn-outline-light group">
                  Enquire online
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Back to all locations ---------------- */}
        <section className="bg-white py-12">
          <div className="container">
            <a
              href={LOCATIONS_HUB}
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-terracotta transition-colors hover:text-terracotta-700"
            >
              View all our locations
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              href={COUNSELLING_ANCHOR.startsWith('#') ? `/${COUNSELLING_ANCHOR}` : COUNSELLING_ANCHOR}
              className="ml-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-terracotta transition-colors hover:text-terracotta-700"
            >
              Book a free profile check
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer linkPrefix="/" stickyBarSpace={false} />
    </>
  );
}
