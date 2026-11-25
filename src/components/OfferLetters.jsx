import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, GraduationCap, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import Reveal from './ui/Reveal';
import { COUNSELLING_ANCHOR } from '../data/site';
import { OFFER_LETTERS } from '../data/offerLetters';

/**
 * ---------------------------------------------------------------------------
 * OFFER LETTERS — a continuous right-to-left marquee of admission offers
 * ---------------------------------------------------------------------------
 * The loop works the same way as the visa row (see VisaApprovals.jsx): the
 * list is rendered twice and the track animates to translateX(-50%), so the
 * last frame of a cycle is pixel-identical to the first. Spacing is a right
 * margin on each card and never a flex `gap`, because N cards carry only N-1
 * gaps, which makes the two halves unequal and puts a visible jump in the
 * loop once per cycle.
 *
 * WHY THERE IS A LIGHTBOX
 * These are whole A4 letters, not visa stickers. At card size the headline,
 * the university crest and the course are legible but the body text is not,
 * and no card size inside a horizontal row would fix that. Clicking a card
 * opens it at full width, which is what makes the letters readable rather
 * than merely visible. The marquee pauses while the lightbox is open.
 *
 * NO NAMES IN THE MARKUP. The students' first names are printed on the
 * graphics themselves, which is the business's own design, but captions and
 * alt text carry only the university and the course, so no name is indexable.
 * ---------------------------------------------------------------------------
 */

function OfferCard({ offer, duplicate = false, armed, onOpen, index }) {
  const label = `${offer.university}. ${offer.course}. Open larger.`;
  return (
    <figure className="group mr-5 w-[250px] shrink-0 snap-start sm:mr-7 sm:w-[290px] lg:w-[320px]">
      <button
        type="button"
        // The duplicate half is decorative: hiding it from assistive tech
        // stops every offer being announced twice, and taking it out of the
        // tab order stops the keyboard walking the same ten cards again.
        aria-hidden={duplicate ? 'true' : undefined}
        tabIndex={duplicate ? -1 : 0}
        onClick={() => onOpen(index)}
        aria-label={label}
        className="relative block w-full overflow-hidden rounded-xl bg-white shadow-lift ring-1 ring-forest/10 transition-all duration-500 ease-premium group-hover:-translate-y-1.5 group-hover:shadow-xl group-hover:ring-forest/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
      >
        {/* The frame holds its 4:5 ratio before the image arrives, so nothing
            on the page shifts when the set loads. */}
        <span className="block aspect-[4/5]">
          {armed && (
            <img
              src={offer.src}
              alt={duplicate ? '' : offer.alt}
              width={760}
              height={950}
              decoding="async"
              className="block h-full w-full object-cover"
            />
          )}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-forest/45 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-500 ease-premium group-hover:opacity-100"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ivory/95 text-forest shadow-soft">
            <Maximize2 size={15} />
          </span>
        </span>
      </button>
      <figcaption className="mt-3 px-0.5">
        <span className="block text-[13.5px] font-semibold leading-snug text-forest">
          {offer.university}
        </span>
        <span className="mt-1 block text-[12.5px] leading-snug text-charcoal/55">
          {offer.course}
        </span>
      </figcaption>
    </figure>
  );
}

