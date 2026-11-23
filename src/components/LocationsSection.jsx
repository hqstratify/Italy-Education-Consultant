import { useState } from 'react';
import { ArrowRight, MapPin, Globe, Phone } from 'lucide-react';
import Reveal from './ui/Reveal';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/site';
import { BRANCHES_SORTED, branchPath, LOCATIONS_HUB } from '../data/branches';

/**
 * Homepage locations section (replaces the old "Areas we serve" block).
 *
 * Desktop: a two-column list on the left; hovering or focusing an entry
 * brings its card to the front of a lightly rotated stack on the right.
 * Mobile: the same cards as a scroll-snap swipe row — no hover dependency.
 *
 * A filled dot and the word "Office" mean a real staffed address. An outline
 * dot and "Online" mean a service area, and that card never shows an address.
 */

const REGIONS = [
  { key: 'india', label: 'India' },
  { key: 'international', label: 'International' },
];

function Dot({ office }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${
        office ? 'bg-terracotta' : 'border border-forest/40'
      }`}
    />
  );
}

function Card({ branch, className = '', style }) {
  const office = branch.type === 'office';
  return (
    <article
      className={`rounded-2xl border border-forest/10 bg-white p-7 shadow-soft ${className}`}
      style={style}
    >
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
        {office ? <MapPin size={13} aria-hidden="true" /> : <Globe size={13} aria-hidden="true" />}
        {office ? 'Office' : 'Online'}
      </p>
      <h3 className="mt-3 font-display text-[26px] leading-none text-forest">{branch.city}</h3>

      {office ? (
        <>
          <address className="mt-4 not-italic text-[15px] leading-relaxed text-charcoal/75">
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
        <p className="mt-4 text-[15px] leading-relaxed text-charcoal/75">
          Online consultations · Visit our Delhi office
        </p>
      )}

      <a
        href={branchPath(branch)}
        className="group mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-terracotta transition-colors hover:text-terracotta-700"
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

export default function LocationsSection() {
  const [region, setRegion] = useState('india');
  const list = BRANCHES_SORTED.filter((b) => b.region === region);
  const [activeId, setActiveId] = useState(list[0]?.id);

  // Keep the active card valid when switching tabs.
  const active = list.find((b) => b.id === activeId) ?? list[0];

  const switchRegion = (key) => {
    setRegion(key);
    const next = BRANCHES_SORTED.filter((b) => b.region === key);
    setActiveId(next[0]?.id);
  };

  return (
    <section id="locations" className="bg-ivory py-20 sm:py-24 lg:py-32">
      <div className="container">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta/40" />
            Where we work
          </p>
          <h2 className="max-w-[22ch] text-display-md text-balance text-forest">
            Our offices and the cities we serve
          </h2>
          <p className="mt-5 max-w-prose text-[16px] leading-relaxed text-charcoal/70">
            Our only Italy Education Consultants office is in Rajouri Garden, New Delhi. Students
            everywhere else are guided online, and are always welcome to visit.
          </p>
        </Reveal>

        {/* Region tabs */}
        <Reveal delay={80} className="mt-9">
          <div role="tablist" aria-label="Locations by region" className="inline-flex rounded-full border border-forest/15 p-1">
            {REGIONS.map((r) => (
              <button
                key={r.key}
                type="button"
                role="tab"
                aria-selected={region === r.key}
                onClick={() => switchRegion(r.key)}
                className={`rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors duration-300 ${
                  region === r.key ? 'bg-forest text-ivory' : 'text-charcoal/65 hover:text-forest'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-14">
          {/* ---- List (two columns on desktop) ---- */}
          <Reveal>
            <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {list.map((b) => {
                const isActive = active?.id === b.id;
                return (
                  <li key={b.id}>
                    <a
                      href={branchPath(b)}
                      onMouseEnter={() => setActiveId(b.id)}
                      onFocus={() => setActiveId(b.id)}
                      className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 ${
                        isActive ? 'bg-white' : 'hover:bg-white/60'
                      }`}
                    >
                      <Dot office={b.type === 'office'} />
                      <span>
                        <span className="block text-[15.5px] font-semibold text-forest">
                          {b.city}
                        </span>
                        <span className="block text-[13px] text-charcoal/55">
                          {b.type === 'office' ? 'Office' : 'Online'}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={LOCATIONS_HUB}
              className="group mt-7 inline-flex items-center gap-2 text-[14.5px] font-semibold text-terracotta transition-colors hover:text-terracotta-700"
            >
              View all locations
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
              />
            </a>
          </Reveal>

          {/* ---- Card stack (desktop) ---- */}
          <Reveal delay={120} className="relative hidden min-h-[320px] lg:block">
            {list.slice(0, 4).map((b, i) => {
              const isActive = active?.id === b.id;
              return (
                <Card
                  key={b.id}
                  branch={b}
                  className={`absolute inset-x-0 top-0 transition-all duration-500 ease-premium ${
                    isActive ? 'z-20 opacity-100' : 'z-10 opacity-0'
                  }`}
                  style={{
                    transform: isActive
                      ? 'rotate(0deg) translateY(0)'
                      : `rotate(${(i % 2 ? 1 : -1) * 2}deg) translateY(${8 + i * 4}px)`,
                  }}
                />
              );
            })}
            {/* The active card may be outside the first four; render it too. */}
            {active && list.indexOf(active) > 3 && (
              <Card branch={active} className="absolute inset-x-0 top-0 z-20" />
            )}
          </Reveal>
        </div>

        {/* ---- Mobile: swipe row ---- */}
        <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 lg:hidden">
          {list.map((b) => (
            <Card key={b.id} branch={b} className="w-[78vw] shrink-0 snap-start sm:w-[320px]" />
          ))}
        </div>
      </div>
    </section>
  );
}
