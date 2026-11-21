import { ArrowRight, Phone, ChevronRight, ArrowUpRight, Check } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import Reveal from '../components/ui/Reveal';
import SmartImage from '../components/ui/SmartImage';
import FaqAccordion, { faqSchema } from '../components/ui/FaqAccordion';
import {
  SITE_ORIGIN,
  PHONE_HREF,
  PHONE_DISPLAY,
  COUNSELLING_ANCHOR,
  LINKABLE_PAGES,
} from '../data/site';

/**
 * ---------------------------------------------------------------------------
 * SHARED GUIDE-PAGE TEMPLATE (brief section 4)
 * ---------------------------------------------------------------------------
 * One template behind all thirteen guide pages: hero, content area, mid-page
 * CTA box, FAQ accordion, related links and a final CTA with the enquiry
 * form. A page file supplies its metadata, body and FAQs and nothing else, so
 * every page keeps the same structure, spacing and conversion path.
 *
 * Rules from section 4 that the template enforces for every page:
 *   - exactly one <h1>, containing the page keyword
 *   - "Last updated" under the H1
 *   - hero with "Book free profile check" and the Call button
 *   - FAQPage + BreadcrumbList JSON-LD generated from the page's own data
 *   - internal links out, and the enquiry form at the end
 * ---------------------------------------------------------------------------
 */

/* ------------------------------------------------------------------ */
/* Content primitives — used inside each page's body                    */
/* ------------------------------------------------------------------ */

export function H2({ id, children }) {
  return (
    <h2
      id={id}
      className="mt-14 scroll-mt-28 text-[26px] leading-snug text-forest first:mt-0 sm:text-[31px]"
    >
      {children}
    </h2>
  );
}

export function H3({ children }) {
  return <h3 className="mt-9 text-[19px] font-semibold leading-snug text-forest">{children}</h3>;
}

export function P({ children }) {
  return (
    <p className="mt-4 max-w-prose text-[16.5px] leading-relaxed text-charcoal/75 text-pretty">
      {children}
    </p>
  );
}

