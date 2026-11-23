import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SmartImage from './ui/SmartImage';
import Reveal from './ui/Reveal';
import { STUDY_CITIES } from '../data/studyCities';

/**
 * ---------------------------------------------------------------------------
 * "Six cities. One Italy-focused team."
 * ---------------------------------------------------------------------------
 * Desktop (lg and up): the section pins with position: sticky while vertical
 * scroll drives a horizontal track of portrait cards right to left. The card
 * nearest the centre scales up slightly; its neighbours sit back and tilt. A
 * thin progress line tracks position.
 *
 * Under lg, or with a coarse pointer, or with prefers-reduced-motion: no
 * pinning and no scroll-jacking at all — the same cards render as a native
 * scroll-snap swipe row.
 *
 * Only transform and opacity are animated. One passive scroll listener,
 * coalesced through requestAnimationFrame.
 * ---------------------------------------------------------------------------
 */

const CARD_COUNT = STUDY_CITIES.length;

function Card({ city, active }) {
  return (
    <article
      className={`relative flex h-full w-[78vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[1.75rem] bg-forest-800 transition-[transform,opacity] duration-500 ease-premium sm:w-[340px] lg:w-[360px] ${
        active ? 'lg:scale-100 lg:opacity-100' : 'lg:scale-[0.93] lg:opacity-80'
      }`}
      style={{ aspectRatio: '3 / 4' }}
    >
      <SmartImage
        image={city.image}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-transparent"
      />

      <div className="relative p-7">
        <span className="inline-flex rounded-full border border-ivory/25 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-sage">
          {city.badge}
        </span>

        <h3 className="mt-4 font-display text-[34px] leading-none text-ivory">{city.city}</h3>
        <p className="mt-2.5 max-w-[28ch] text-[14.5px] leading-relaxed text-sage/85">
          {city.tagline}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {city.chips.map((c) => (
            <li
              key={c}
              className="rounded-full bg-ivory/10 px-3 py-1 text-[12px] text-sage/90 backdrop-blur-sm"
            >
              {c}
            </li>
          ))}
        </ul>

        <a
          href={city.href}
          aria-label={`Study in ${city.city} — read the related guide`}
          className="mt-6 grid h-11 w-11 place-items-center rounded-full border border-ivory/30 text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-forest"
        >
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function StudyCities() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wide = window.matchMedia('(min-width: 1024px)');

    const decide = () => setPinned(wide.matches && !coarse && !reduce);
    decide();
    wide.addEventListener('change', decide);
    return () => wide.removeEventListener('change', decide);
  }, []);

  // How far the track must travel so the last card finishes on screen.
  // Measured after layout rather than read during render, so the first paint
  // is correct and a resize recalculates it.
  useEffect(() => {
    if (!pinned) {
      setTravel(0);
      return;
    }
    const measure = () => {
      const t = trackRef.current;
      if (!t) return;
      setTravel(Math.max(t.scrollWidth - window.innerWidth + 96, 0));
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    const imgs = [...(trackRef.current?.querySelectorAll('img') || [])];
    imgs.forEach((i) => i.addEventListener('load', measure, { once: true }));
    return () => window.removeEventListener('resize', measure);
  }, [pinned]);

  useEffect(() => {
    if (!pinned) {
      setProgress(0);
      return;
    }
    const el = wrapRef.current;
    if (!el) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      setProgress(p);
      setActiveIndex(Math.round(p * (CARD_COUNT - 1)));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pinned]);

  const heading = (
    <Reveal className="max-w-[30ch]">
      <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">
        <span aria-hidden="true" className="h-px w-8 bg-terracotta/40" />
        Study destinations in Italy
      </p>
      <h2 className="text-display-md text-balance text-forest">
        Six cities.{' '}
        <span className="block font-display italic text-forest/70">One Italy-focused team.</span>
      </h2>
      <p className="mt-5 max-w-prose text-[16px] leading-relaxed text-charcoal/70">
        Where you study in Italy shapes your fees, your rent and the industries on your doorstep.
        These are the cities our students choose most often.
      </p>
    </Reveal>
  );

  /* ---------------- Mobile / reduced motion: plain swipe row ---------------- */
  if (!pinned) {
    return (
      <section id="cities" className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="container">{heading}</div>
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-6 lg:px-10">
          {STUDY_CITIES.map((c) => (
            <Card key={c.id} city={c} active />
          ))}
        </div>
      </section>
    );
  }

  /* ---------------- Desktop: pinned horizontal track ---------------- */
  return (
    <section id="cities" className="bg-white">
      {/* Tall wrapper gives the pinned panel something to scroll through. */}
      <div ref={wrapRef} style={{ height: `${CARD_COUNT * 55}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="container">{heading}</div>

          <div className="mt-10 overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-6 pl-10 will-change-transform"
              style={{ transform: `translate3d(${-progress * travel}px, 0, 0)` }}
            >
              {STUDY_CITIES.map((c, i) => (
                <Card key={c.id} city={c} active={i === activeIndex} />
              ))}
            </div>
          </div>

          {/* Progress line */}
          <div className="container mt-8">
            <div className="h-px w-full bg-forest/10" role="presentation">
              <div
                className="h-px bg-terracotta transition-[width] duration-150 ease-linear"
                style={{ width: `${Math.max(progress * 100, 4)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
