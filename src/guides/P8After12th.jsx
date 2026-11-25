import GuidePage, { H2, P, Points, Table, CtaBox, Note, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Can I study in Italy after 12th?',
    a: 'Yes. Most Italian universities accept Indian Class 12 certificates for bachelor’s admission, subject to subject and university requirements.',
  },
  {
    q: 'Can I apply before my Class 12 results?',
    a: 'Yes. Many universities accept applications with Class 11 or predicted marks and ask for the final marksheet later.',
  },
  {
    q: 'Is there an entrance exam for bachelor’s in Italy?',
    a: 'Some courses use the CISIA CEnT-S, SAT or their own test; others select on marks only.',
  },
  {
    q: 'Are bachelor’s degrees in Italy taught in English?',
    a: 'Many are, especially in engineering, economics, design and the sciences.',
  },
  {
    q: 'How long is a bachelor’s in Italy?',
    a: 'Three years (180 ECTS). Medicine and some other fields are single-cycle 5–6-year degrees.',
  },
];

export default function P8After12th() {
  return (
    <GuidePage
      meta={{
        path: '/study-in-italy-after-12th/',
        breadcrumb: 'Bachelor’s in Italy after 12th',
        h1: 'Study in Italy after 12th: Bachelor’s Courses, Eligibility & Costs (2027)',
        subheading: 'A three-year European degree, often in English, at public-university fees.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P8}
      ctaLabel="Check my eligibility"
      faqs={faqs}
      relatedIds={['P5', 'P2', 'P6', 'P12', 'P1']}
      formId="after_12th_p8"
      finalCta={{
        heading: 'Plan your bachelor’s in Italy after 12th',
        text: 'Students and parents are welcome at Italy Education Consultants, Rajouri Garden, for a free course-and-eligibility session.',
        formHeading: 'Check my eligibility',
      }}
    >
      <P>
        More Class 12 students from Delhi are choosing Italy for their bachelor’s degree, and
        parents are asking why. Italian public universities offer English-taught bachelor’s
        programmes at fees linked to family income, with DSU scholarships on top. This guide
        explains which courses you can choose, whether your board marks qualify, the entrance
        tests and the timeline for September 2027. Italy Education Consultants counsels Class 11
        and 12 students and their parents at our Rajouri Garden office.
      </P>

      <H2 id="how-degrees-work">How bachelor’s degrees work in Italy</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">
              Laurea triennale (bachelor’s):
            </strong>{' '}
            3 years, 180 ECTS credits
          </>,
          <>
            <strong className="font-semibold text-forest">
              Laurea magistrale a ciclo unico (single-cycle):
            </strong>{' '}
            5–6 years straight after school, for medicine, dentistry, pharmacy, architecture and
            law
          </>,
          <>
            <strong className="font-semibold text-forest">AFAM diplomas:</strong> 3-year
            programmes at fine-arts, music and design academies
          </>,
        ]}
      />
      <P>
        After a bachelor’s, students can continue to a{' '}
        <GuideLink id="P9">2-year master’s (laurea magistrale)</GuideLink> in Italy or anywhere in
        Europe.
      </P>

      <H2 id="fields">Popular English-taught bachelor’s fields</H2>
      <Table
        head={['Field', 'Examples']}
        rows={[
          ['Engineering', 'Computer, mechanical, civil, electronic, management engineering'],
          ['Business & economics', 'Economics and management, international business, finance'],
          [
            'Design & architecture',
            'Product design, fashion design, architecture (portfolio often required)',
          ],
          ['Sciences', 'Biotechnology, physics, data science, environmental sciences'],
          ['Social sciences', 'Political science, international relations, psychology'],
          [
            'Medicine & health',
            'Medicine, dentistry, nursing (English-taught medicine needs the IMAT)',
          ],
        ]}
        caption="[ADD 6–10 real course examples from partner universities, with links.]"
      />

      <H2 id="eligibility">Eligibility after 12th</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Years of schooling:</strong> Italian
            universities check that your Class 12 gives access to university in India. Most accept
            a 12-year school certificate from CBSE, ISC, NIOS or a recognised state board for
            bachelor’s admission. Some ask for a foundation year or extra certification in
            specific cases, which the university’s admission notice and the current MUR circular
            will tell you.
          </>,
          <>
            <strong className="font-semibold text-forest">Subjects:</strong> your Class 12 stream
            must match the course, for example PCM for engineering and PCB for medicine and
            biotech.
          </>,
          <>
            <strong className="font-semibold text-forest">Marks:</strong> most universities look
            at your overall percentage and key subjects. Competitive courses rank applicants.
          </>,
          <>
            <strong className="font-semibold text-forest">English:</strong> IELTS, TOEFL or
            Duolingo, or an MOI letter where accepted. See{' '}
            <GuideLink id="P5">Study in Italy without IELTS</GuideLink>.
          </>,
          <>
            <strong className="font-semibold text-forest">Entrance tests:</strong> most English-taught
            bachelor’s courses that test applicants now use the CISIA CEnT-S, a single test that
            replaced the separate English TOLC papers. Others use SAT scores or the university’s
            own test. Medicine in English uses the IMAT.
          </>,
          <>
            <strong className="font-semibold text-forest">Portfolio:</strong> design and
            architecture courses often ask for one.
          </>,
        ]}
      />

      <CtaBox label="Check my eligibility">
        Class 12 student? Bring your Class 10 and 11 marksheets (and Class 12 predicted marks).
        We’ll tell you which Italian bachelor’s courses fit.
      </CtaBox>

      <H2 id="costs">Costs</H2>
      <P>
        Public-university tuition is usually based on family income (ISEE) and is often far lower
        than private Indian colleges or universities in English-speaking countries. Living costs
        vary by city. Read the full{' '}
        <GuideLink id="P2">Cost of Studying in Italy guide</GuideLink> and the{' '}
        <GuideLink id="P6">DSU scholarship guide</GuideLink>.
      </P>

      <H2 id="timeline">Timeline for a September 2027 start</H2>
      <Table
        head={['When', 'Step']}
        rows={[
          [
            'Class 11 – early Class 12',
            'Choose a field; shortlist universities; plan IELTS/SAT/CEnT-S if needed',
          ],
          [
            'November 2026 – April 2027',
            'Applications open and close (some early rounds close by January); check each university’s own dates',
          ],
          ['February – April 2027', 'Board exams; tests; interviews'],
          [
            'May – July 2027',
            'Results; offer letters; DoV/CIMEA after the final marksheet; DSU documents',
          ],
          ['June – August 2027', 'Universitaly pre-enrolment; visa appointment'],
          ['September 2027', 'Arrival and residence permit; classes begin'],
        ]}
      />
      <Note>
        Applications often go in <strong>before</strong> Class 12 results, using predicted or
        Class 11 marks. Final marksheets follow.
      </Note>

      <H2 id="what-to-do-when">What to do in Class 11 and Class 12</H2>
      <P>
        Students who start in Class 11 have a noticeably easier time, not because the
        requirements change, but because nothing has to be rushed in the same months as board
        exams. A workable split:
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Class 11:</strong> settle on a field
            rather than a university. Your stream and subject choices decide which Italian
            courses are open to you later, and they are hard to undo.
          </>,
          <>
            <strong className="font-semibold text-forest">Summer before Class 12:</strong> take
            IELTS, TOEFL or Duolingo if you are going to. Scores are valid for about two years,
            so this is the calmest window you will get.
          </>,
          <>
            <strong className="font-semibold text-forest">Early Class 12:</strong> shortlist
            universities and note each one’s deadline and entrance test. Book a CEnT-S sitting if your
            course needs it. The test runs in set periods through the year and you can sit it
            once per period, so places go early.
          </>,
          <>
            <strong className="font-semibold text-forest">Alongside board preparation:</strong>{' '}
            applications go in with Class 11 or predicted marks. Keep documents scanned and
            named clearly so submissions take an evening, not a weekend.
          </>,
          <>
            <strong className="font-semibold text-forest">Straight after results:</strong> the
            final marksheet triggers the apostille and Declaration of Value, which is the longest
            queue in the whole process. Start it the week results arrive.
          </>,
        ]}
      />
      <P>
        Parents are welcome at every one of these conversations, and most find the costs and
        timeline session the most useful part.
      </P>

      <H2 id="why-parents">Why parents choose Italy</H2>
      <Points
        items={[
          'Recognised European degree with Erasmus+ exchanges',
          'Lower fees at public universities, plus DSU scholarships',
          'Safe, student-friendly university cities',
          'Bachelor’s in 3 years, then a choice of master’s across Europe',
        ]}
      />

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        Career and course counselling for students and parents, shortlist and applications,
        entrance-test guidance, <GuideLink id="P4">DoV/CIMEA</GuideLink> after results,{' '}
        <GuideLink id="P6">DSU scholarship</GuideLink>,{' '}
        <GuideLink id="P3">visa</GuideLink> and pre-departure, handled as one continuous
        sequence rather than separate services.
      </P>
    </GuidePage>
  );
}
