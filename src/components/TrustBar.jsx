import { Star } from 'lucide-react';
import Counter from './ui/Counter';
import Reveal from './ui/Reveal';
import {
  STATS,
  PARTNER_UNIVERSITIES,
  GOOGLE_RATING,
  GOOGLE_REVIEWS_URL,
} from '../data/site';

/**
 * Trust bar — brief 2.1 B.
 *
 * The four figures are owner-verified. The Google rating and the partner
 * university strip each render only when real data exists for them, so the
 * section never shows an invented rating or an unearned partnership.
 */
export default function TrustBar() {
  return (
    <section aria-label="Key figures" className="border-y border-forest/10 bg-white">
      <div className="container py-12 sm:py-14">
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 90}
              className="px-2 text-center lg:border-l lg:border-forest/10 lg:first:border-l-0"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  unit={stat.unit}
                  className="block font-display text-[clamp(2rem,4vw,2.9rem)] leading-none text-forest"
                />
                <span className="mt-3 block text-[12.5px] font-medium uppercase tracking-[0.14em] text-charcoal/55">
                  {stat.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>

        {/* Live Google rating — hidden until a real figure is set. */}
        {GOOGLE_RATING && (
          <Reveal className="mt-10 flex justify-center border-t border-forest/10 pt-8">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-forest/15 px-5 py-2.5 text-[14px] text-charcoal/75 transition-colors hover:border-forest hover:text-forest"
            >
              <span aria-hidden="true" className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className="fill-terracotta text-terracotta" />
                ))}
              </span>
              <span className="font-semibold text-forest">{GOOGLE_RATING.stars}</span>
              on Google
              {GOOGLE_RATING.count ? ` · ${GOOGLE_RATING.count} reviews` : ''}
            </a>
          </Reveal>
        )}

        {/* Partner universities — hidden until real partners are supplied. */}
        {PARTNER_UNIVERSITIES.length > 0 && (
          <Reveal className="mt-10 border-t border-forest/10 pt-8">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/45">
              Partner universities
            </p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {PARTNER_UNIVERSITIES.map((uni) => (
                <li key={uni.name}>
                  {uni.logo ? (
                    <img
                      src={uni.logo}
                      alt={uni.name}
                      loading="lazy"
                      className="h-9 w-auto opacity-70 transition-opacity hover:opacity-100"
                    />
                  ) : (
                    <span className="text-[15px] text-charcoal/65">{uni.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
