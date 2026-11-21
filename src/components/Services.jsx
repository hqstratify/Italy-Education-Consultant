import {
  ClipboardCheck,
  GraduationCap,
  FileCheck,
  Coins,
  Stamp,
  Landmark,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import Section, { Eyebrow } from './ui/Section';
import Reveal from './ui/Reveal';
import SmartImage from './ui/SmartImage';
import { IMAGES } from '../data/images';
import { SERVICE_CARDS, GUIDE_LINKS, COUNSELLING_ANCHOR } from '../data/site';

const ICONS = { ClipboardCheck, GraduationCap, FileCheck, Coins, Stamp, Landmark };

/**
 * Services (brief 2.1 C) and Free guides (2.1 D).
 *
 * Each card describes a real service, so all six always render. A card
 * becomes a link only once its page is published — see CONTENT_PAGES in
 * site.js. That way the homepage never points at a page that does not exist.
 */
export default function Services() {
  const anyServiceLive = SERVICE_CARDS.some((s) => s.href);
  const anyGuideLive = GUIDE_LINKS.some((g) => g.href);

  return (
    <Section id="services" tone="white">
      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-forest-800 shadow-soft">
            <SmartImage image={IMAGES.services} className="h-full w-full object-cover" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-forest/55 via-forest/5 to-transparent"
            />
            <p className="absolute bottom-6 left-6 right-6 font-display text-[19px] leading-snug text-ivory">
              Six services. One continuous journey.
            </p>
          </div>
        </Reveal>

        <Reveal delay={90} className="order-1 lg:order-2">
          <Eyebrow>How We Help</Eyebrow>
          <h2 className="max-w-[20ch] text-display-md text-balance text-forest lg:max-w-none">
            Our services for studying in Italy
          </h2>
          <p className="mt-6 max-w-prose text-[16.5px] leading-relaxed text-charcoal/70 text-pretty">
            Studying in Italy is a sequence, not a single decision. As Italy study consultants in
            Delhi, we run each stage in order — admission, Declaration of Value, pre-enrolment,
            scholarship and visa — so you always know which stage you are in and what is due next.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={COUNSELLING_ANCHOR} className="btn-accent group">
              Book free profile check
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
              />
            </a>
            <a href="#process" className="btn-secondary">
              See the Six-Step Roadmap
            </a>
          </div>
        </Reveal>
      </div>

      {/* ---------------- Service cards ---------------- */}
      <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {SERVICE_CARDS.map((service, i) => {
          const Icon = ICONS[service.icon] ?? GraduationCap;
          const number = String(i + 1).padStart(2, '0');
          const Wrapper = service.href ? 'a' : 'div';

          return (
            <Reveal key={service.id} as="li" delay={(i % 3) * 100}>
              <Wrapper
                {...(service.href ? { href: service.href } : {})}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-ivory/60 p-8 transition-all duration-500 ease-premium ${
                  service.href
                    ? 'hover:-translate-y-1.5 hover:border-forest/20 hover:bg-white hover:shadow-lift'
                    : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-5 font-display text-[86px] leading-none text-forest/[0.045] transition-colors duration-500 group-hover:text-terracotta/[0.09]"
                >
                  {number}
                </span>

                <div className="relative mb-7 flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest/[0.07] text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-ivory">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-[15px] tracking-widest text-forest/30 transition-colors duration-500 group-hover:text-terracotta"
                  >
                    {number}
                  </span>
                </div>

                <h3 className="relative text-[21px] leading-snug text-forest">{service.title}</h3>
                <p className="relative mt-3 flex-1 text-[15px] leading-relaxed text-charcoal/65">
                  {service.blurb}
                </p>

                {service.href && (
                  <span className="relative mt-7 inline-flex items-center gap-2 self-start text-[13.5px] font-semibold text-terracotta">
                    Read the guide
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                )}
              </Wrapper>
            </Reveal>
          );
        })}
      </ul>

      {!anyServiceLive && (
        <Reveal className="mt-8 text-center">
          <a href={COUNSELLING_ANCHOR} className="btn-secondary">
            Ask us about any of these services
          </a>
        </Reveal>
      )}

      {/* ---------------- Free guides (brief 2.1 D) ---------------- */}
      <div className="mt-20 border-t border-forest/10 pt-14">
        <Reveal>
          <Eyebrow>Free Guides</Eyebrow>
          <h2 className="max-w-[20ch] text-display-md text-balance text-forest">Free guides</h2>
          <p className="mt-5 max-w-prose text-[16px] leading-relaxed text-charcoal/70">
            Plain-English guides to the parts of the Italian process that catch Indian students
            out — costs, scholarships, documents and the visa.
          </p>
        </Reveal>

        <ul className="mt-9 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_LINKS.map((guide, i) => (
            <Reveal as="li" key={guide.id} delay={(i % 3) * 60}>
              {guide.href ? (
                <a
                  href={guide.href}
                  className="group inline-flex items-start gap-2.5 py-1.5 text-[15.5px] text-charcoal/80 transition-colors hover:text-forest"
                >
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-terracotta transition-transform duration-300 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  {guide.title}
                </a>
              ) : (
                <span className="inline-flex items-start gap-2.5 py-1.5 text-[15.5px] text-charcoal/55">
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-terracotta/50"
                  />
                  {guide.title}
                </span>
              )}
            </Reveal>
          ))}
        </ul>

        {!anyGuideLive && (
          <Reveal className="mt-7">
            <p className="text-[14px] leading-relaxed text-charcoal/55">
              These guides are being published between December 2026 and February 2027. In the
              meantime, ask us anything on the enquiry form below — we answer the same questions
              every day.
            </p>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
