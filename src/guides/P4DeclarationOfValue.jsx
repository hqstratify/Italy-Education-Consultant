import GuidePage, { H2, P, Points, Steps, Table, Checklist, CtaBox, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Is the Declaration of Value mandatory for Italy?',
    a: 'Most universities ask for either a Declaration of Value or a CIMEA statement. Your admission notice says which one.',
  },
  {
    q: 'Can I get a CIMEA statement instead of a DoV?',
    a: 'Often yes. Many universities accept CIMEA statements, but always check your university’s rules first.',
  },
  {
    q: 'Do my documents need an apostille first?',
    a: 'Yes. Indian certificates usually need an MEA apostille before a DoV or CIMEA statement is issued.',
  },
  {
    q: 'How long does the Declaration of Value take from Delhi?',
    a: 'Usually several weeks, and longer in summer. Start as soon as you get an offer.',
  },
  {
    q: 'Do I need it for a master’s as well as a bachelor’s?',
    a: 'Yes. For a master’s, it is issued on your bachelor’s degree.',
  },
];

export default function P4DeclarationOfValue() {
  return (
    <GuidePage
      meta={{
        path: '/declaration-of-value-italy/',
        breadcrumb: 'Declaration of Value & CIMEA',
        h1: 'Declaration of Value & CIMEA for Italy: A Guide for Students in Delhi',
        subheading:
          'DoV or CIMEA? We tell you which one you need, and get your documents ready in time.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P4}
      ctaLabel="Book free document check"
      faqs={faqs}
      relatedIds={['P3', 'P10', 'P1']}
      formId="dov_p4"
      finalCta={{
        heading: 'Get your DoV or CIMEA right the first time',
        text: 'Visit Italy Education Consultants in Rajouri Garden with your certificates. We’ll check them and map out the fastest route.',
        formHeading: 'Book your free document check',
      }}
    >
      <P>
        Almost every Indian student going to Italy meets the same two terms: the{' '}
        <strong>Declaration of Value</strong> (<em>Dichiarazione di Valore in loco</em>, or DoV)
        and the <strong>CIMEA statement</strong>. Both tell an Italian university what your Indian
        certificate is worth in the Italian system. Choosing the wrong one, or starting late, is
        one of the most common reasons students miss enrolment or visa dates. As Italy-only
        specialists in Rajouri Garden, Italy Education Consultants handles this every week.
      </P>

      <H2 id="what-is-dov">What is a Declaration of Value?</H2>
      <P>
        A Declaration of Value is an official document issued by the Italian Embassy or Consulate
        with jurisdiction over the place where your qualification was issued. It confirms that your
        school or university is officially recognised in India, the legal status of your
        qualification, the number of years of study, and whether it gives access to higher
        education. Universities use it to check your eligibility, and some consulates ask for it
        with the <GuideLink id="P3">visa file</GuideLink>.
      </P>

      <H2 id="what-is-cimea">What is a CIMEA statement?</H2>
      <P>
        CIMEA is the Italian centre for academic recognition (the Italian ENIC-NARIC). Through its
        online platform, Diplome, it issues a <strong>Statement of Comparability</strong> (what
        your qualification compares to in Italy) and a <strong>Statement of Verification</strong>{' '}
        (that the document is genuine). Many Italian universities accept CIMEA statements instead
        of a Declaration of Value, and the process is fully online.
      </P>

      <H2 id="which-one">DoV vs CIMEA: which one do you need?</H2>
      <Table
        head={['', 'Declaration of Value', 'CIMEA statement']}
        rows={[
          ['Issued by', 'Italian Embassy / Consulate in India', 'CIMEA (Italy), online via Diplome'],
          [
            'How you apply',
            'Through the embassy’s process or appointment [VERIFY current procedure]',
            'Online upload, paid in euros',
          ],
          [
            'Typical time',
            'Several weeks; longer in peak season [VERIFY]',
            'Several weeks, depending on the service chosen [VERIFY]',
          ],
          ['Accepted by', 'All Italian universities', 'Most universities. Check yours.'],
          [
            'Best when',
            'Your university or consulate specifically asks for a DoV',
            'Your university accepts CIMEA and you want an online process',
          ],
        ]}
      />
      <P>
        <strong>The rule:</strong> follow your university’s admission notice. If it accepts either,
        we compare timing and cost for your case.
      </P>

      <CtaBox label="Book free document check">
        Not sure whether you need a DoV or a CIMEA statement? Send us your offer letter; we’ll tell
        you the same day.
      </CtaBox>

      <H2 id="documents">Documents usually needed</H2>
      <Checklist
        items={[
          'Class 10 and Class 12 certificates and marksheets (for a bachelor’s)',
          'Bachelor’s degree certificate, consolidated transcript and provisional certificate (for a master’s)',
          'Apostille from the Ministry of External Affairs (MEA) on the certificates',
          'Translations into Italian or English, if the authority asks for them',
          'Passport copy',
          'Admission or pre-enrolment details (for the DoV)',
        ]}
      />

      <H2 id="order">The right order of steps</H2>
      <Steps
        items={[
          <>
            <strong className="font-semibold text-forest">Get your final certificates.</strong> A
            provisional certificate may not be enough.
          </>,
          <>
            <strong className="font-semibold text-forest">Apostille at the MEA:</strong> board or
            university verification first, then the MEA apostille.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Check your university’s requirement:
            </strong>{' '}
            DoV, CIMEA, or either.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Apply for the DoV or CIMEA statement.
            </strong>{' '}
            Start as soon as you hold an offer.
          </>,
          <>
            <strong className="font-semibold text-forest">Upload or carry it</strong> for
            enrolment, Universitaly and the visa as required.
          </>,
        ]}
      />

      <H2 id="how-long">How long does it take?</H2>
      <P>
        Plan for <strong>4–8 weeks</strong> in total for apostille plus DoV or CIMEA, and longer
        between May and August [VERIFY]. That is why our calendar starts this step in winter for a
        September intake.
      </P>

      <H2 id="what-it-states">What a Declaration of Value actually states</H2>
      <P>
        Students often expect a grade conversion or an evaluation of how good their marks are. A
        DoV does neither. It is a factual statement about your qualification and the institution
        that issued it, written for an Italian reader who does not know the Indian system.
        Typically it confirms:
      </P>
      <Points
        items={[
          'The name of your school, college or university and whether it is officially recognised in India',
          'The legal status and official name of the qualification you hold',
          'The number of years of study the qualification represents',
          'Whether the qualification gives access to higher education in India, and at what level',
          'The awarding body, such as the board or the university, and the year of award',
        ]}
      />
      <P>
        Because it describes the qualification rather than ranks it, a DoV cannot fix a gap in
        your eligibility. If your total years of schooling fall short of what a course requires,
        the Declaration of Value will state that plainly. This is exactly why we check eligibility
        at the <GuideLink id="P1">profile stage</GuideLink>, long before paperwork starts.
      </P>

      <H2 id="mistakes">Common mistakes</H2>
      <Points
        items={[
          'Starting the DoV after the visa appointment is booked',
          'Apostilling the wrong document, for example a provisional instead of a final certificate',
          'Spelling mismatches between passport and certificates',
          'Missing transcripts for every year or semester',
          'Assuming every university accepts CIMEA',
        ]}
      />

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        We confirm which document your university wants, arrange the apostille sequence, prepare
        and check your DoV or CIMEA file, and track it until it arrives. It is the same team that
        handles your <GuideLink id="P1">admission</GuideLink> and{' '}
        <GuideLink id="P3">visa</GuideLink>, at our Rajouri Garden office.
      </P>
    </GuidePage>
  );
}
