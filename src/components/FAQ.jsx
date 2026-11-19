import { ArrowRight } from 'lucide-react';
import Section, { SectionHeading } from './ui/Section';
import Reveal from './ui/Reveal';
import FaqAccordion, { faqSchema } from './ui/FaqAccordion';
import { FAQS, COUNSELLING_ANCHOR } from '../data/site';

export default function FAQ() {
  return (
    <Section id="faq" tone="ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }}
      />

      <SectionHeading
        eyebrow="Questions, Answered"
        title="Planning to Study in Italy? Start Here."
        intro={
          <p>
            Requirements for admission, scholarships and student visas are set by universities and
            authorities in Italy, and can change between academic years. Always confirm current
            requirements for your specific programme and intake.
          </p>
        }
      />

      <div className="mt-12">
        <FaqAccordion faqs={FAQS} columns={2} idPrefix="faq" />
      </div>

      <Reveal className="mt-14 flex flex-col items-center gap-5 rounded-2xl border border-forest/10 bg-white px-8 py-12 text-center">
        <h3 className="text-display-md text-forest">Still Have Questions?</h3>
        <p className="max-w-[46ch] text-[15.5px] leading-relaxed text-charcoal/65">
          Send us your question directly and an Italy-focused counsellor will get back to you.
        </p>
        <a href={COUNSELLING_ANCHOR} className="btn-accent group mt-2">
          Get Free Counselling
          <ArrowRight
            size={17}
            aria-hidden="true"
            className="transition-transform duration-300 ease-premium group-hover:translate-x-1"
          />
        </a>
      </Reveal>
    </Section>
  );
}
