import { useEffect, useRef, useState } from 'react';
import { Quote, Star, ExternalLink } from 'lucide-react';
import Reveal from './ui/Reveal';
import GoogleGlyph from './ui/GoogleGlyph';
import { TESTIMONIALS, GOOGLE_REVIEWS_URL, GOOGLE_RATING } from '../data/site';

/**
 * ---------------------------------------------------------------------------
 * STUDENT REVIEWS — a continuous right-to-left marquee of Google reviews
 * ---------------------------------------------------------------------------
 * Third of the three proof rows, and it loops exactly like the other two:
 * the content is rendered twice and the track animates to translateX(-50%),
 * so the frame at the end of a cycle is pixel-identical to the frame at the
 * start. Spacing is a right margin on each card and never a flex `gap`,
 * because N cards carry only N-1 gaps, which leaves the two halves unequal
 * and puts a visible jump in the loop once per cycle. Timing must stay
 * linear or the row stalls into the join.
 *
 * WHY THE SET IS DOUBLED FIRST
 * There are only five reviews. Two copies of five would make each half about
 * 2,100px, which is narrower than a large desktop viewport, so the same card
 * would be on screen twice at once. The set is therefore repeated to ten and
 * THAT is duplicated: each half is ~4,300px, wider than any ordinary screen,
 * while the -50% maths is unchanged. If reviews are added, drop SET_REPEAT
 * back to 1 once there are enough of them to fill a half on their own.
 *
 * Cards are a fixed width and stretch to the tallest in the row, so quotes
 * of different lengths do not make the row ragged.
 * ---------------------------------------------------------------------------
 */

/** How many times the review list is repeated before the track is duplicated. */
const SET_REPEAT = 2;

function ReviewCard({ review, duplicate = false }) {
  return (
    <figure
      className="mr-5 flex w-[300px] shrink-0 snap-start flex-col rounded-2xl border border-forest/10 bg-white p-7 transition-shadow duration-500 hover:shadow-soft sm:mr-6 sm:w-[360px] lg:w-[400px]"
      aria-hidden={duplicate ? 'true' : undefined}
    >
      <div className="flex items-center justify-between">
        <Quote size={24} aria-hidden="true" className="text-terracotta/35" />
        <span aria-hidden="true" className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} size={12} className="fill-terracotta/70 text-terracotta/70" />
          ))}
        </span>
      </div>

      <blockquote className="mt-5 flex-1 text-[15.5px] leading-relaxed text-charcoal/75 text-pretty">
        “{review.quote}”
      </blockquote>

      <figcaption className="mt-7 flex items-center gap-3.5 border-t border-forest/10 pt-6">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest/[0.07] font-display text-[15px] tracking-wide text-forest"
        >
          {review.initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[14px] font-semibold text-forest">
            {review.name}
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-charcoal/50">
            <GoogleGlyph size={12} />
            {review.meta}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [armed, setArmed] = useState(false);

  // The row only animates once it is near. Text needs no preloading, but an
  // off-screen transform running for the whole page is wasted work.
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
      { rootMargin: '500px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const set = Array.from({ length: SET_REPEAT }, () => TESTIMONIALS).flat();
  const track = [...set, ...set];

  return (
    <section
      ref={sectionRef}
      id="stories"
      className="relative overflow-hidden bg-ivory py-20 sm:py-24 lg:py-32"
    >
      <div className="container">
        <Reveal className="max-w-[48ch]">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta/40" />
            Student reviews
          </p>
          <h2 className="text-display-md text-balance text-forest">
            Their Italy journey started{' '}
            <span className="block font-display italic text-charcoal/55">
              with a conversation too.
            </span>
          </h2>
          <p className="mt-6 text-[16.5px] leading-relaxed text-charcoal/70 text-pretty">
            Reviews students have left on our Google Business Profile, in their own words.
          </p>

          {GOOGLE_RATING && (
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-forest/10 bg-white px-4 py-2 text-[13.5px] text-charcoal/70">
              <GoogleGlyph size={15} />
              <span className="font-semibold text-forest">{GOOGLE_RATING.stars}</span>
              <span aria-hidden="true" className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={11} className="fill-terracotta/70 text-terracotta/70" />
                ))}
              </span>
              {GOOGLE_RATING.count ? `from ${GOOGLE_RATING.count} Google reviews` : 'on Google'}
            </p>
          )}
        </Reveal>
      </div>

      {/* Full-bleed track. The viewport scrolls on touch and when motion is
          reduced; the inner track animates when it is not. */}
      <div
        className="no-scrollbar relative mt-12 flex snap-x snap-mandatory overflow-x-auto py-2 pl-5 sm:mt-14"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, #000 5rem, #000 calc(100% - 5rem), transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, #000 5rem, #000 calc(100% - 5rem), transparent)',
        }}
      >
        {/* No padding and no gap on the track itself: both would make the two
            halves unequal and put a jump in the loop. The viewport carries
            the inset instead. `items-stretch` keeps every card the height of
            the tallest quote. */}
        <div
          className={`flex w-max items-stretch hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] ${
            armed ? 'animate-marquee-reviews' : ''
          }`}
        >
          {track.map((review, i) => (
            <ReviewCard
              key={`${review.name}-${i}`}
              review={review}
              duplicate={i >= set.length}
            />
          ))}
        </div>
      </div>

      <div className="container">
        <Reveal className="mt-12 flex justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Read all our Google reviews
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
