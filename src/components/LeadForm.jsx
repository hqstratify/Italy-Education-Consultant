import { CheckCircle2 } from 'lucide-react';
import { Eyebrow } from './ui/Section';
import EnquiryForm from './EnquiryForm';

/**
 * The homepage / guide-page enquiry block: the dark left rail with the
 * promise list, and the standard enquiry form on the right.
 *
 * The form itself lives in EnquiryForm so that this block, every location
 * page and /contact/ all render exactly the same fields in the same order.
 * Guide pages pass their own heading and formId.
 */
export default function LeadForm({
  heading = 'Book your free profile check',
  intro = 'Tell us a little about yourself and Italy Education Consultants will come back with guidance built around your profile.',
  formId = 'profile_check_homepage',
  location = 'Homepage profile check',
}) {
  return (
    <section id="counselling" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="container">
        <div className="grid overflow-hidden rounded-[2rem] border border-forest/10 shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left rail */}
          <div className="grain bg-forest px-8 py-12 sm:px-12 lg:py-16">
            <Eyebrow tone="light">Free Profile Check</Eyebrow>
            <h2 className="max-w-[16ch] text-display-md text-balance text-ivory">{heading}</h2>
            <p className="mt-6 max-w-prose text-[16px] leading-relaxed text-sage/85">{intro}</p>

            <ul className="mt-10 space-y-4 border-t border-ivory/15 pt-8">
              {[
                'An honest read on your eligibility',
                'Programme and university direction',
                'Scholarship opportunities worth exploring',
                'A clear view of costs and timelines',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-sage/90">
                  <CheckCircle2
                    size={17}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-terracotta-400"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-ivory px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
            <EnquiryForm
              formId={formId}
              location={location}
              successTitle="Thank you. We have your details."
              successBody="Your details have been recorded. To reach a counsellor straight away, give us a call and we’ll take you through your options for Italy."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
