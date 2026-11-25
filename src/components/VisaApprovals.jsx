import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Reveal from './ui/Reveal';
import { COUNSELLING_ANCHOR } from '../data/site';
import { VISA_APPROVALS } from '../data/visas';

/**
 * ---------------------------------------------------------------------------
 * VISA APPROVALS — a continuous right-to-left marquee of issued visas
 * ---------------------------------------------------------------------------
 * HOW THE LOOP IS SEAMLESS
 * The track renders the list twice and animates from translateX(0) to
 * translateX(-50%). At -50% the second copy sits exactly where the first
 * copy started, so the frame at the end of the cycle is pixel-identical to
 * the frame at the start and the restart is invisible. The timing function
 * must be `linear`: any easing makes the track visibly slow down into the
 * join and lurch out of it.
 *
 * Two details keep it gap-free. The track is `w-max`, so it is exactly as
 * wide as its content rather than stretching to the container and spreading
 * the cards out. And the gap between cards is applied inside the track, not
 * between the two copies, so the spacing across the join matches the
 * spacing everywhere else.
 *
 * MOTION AND INPUT
 * The row pauses on hover and on keyboard focus, so anyone can stop it to
 * read a document. Under `prefers-reduced-motion` the global rule in
 * index.css disables the animation; the track then stays put and the row
 * becomes an ordinary horizontal scroller, which is why `overflow-x-auto`
 * and scroll-snap are on the viewport element rather than `overflow-hidden`.
 *
 * WHAT IS SHOWN
 * Redacted copies only (see src/data/visas.js). The heading and the footnote
 * state plainly that these are past approvals and not a promise: the site's
 * content rules forbid implying a guaranteed visa, and a wall of approvals
 * is exactly the place that could be read that way.
 * ---------------------------------------------------------------------------
 */

function VisaCard({ visa, duplicate = false, armed }) {
  return (
    <figure
      // Spacing is a right margin on every card, never a flex `gap`. A gap
      // sits BETWEEN items, so N cards carry only N-1 gaps and the two halves
      // of the track end up unequal — translateX(-50%) then lands a few
      // pixels off and the loop visibly jumps once per cycle. A trailing
      // margin on each card makes every slot exactly cardWidth + margin, so
      // half the track is exactly 11 slots.
      className="group mr-6 w-[260px] shrink-0 snap-start sm:mr-8 sm:w-[320px] lg:w-[380px]"
      aria-hidden={duplicate ? 'true' : undefined}
    >
      <div className="aspect-[760/457] overflow-hidden rounded-xl border border-ivory/15 bg-ivory/5 shadow-lift transition-all duration-500 ease-premium group-hover:-translate-y-1.5 group-hover:border-ivory/30">
        {/* Rendered only once the section is near, then all at once. Plain
            loading="lazy" cannot serve a marquee: the cards off to the right
            sit outside the scroll viewport, the browser does not fetch them
            until the transform brings them in, and they arrive blank. The
            frame keeps its aspect ratio either way, so nothing shifts. */}
        {armed && (
          <img
            src={visa.src}
            alt={duplicate ? '' : visa.alt}
            width={760}
            height={457}
            decoding="async"
            className="block h-full w-full object-cover"
          />
        )}
      </div>
      <figcaption className="mt-3 flex items-center gap-2 px-0.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-sage/60">
        <span className="h-px w-4 bg-terracotta/50" aria-hidden="true" />
        Type D · {visa.issuedIn} · {visa.issued}
      </figcaption>
    </figure>
  );
}

export default function VisaApprovals() {
  // Rendered twice: the second pass is the one the loop lands on.
  const track = [...VISA_APPROVALS, ...VISA_APPROVALS];

  const sectionRef = useRef(null);
  const [armed, setArmed] = useState(false);

  // Fetch the whole set in one go, a screenful before the section arrives.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setArmed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: '700px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="visa-approvals"
      className="grain overflow-hidden bg-forest py-20 sm:py-24 lg:py-28"
    >
      <div className="container">
        <Reveal className="max-w-[46ch]">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta-400">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-400/40" />
            Visa approvals
          </p>
          <h2 className="text-display-md text-balance text-ivory">
            Italian student visas,{' '}
            <span className="block font-display italic text-sage/70">already stamped.</span>
          </h2>
          <p className="mt-6 text-[16.5px] leading-relaxed text-sage/80 text-pretty">
            Type D study visas issued by Italian consular posts in India for students we have
            worked with. Names, photographs and document numbers are redacted.
          </p>
        </Reveal>
      </div>

      {/* Full-bleed track. The viewport scrolls on touch and when motion is
          reduced; the inner track animates when it is not. */}
      <div
        className="no-scrollbar relative mt-12 flex snap-x snap-mandatory overflow-x-auto pl-5 sm:mt-14"
        style={{
          // Feathered edges, so cards enter and leave instead of being cut off.
          maskImage:
            'linear-gradient(to right, transparent, #000 5rem, #000 calc(100% - 5rem), transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, #000 5rem, #000 calc(100% - 5rem), transparent)',
        }}
      >
        {/* No padding and no gap on the track itself: both would make the
            two halves unequal and put a jump in the loop. The viewport below
            carries the inset instead. */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
          {track.map((visa, i) => (
            <VisaCard
              key={`${visa.id}-${i}`}
              visa={visa}
              duplicate={i >= VISA_APPROVALS.length}
              armed={armed}
            />
          ))}
        </div>
      </div>

      <div className="container">
        <Reveal className="mt-12 flex flex-col gap-6 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex max-w-[58ch] items-start gap-2.5 text-[13.5px] leading-relaxed text-sage/55">
            <ShieldCheck size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
            These are past approvals, shown with permission. Every visa decision rests with the
            Embassy, and no consultancy can guarantee one. What we can do is prepare a file that
            gives yours the best chance.
          </p>
          <a href={COUNSELLING_ANCHOR} className="btn-accent group shrink-0">
            Start your visa file
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
