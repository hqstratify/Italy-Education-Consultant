import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plane } from 'lucide-react';
import Reveal from './ui/Reveal';
import { COUNSELLING_ANCHOR } from '../data/site';
import { JOURNEY_STEPS } from '../data/journey';

/**
 * ---------------------------------------------------------------------------
 * "From dream to destination" — five checkpoints
 * ---------------------------------------------------------------------------
 * Replaces the visual presentation of the old process timeline. The meaning
 * is unchanged: the same five-stage journey, now drawn as a path.
 *
 * Desktop: the section pins; scroll draws an SVG wave left to right via
 * stroke-dashoffset, with a plane travelling along it (getPointAtLength) and
 * rotated to follow the tangent. Checkpoints 1/3/5 sit low, 2/4 sit high, and
 * each activates as the plane reaches it.
 *
 * Mobile / reduced motion: no pinning. A vertical line on the left draws as
 * the section scrolls, checkpoints stack and reveal in order, and the plane
 * moves down the line.
 * ---------------------------------------------------------------------------
 */

/* ---------------------------------------------------------------------------
 * SVG geometry
 * ---------------------------------------------------------------------------
 * The viewBox is deliberately wider and taller than the wave it contains. The
 * path runs from x 150 to x 1050 inside a 1200-unit box, which leaves 150
 * units of gutter at each end — enough for half a label block (130) plus
 * breathing room. That is what stops the first and last checkpoint captions
 * being clipped by the edge of the box.
 *
 * Vertically the same logic: the wave occupies y 180–280, so there is room for
 * a full label block above the high points and below the low points without
 * either crossing the curve or running past the bottom edge.
 * ------------------------------------------------------------------------- */
const VB_W = 1200;
const VB_H = 480;
const LOW = 280;
const HIGH = 180;
const PATH_D =
  'M 150 280 C 240 280, 285 180, 375 180 S 510 280, 600 280 S 735 180, 825 180 S 960 280, 1050 280';

/** x positions of the five checkpoints, and whether each sits low or high. */
const POINTS = [
  { x: 150, y: LOW, low: true },
  { x: 375, y: HIGH, low: false },
  { x: 600, y: LOW, low: true },
  { x: 825, y: HIGH, low: false },
  { x: 1050, y: LOW, low: true },
];

/**
 * Label block size. One foreignObject per checkpoint holds the whole caption
 * (eyebrow + title + body) so the browser does the text layout and the three
 * lines can never drift apart or collide with each other.
 *
 * LABEL_GAP is measured from the marker centre, so the real clearance from the
 * r=16 plane bubble is LABEL_GAP - 16 = 14 units. High labels are bottom-
 * aligned and low labels top-aligned, which means they grow away from the
 * curve as text wraps rather than into it.
 */
const LABEL_W = 260;
const LABEL_H = 148;
const LABEL_GAP = 30;

function Checkpoint({ step, index, active }) {
  const p = POINTS[index];
  const labelAbove = !p.low;
  return (
    <g className={`transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-35'}`}>
      {/* ring marker */}
      <circle cx={p.x} cy={p.y} r="13" className="fill-ivory" />
      <circle
        cx={p.x}
        cy={p.y}
        r="13"
        className={`transition-all duration-500 ${
          active ? 'fill-terracotta stroke-terracotta' : 'fill-ivory stroke-forest/30'
        }`}
        strokeWidth="2.5"
      />
      {active && <circle cx={p.x} cy={p.y} r="4.5" className="fill-ivory" />}

      {/* label — a single block, bottom-aligned above the curve and
          top-aligned below it, so nothing can overlap the path or the plane */}
      <foreignObject
        x={p.x - LABEL_W / 2}
        y={labelAbove ? p.y - LABEL_GAP - LABEL_H : p.y + LABEL_GAP}
        width={LABEL_W}
        height={LABEL_H}
      >
        <div
          className={`flex h-full flex-col px-2 text-center ${
            labelAbove ? 'justify-end' : 'justify-start'
          }`}
        >
          <p
            className="text-[11px] font-bold uppercase text-terracotta"
            style={{ letterSpacing: '0.18em' }}
          >
            {`Step 0${index + 1}`}
          </p>
          <h3 className="mt-1 font-display text-[17px] leading-tight text-forest">{step.title}</h3>
          <p className="mt-1.5 text-[12.5px] leading-snug text-charcoal/65">{step.body}</p>
        </div>
      </foreignObject>
    </g>
  );
}

