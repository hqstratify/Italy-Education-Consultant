import { ChevronRight, ArrowRight, MapPin, Globe, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/ui/Reveal';
import { SITE_ORIGIN, PHONE_DISPLAY, PHONE_HREF } from '../data/site';
import { OFFICES, SERVICE_AREAS, branchPath, LOCATIONS_HUB } from '../data/branches';

/**
 * /locations/ — the hub. Offices first, then service areas, using the same
 * card design as the homepage locations section.
 */

function Card({ branch }) {
  const office = branch.type === 'office';
  return (
    <article className="flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-7 transition-all duration-400 ease-premium hover:-translate-y-1 hover:border-forest/20 hover:shadow-soft">
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
        {office ? <MapPin size={13} aria-hidden="true" /> : <Globe size={13} aria-hidden="true" />}
        {office ? 'Office' : 'Online'}
      </p>
      <h3 className="mt-3 font-display text-[24px] leading-none text-forest">{branch.city}</h3>

      {office ? (
        <>
          <address className="mt-4 flex-1 not-italic text-[15px] leading-relaxed text-charcoal/75">
            {branch.office.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <a
            href={branch.office.phoneHref}
            className="mt-3 inline-flex items-center gap-2 text-[15px] tabular-nums text-charcoal/80 transition-colors hover:text-forest"
          >
            <Phone size={14} aria-hidden="true" className="text-terracotta" />
            {branch.office.phoneDisplay}
          </a>
        </>
      ) : (
        <p className="mt-4 flex-1 text-[15px] leading-relaxed text-charcoal/75">
          Online consultations · Visit our Delhi office
        </p>
      )}

      <a
        href={branchPath(branch)}
        className="group mt-6 inline-flex items-center gap-2 self-start text-[14px] font-semibold text-terracotta transition-colors hover:text-terracotta-700"
      >
        Enquire Now
        <ArrowRight
          size={15}
          aria-hidden="true"
          className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
        />
      </a>
    </article>
  );
}

export default function LocationsHub() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: `${SITE_ORIGIN}${LOCATIONS_HUB}` },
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

      <Navbar linkPrefix="/" />

      <main id="main">
        <section className="bg-ivory pt-[calc(var(--nav-h)+2.5rem)]">
          <div className="container pb-14">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/45">
                <li>
                  <a href="/" className="transition-colors hover:text-terracotta">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={13} className="text-charcoal/30" />
                </li>
                <li aria-current="page" className="text-terracotta">
                  Locations
                </li>
              </ol>
            </nav>

            <h1 className="mt-6 max-w-[20ch] text-display-lg text-balance text-forest">
              Our offices and the cities we serve
            </h1>
            <p className="mt-6 max-w-prose text-[17px] leading-relaxed text-charcoal/75 text-pretty">
              Italy Education Consultants has one office, in Rajouri Garden, New Delhi. Students
              everywhere else are guided online — counselling, applications, the DSU scholarship
              file and the visa check all work over video call — and everyone is welcome to visit
              the Delhi office at any stage.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={PHONE_HREF} className="btn-accent">
                <Phone size={17} aria-hidden="true" />
                Call {PHONE_DISPLAY}
              </a>
              <a href="/contact/" className="btn-secondary">
                Delhi office details
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="offices-heading" className="bg-white py-16 sm:py-20">
          <div className="container">
            <Reveal>
              <h2 id="offices-heading" className="text-display-md text-balance text-forest">
                Our office
              </h2>
              <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-charcoal/70">
                The only address where you can meet an Italy Education Consultants counsellor in
                person.
              </p>
            </Reveal>
            <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {OFFICES.map((b) => (
                <Reveal as="li" key={b.id}>
                  <Card branch={b} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="areas-heading" className="bg-ivory py-16 sm:py-20">
          <div className="container">
            <Reveal>
              <h2 id="areas-heading" className="text-display-md text-balance text-forest">
                Cities we serve online
              </h2>
              <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-charcoal/70">
                We do not have offices in these cities. Students here are guided online, with the
                Delhi office open for a visit whenever it helps.
              </p>
            </Reveal>
            <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_AREAS.map((b, i) => (
                <Reveal as="li" key={b.id} delay={(i % 3) * 60}>
                  <Card branch={b} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer linkPrefix="/" stickyBarSpace={false} />
    </>
  );
}