/** Bulleted list. Items may be strings or JSX. */
export function Points({ items }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex max-w-prose gap-3 text-[16px] leading-relaxed text-charcoal/75"
        >
          <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-terracotta" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps. */
export function Steps({ items }) {
  return (
    <ol className="mt-6 space-y-4">
      {items.map((item, i) => (
        <li key={i} className="flex max-w-prose gap-4">
          <span
            aria-hidden="true"
            className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest/[0.07] font-display text-[13px] text-forest"
          >
            {i + 1}
          </span>
          <span className="text-[16px] leading-relaxed text-charcoal/75">{item}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Document checklist. Rendered as a list with tick marks rather than real
 * checkboxes: these are things to gather, not a form to fill in, so
 * interactive inputs would mislead screen-reader users.
 */
export function Checklist({ items }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex max-w-prose items-start gap-3 text-[16px] leading-relaxed text-charcoal/75"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border border-forest/20 text-forest/50"
          >
            <Check size={12} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Responsive table — scrolls sideways on a phone instead of breaking out. */
export function Table({ head, rows, caption }) {
  return (
    <figure className="mt-6">
      <div className="overflow-x-auto rounded-2xl border border-forest/10">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <thead>
            <tr className="bg-sage/40">
              {head.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-5 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-forest"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t border-forest/10">
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-5 py-3.5 align-top text-[15px] leading-relaxed ${
                      j === 0 ? 'font-medium text-forest' : 'text-charcoal/75'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="mt-3 text-[13px] text-charcoal/50">{caption}</figcaption>
      )}
    </figure>
  );
}

/** Mid-page CTA box (section 4 rule 7). */
export function CtaBox({ children, label = 'Book free profile check' }) {
  return (
    <Reveal className="my-12 rounded-2xl border border-terracotta/25 bg-terracotta-50 p-7 sm:p-8">
      <p className="max-w-prose text-[16.5px] italic leading-relaxed text-charcoal/80">
        {children}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={COUNSELLING_ANCHOR} className="btn-accent group">
          {label}
          <ArrowRight
            size={17}
            aria-hidden="true"
            className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
          />
        </a>
        <a href={PHONE_HREF} className="btn-secondary">
          <Phone size={16} aria-hidden="true" />
          Call {PHONE_DISPLAY}
        </a>
      </div>
    </Reveal>
  );
}

/**
 * Inline link to another page, by LINKABLE_PAGES id (P1–P13 or L1–L10).
 *
 * If that page is not published yet the text still reads naturally but is not
 * a link, so a guide can reference the whole set from day one without ever
 * producing a dead link. Once the target is published the link appears on its
 * own — no edit to this page.
 */
export function GuideLink({ id, children }) {
  const page = LINKABLE_PAGES.find((p) => p.id === id);
  if (!page?.published) return <span>{children}</span>;
  return (
    <a
      href={page.path}
      className="font-medium text-terracotta underline decoration-terracotta/30 underline-offset-2 transition-colors hover:text-terracotta-700 hover:decoration-terracotta"
    >
      {children}
    </a>
  );
}

/** A callout for an important figure or rule. */
export function Note({ children, title }) {
  return (
    <aside className="my-8 max-w-prose rounded-2xl border-l-2 border-terracotta bg-ivory p-6">
      {title && (
        <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-terracotta">{title}</p>
      )}
      <div className="mt-2 text-[16px] leading-relaxed text-charcoal/80">{children}</div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* The page shell                                                       */
/* ------------------------------------------------------------------ */

/**
 * @param {object}   meta        { h1, subheading, eyebrow, lastUpdated, breadcrumb }
 * @param {object}   hero        image object from data/images.js
 * @param {string}   ctaLabel    hero + mid-page primary button text
 * @param {Array}    faqs        [{ q, a }] — renders the accordion AND the schema
 * @param {string[]} relatedIds  LINKABLE_PAGES ids to link to (section 4 rule 9)
 * @param {object}   finalCta    { heading, text }
 */
export default function GuidePage({
  meta,
  hero,
  ctaLabel = 'Book free profile check',
  faqs = [],
  relatedIds = [],
  finalCta,
  formId,
  children,
}) {
  const related = relatedIds
    .map((id) => LINKABLE_PAGES.find((p) => p.id === id))
    .filter((p) => p && p.published);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: meta.breadcrumb ?? meta.h1,
        item: `${SITE_ORIGIN}${meta.path}`,
      },
    ],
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
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
        />
      )}

      <Navbar linkPrefix="/" />

      <main id="main">
        {/* ---------------- Hero ---------------- */}
        <section className="relative overflow-hidden bg-ivory pt-[calc(var(--nav-h)+2.5rem)]">
          <div className="container relative grid items-center gap-12 pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pb-20">
            <div className="animate-fade-up">
              {/* Visible breadcrumb, matching the BreadcrumbList schema. */}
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
                  <li aria-current="page" className="text-terracotta">
                    {meta.breadcrumb ?? meta.h1}
                  </li>
                </ol>
              </nav>

              <h1 className="mt-6 max-w-[18ch] text-display-lg text-balance text-forest">
                {meta.h1}
              </h1>

              <p className="mt-4 text-[12.5px] font-medium uppercase tracking-[0.14em] text-charcoal/45">
                Last updated: {meta.lastUpdated}
              </p>

              <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-charcoal/75 text-pretty">
                {meta.subheading}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={COUNSELLING_ANCHOR} className="btn-accent group">
                  {ctaLabel}
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
                  />
                </a>
                <a href={PHONE_HREF} className="btn-secondary">
                  <Phone size={17} aria-hidden="true" />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-forest-800 shadow-lift lg:aspect-[4/5]">
                <SmartImage image={hero} priority className="h-full w-full object-cover" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Body ---------------- */}
        <div className="bg-white py-16 sm:py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl">{children}</div>
          </div>
        </div>

        {/* ---------------- FAQ ---------------- */}
        {faqs.length > 0 && (
          <section aria-labelledby="faq-heading" className="bg-ivory py-16 sm:py-20">
            <div className="container">
              <div className="mx-auto max-w-3xl">
                <Reveal>
                  <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">
                    <span aria-hidden="true" className="h-px w-8 bg-terracotta/40" />
                    Questions, Answered
                  </p>
                  <h2 id="faq-heading" className="text-display-md text-balance text-forest">
                    Frequently asked questions
                  </h2>
                </Reveal>
                <div className="mt-10">
                  <FaqAccordion faqs={faqs} idPrefix="guide-faq" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ---------------- Related guides (section 4 rule 9) ---------------- */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="bg-white py-16 sm:py-20">
            <div className="container">
              <div className="mx-auto max-w-3xl">
                <h2 id="related-heading" className="text-display-md text-balance text-forest">
                  Read next
                </h2>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {related.map((page) => (
                    <li key={page.id}>
                      <a
                        href={page.path}
                        className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-forest/10 bg-ivory/60 p-6 transition-all duration-400 ease-premium hover:-translate-y-1 hover:border-forest/20 hover:bg-white hover:shadow-soft"
                      >
                        <span className="text-[16.5px] font-semibold leading-snug text-forest">
                          {page.guide ?? page.label}
                        </span>
                        <ArrowUpRight
                          size={17}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-terracotta transition-transform duration-300 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* ---------------- Final CTA + enquiry form ---------------- */}
        <section className="grain bg-forest py-16 sm:py-20">
          <div className="container">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h2 className="mx-auto max-w-[22ch] text-display-md text-balance text-ivory">
                {finalCta.heading}
              </h2>
              <p className="mx-auto mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-sage/85">
                {finalCta.text}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={COUNSELLING_ANCHOR} className="btn-light group">
                  {ctaLabel}
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
                  />
                </a>
                <a href={PHONE_HREF} className="btn-outline-light">
                  <Phone size={17} aria-hidden="true" />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <LeadForm
          heading={finalCta.formHeading ?? 'Book your free profile check'}
          intro={
            finalCta.formIntro ??
            'Tell us a little about yourself and Italy Education Consultants will come back with guidance built around your profile.'
          }
          formId={formId}
        />
      </main>

      <Footer linkPrefix="/" stickyBarSpace={false} />
    </>
  );
}
