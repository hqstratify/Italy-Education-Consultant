import { useState } from 'react';
import { Plus } from 'lucide-react';

/**
 * Keyboard-accessible FAQ accordion, shared by the homepage and every guide
 * page so the two can never drift apart.
 *
 * Each question is a real <button> inside a heading, with aria-expanded and
 * aria-controls pointing at its panel. The panel animates with a
 * grid-template-rows transition rather than max-height, so it is never
 * clipped at an arbitrary height and respects prefers-reduced-motion through
 * the global rule in index.css.
 *
 * @param {Array<{q: string, a: string}>} faqs
 * @param {1|2} columns  2 splits into two columns from lg up (homepage).
 * @param {string} idPrefix  keeps ids unique if two accordions ever share a page.
 */
export default function FaqAccordion({ faqs, columns = 1, idPrefix = 'faq', headingLevel = 3 }) {
  const [openIndex, setOpenIndex] = useState(0);

  const Item = ({ faq, index }) => {
    const buttonId = `${idPrefix}-button-${index}`;
    const panelId = `${idPrefix}-panel-${index}`;
    const open = openIndex === index;
    const Heading = `h${headingLevel}`;

    return (
      <div className="border-b border-forest/10">
        <Heading>
          <button
            type="button"
            id={buttonId}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpenIndex(open ? -1 : index)}
            className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-forest"
          >
            <span className="font-sans text-[16px] font-semibold leading-snug text-forest sm:text-[17px]">
              {faq.q}
            </span>
            <span
              aria-hidden="true"
              className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-forest/15 text-forest transition-transform duration-400 ease-premium ${
                open ? 'rotate-45 bg-forest text-ivory' : ''
              }`}
            >
              <Plus size={16} />
            </span>
          </button>
        </Heading>

        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className={`grid transition-[grid-template-rows,opacity] duration-400 ease-premium ${
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <p className="max-w-prose pb-6 pr-6 text-[15.5px] leading-relaxed text-charcoal/70 text-pretty sm:pr-12">
              {faq.a}
            </p>
          </div>
        </div>
      </div>
    );
  };

  if (columns === 2) {
    const half = Math.ceil(faqs.length / 2);
    return (
      <div className="grid gap-x-16 lg:grid-cols-2">
        {[faqs.slice(0, half), faqs.slice(half)].map((column, col) => (
          <div key={col}>
            {column.map((faq, i) => (
              <Item key={faq.q} faq={faq} index={col * half + i} />
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {faqs.map((faq, i) => (
        <Item key={faq.q} faq={faq} index={i} />
      ))}
    </div>
  );
}

/** FAQPage JSON-LD built from the same array the accordion renders. */
export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}
