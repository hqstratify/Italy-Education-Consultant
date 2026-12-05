import EnquiryForm from './EnquiryForm';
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
 *   - A 'service-area' renders a contact card with no address, and says
 *     nothing about where the business does or does not have an office.
 *   - Schema follows the same split: LocalBusiness for an office, Service
 *     with areaServed (and no address) for a service area.
 * ---------------------------------------------------------------------------
 */

/**
 * Item 11 — every enquiry on the site uses the one standard form. This page
 * supplies only the context (which city the enquiry came from), never the
 * field list.
 */
function LocationEnquiry({ branch }) {
  return (
    <>
      <p className="mb-6 text-[13px] text-charcoal/50">
        Fields marked <span className="text-terracotta">*</span> are required.
      </p>
      <EnquiryForm
        formId={`loc_${branch.slug}`}
        location={`${branch.city} location page`}
        idPrefix={`${branch.slug}-`}
        submitLabel="Send Enquiry"
        successBody="Your enquiry has reached our team. A counsellor will be in touch during business hours."
      />
    </>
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
        name: `Italy Education Consultants, ${branch.city}`,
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
        // `areaType` comes from the branch row, because region does not
        // decide this: Dubai is an international CITY while Nepal and
        // Bangladesh are COUNTRIES. India rows are all cities, so the
        // field defaults.
        // `within` nests the area inside a larger one and is the general
        // form: Rohini is a Place inside the City of Delhi, while the
        // international rows use `country` to sit inside a Country.
        areaServed: {
          '@type': branch.areaType ?? 'City',
          name: branch.city,
          ...(branch.within
            ? { containedInPlace: { '@type': branch.within.type, name: branch.within.name } }
            : branch.country
              ? { containedInPlace: { '@type': 'Country', name: branch.country } }
              : {}),
        },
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
                      Talk to us about {branch.city}
                    </h2>
                    <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-charcoal/75">
                      Tell us your marks, your budget and the field you want to study. We will
                      come back with the Italian universities you are eligible for, what they
                      cost, and which scholarships are worth your time.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a href={PHONE_HREF} className="btn-secondary">
                        <Phone size={16} aria-hidden="true" />
                        Call {PHONE_DISPLAY}
                      </a>
                      <a href="#enquiry" className="btn-secondary">
                        <Send size={16} aria-hidden="true" />
                        Send an enquiry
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
                  <LocationEnquiry branch={branch} />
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
                  Find out which Italian universities fit your marks, your budget and your
                  course, before you apply anywhere.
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