export default function JourneyPath() {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [progress, setProgress] = useState(0);
  const [len, setLen] = useState(0);
  const [plane, setPlane] = useState({ x: POINTS[0].x, y: POINTS[0].y, angle: 0 });

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wide = window.matchMedia('(min-width: 1024px)');
    const decide = () => setPinned(wide.matches && !coarse && !reduce);
    decide();
    wide.addEventListener('change', decide);
    return () => wide.removeEventListener('change', decide);
  }, []);

  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, [pinned]);

  useEffect(() => {
    if (!pinned) {
      setProgress(1); // show the finished state when not animating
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
      setProgress(Math.min(Math.max(-rect.top / scrollable, 0), 1));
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

  // Move the plane along the path and rotate it to the tangent.
  useEffect(() => {
    const path = pathRef.current;
    if (!path || !len) return;
    const d = Math.min(Math.max(progress, 0), 1) * len;
    const pt = path.getPointAtLength(d);
    const ahead = path.getPointAtLength(Math.min(d + 6, len));
    const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
    setPlane({ x: pt.x, y: pt.y, angle });
  }, [progress, len]);

  // A checkpoint lights up once the plane has reached its x position.
  const reached = POINTS.map((p) => plane.x >= p.x - 6);

  const heading = (
    <Reveal className="max-w-[34ch]">
      <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">
        <span aria-hidden="true" className="h-px w-8 bg-terracotta/40" />
        Your roadmap
      </p>
      <h2 className="text-display-md text-balance text-forest">
        From dream to destination.{' '}
        <span className="block font-display italic text-forest/70">Five checkpoints.</span>
      </h2>
    </Reveal>
  );

  /* ---------------- Mobile / reduced motion: vertical line ---------------- */
  if (!pinned) {
    return (
      <section id="process" className="bg-ivory py-20 sm:py-24">
        <div className="container">
          {heading}
          <ol className="relative mt-12 space-y-10 pl-12">
            {/* the line */}
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-forest via-forest/50 to-terracotta"
            />
            {JOURNEY_STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-12 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-terracotta bg-ivory"
                >
                  {i === JOURNEY_STEPS.length - 1 ? (
                    <Plane size={15} className="text-terracotta" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-terracotta" />
                  )}
                </span>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
                  {`Step 0${i + 1}`}
                </p>
                <h3 className="mt-1.5 font-display text-[22px] leading-snug text-forest">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-charcoal/70">
                  {s.body}
                </p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-12">
            <a href={COUNSELLING_ANCHOR} className="btn-accent group">
              Start With a Free Consultation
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

  /* ---------------- Desktop: pinned wave ---------------- */
  return (
    <section id="process" className="bg-ivory">
      <div ref={wrapRef} style={{ height: '320vh' }}>
        {/* pt clears the fixed 76px header: the panel is centred in the
            viewport, and without it the eyebrow sits under the navbar. */}
        <div className="sticky top-0 flex h-screen flex-col justify-center pt-[76px]">
          <div className="container">{heading}</div>

          <div className="container mt-6">
            <svg
              viewBox={`0 0 ${VB_W} ${VB_H}`}
              className="h-auto w-full"
              role="img"
              aria-label="Five checkpoints from your first profile assessment to arrival in Italy"
            >
              <defs>
                <linearGradient id="journeyStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#12372A" />
                  <stop offset="55%" stopColor="#8FAC97" />
                  <stop offset="100%" stopColor="#B9583C" />
                </linearGradient>
              </defs>

              {/* faint full path */}
              <path d={PATH_D} fill="none" stroke="#12372A" strokeOpacity="0.12" strokeWidth="3" />

              {/* drawn path */}
              <path
                ref={pathRef}
                d={PATH_D}
                fill="none"
                stroke="url(#journeyStroke)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{
                  strokeDasharray: len || undefined,
                  strokeDashoffset: len ? len - progress * len : undefined,
                }}
              />

              {JOURNEY_STEPS.map((s, i) => (
                <Checkpoint key={s.title} step={s} index={i} active={reached[i]} />
              ))}

              {/* plane — an inline path, not the lucide component, so it stays a
                  child of this SVG rather than nesting a second <svg> */}
              <g
                transform={`translate(${plane.x} ${plane.y}) rotate(${plane.angle})`}
                aria-hidden="true"
              >
                <circle r="16" className="fill-forest" />
                {/* A dart whose apex sits at +x. The group is rotated to the
                    path tangent, so the apex always points the way the marker
                    is travelling — left to right. The old path had its apex at
                    -x, which made the marker appear to fly backwards. */}
                <path
                  d="M 7.5 0 L -6 -5 L -2.5 0 L -6 5 Z"
                  fill="#F8F5EE"
                  stroke="#F8F5EE"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>

          <div className="container mt-4">
            <a href={COUNSELLING_ANCHOR} className="btn-accent group">
              Start With a Free Consultation
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