/** Full-size view. Escape closes, arrows move, focus returns to the page. */
function Lightbox({ index, onClose, onStep }) {
  const closeRef = useRef(null);
  const offer = OFFER_LETTERS[index];

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onStep]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Admission offer, ${index + 1} of ${OFFER_LETTERS.length}`}
      className="fixed inset-0 z-[70] flex animate-fade-up items-center justify-center bg-forest/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-[min(92vw,760px)] flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* The full-resolution copy, not the card asset: at card width the
            body text of a letter is soft, and reading it is the whole point
            of opening one. */}
        <img
          src={offer.full}
          alt={offer.alt}
          width={1080}
          height={1350}
          className="min-h-0 w-full flex-1 rounded-xl bg-white object-contain shadow-lift"
        />
        <p className="mt-4 shrink-0 text-center text-[14px] text-ivory">
          <span className="font-semibold">{offer.university}</span>
          <span className="mx-2 text-sage/50" aria-hidden="true">
            ·
          </span>
          <span className="text-sage/80">{offer.course}</span>
        </p>
      </div>

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ivory/15 text-ivory transition-colors hover:bg-ivory/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
      >
        <X size={20} />
      </button>
      {[
        { dir: -1, Icon: ChevronLeft, side: 'left-2 sm:left-5', label: 'Previous offer' },
        { dir: 1, Icon: ChevronRight, side: 'right-2 sm:right-5', label: 'Next offer' },
      ].map(({ dir, Icon, side, label }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          onClick={(e) => {
            e.stopPropagation();
            onStep(dir);
          }}
          className={`absolute top-1/2 ${side} grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/15 text-ivory transition-colors hover:bg-ivory/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory`}
        >
          <Icon size={22} />
        </button>
      ))}
    </div>
  );
}

export default function OfferLetters() {
  const track = [...OFFER_LETTERS, ...OFFER_LETTERS];
  const sectionRef = useRef(null);
  const [armed, setArmed] = useState(false);
  const [open, setOpen] = useState(null);

  // Fetch the whole set in one go, a screenful before the section arrives.
  // Plain loading="lazy" cannot serve a marquee: the cards waiting off to the
  // right are outside the scroll viewport, so the browser does not fetch them
  // until the transform drags them in and they arrive blank.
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

  const step = useCallback(
    (dir) => setOpen((i) => (i + dir + OFFER_LETTERS.length) % OFFER_LETTERS.length),
    []
  );
  const close = useCallback(() => setOpen(null), []);

  return (
    <section
      ref={sectionRef}
      id="offer-letters"
      // Sage, not ivory: the reviews row immediately above is ivory, and two
      // ivory bands in a row read as one very long section with no edge.
      className="overflow-hidden bg-sage/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="container">
        <Reveal className="max-w-[48ch]">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta/40" />
            University offer letters
          </p>
          <h2 className="text-display-md text-balance text-forest">
            Admitted to Italy,{' '}
            <span className="block font-display italic text-charcoal/55">in writing.</span>
          </h2>
          <p className="mt-6 text-[16.5px] leading-relaxed text-charcoal/70 text-pretty">
            Offers of admission from Italian universities for students we have worked with, from
            Bologna and Catania to Palermo, Naples and Messina. Tap any letter to read it in full.
          </p>
        </Reveal>
      </div>

      {/* Full-bleed track. The viewport scrolls on touch and when motion is
          reduced; the inner track animates when it is not. */}
      <div
        className="no-scrollbar relative mt-12 flex snap-x snap-mandatory overflow-x-auto pl-5 sm:mt-14"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, #000 5rem, #000 calc(100% - 5rem), transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, #000 5rem, #000 calc(100% - 5rem), transparent)',
        }}
      >
        {/* No padding and no gap on the track itself: both would make the two
            halves unequal and put a jump in the loop. The viewport carries
            the inset instead. */}
        <div
          className={`flex w-max animate-marquee-offers py-2 hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] ${
            open !== null ? '[animation-play-state:paused]' : ''
          }`}
        >
          {track.map((offer, i) => (
            <OfferCard
              key={`${offer.id}-${i}`}
              offer={offer}
              duplicate={i >= OFFER_LETTERS.length}
              armed={armed}
              index={i % OFFER_LETTERS.length}
              onOpen={setOpen}
            />
          ))}
        </div>
      </div>

      <div className="container">
        <Reveal className="mt-12 flex flex-col gap-6 border-t border-forest/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex max-w-[60ch] items-start gap-2.5 text-[13.5px] leading-relaxed text-charcoal/55">
            <GraduationCap size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
            Genuine offers received by students we have guided, shown with permission and with
            personal details redacted. Several students hold more than one offer. Admission always
            rests with the university, and every profile is assessed on its own merits.
          </p>
          <a href={COUNSELLING_ANCHOR} className="btn-accent group shrink-0">
            Check your eligibility
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
            />
          </a>
        </Reveal>
      </div>

      {open !== null && <Lightbox index={open} onClose={close} onStep={step} />}
    </section>
  );
}
