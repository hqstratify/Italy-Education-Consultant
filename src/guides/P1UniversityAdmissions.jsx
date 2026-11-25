import GuidePage, { H2, H3, P, Points, Steps, Table, CtaBox, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Can Indian students study in Italy in English?',
    a: 'Yes. Many Italian public universities offer bachelor’s and master’s degrees taught fully in English, especially in engineering, economics, management, design, architecture and medicine.',
  },
  {
    q: 'Is there an entrance exam for Italian universities?',
    a: 'Some courses use one: the CISIA CEnT-S for English-taught bachelor’s degrees in areas such as engineering, economics and the sciences, IMAT for medicine in English, or the university’s own test. Many master’s courses select on your transcript and documents only.',
  },
  {
    q: 'How much does it cost to apply?',
    a: 'Application fees are set by each university and range from free to around €100 per application. Our profile check is free.',
  },
  {
    q: 'When should I start for the September 2027 intake?',
    a: 'Now. Many application windows open between November and February, and the Declaration of Value takes weeks.',
  },
  {
    q: 'Do you help with the visa and scholarships too?',
    a: 'Yes. Admissions, Universitaly pre-enrolment, DSU scholarship, visa file and pre-departure support are all handled by the same team.',
  },
  {
    q: 'Where is your office?',
    a: 'Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi. Call +91 8796371248.',
  },
];

export default function P1UniversityAdmissions() {
  return (
    <GuidePage
      meta={{
        path: '/italy-university-admissions/',
        breadcrumb: 'Italy University Admissions',
        h1: 'Italy University Admissions for Indian Students',
        subheading:
          'From your first shortlist to your offer letter, handled by Delhi’s Italy-only specialists.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P1}
      faqs={faqs}
      relatedIds={['P4', 'P10', 'P6', 'P3', 'P2']}
      formId="admissions_p1"
      finalCta={{
        heading: 'Start your Italy admission with a free profile check',
        text: 'Bring your marksheets to Italy Education Consultants in Rajouri Garden, or send them across. We’ll tell you which Italian universities you’re eligible for, free.',
        formHeading: 'Book your free profile check',
      }}
    >
      <P>
        Italy offers degrees from some of Europe’s oldest universities, many taught fully in
        English, with public tuition linked to family income. Applying is different from the UK, US
        or Canada. Every university sets its own deadlines and portal, many ask for a Declaration
        of Value or CIMEA statement, and every non-EU student must complete pre-enrolment on
        Universitaly before applying for a visa. Italy Education Consultants works on Italy only.
        From our office in Rajouri Garden, New Delhi, we take Indian students through every step,
        so nothing is missed and no deadline slips.
      </P>

      <H2 id="why-italy">Why study in Italy?</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Affordable public universities:</strong>{' '}
            tuition at public universities is usually set by family income (ISEE), so fees can be
            far lower than in English-speaking countries. Each university publishes its own fee bands.
          </>,
          <>
            <strong className="font-semibold text-forest">English-taught degrees:</strong> hundreds
            of bachelor’s and master’s programmes are taught fully in English, in engineering,
            management, economics, design, architecture, medicine and the sciences.
          </>,
          <>
            <strong className="font-semibold text-forest">Scholarships:</strong> regional{' '}
            <GuideLink id="P6">DSU scholarships</GuideLink> can cover fees, a yearly cash
            allowance, housing and meals for eligible students.
          </>,
          <>
            <strong className="font-semibold text-forest">A European degree:</strong> Italian
            degrees follow the Bologna system (ECTS credits), so they are recognised across Europe,
            and Erasmus+ lets students spend a semester in another country.
          </>,
          <>
            <strong className="font-semibold text-forest">Life after study:</strong> graduates can
            can convert their study permit into a job-search permit, valid for up to a year, and
            convert it again once they have a job.
          </>,
        ]}
      />

      <H2 id="our-service">Our admissions service, step by step</H2>
      <Steps
        items={[
          <>
            <strong className="font-semibold text-forest">Free profile check:</strong> we read your
            marksheets, years of schooling, subjects, English level and budget, and tell you which
            Italian degrees you are eligible for.
          </>,
          <>
            <strong className="font-semibold text-forest">University and course shortlist:</strong>{' '}
            5–8 realistic options matched to your marks, budget, city preference and scholarship
            chances.
          </>,
          <>
            <strong className="font-semibold text-forest">Applications:</strong> we prepare and
            submit each application on the university’s own portal: statement of purpose, CV,
            recommendation letters, portfolio (design and architecture) and test scores where
            needed.
          </>,
          <>
            <strong className="font-semibold text-forest">Entrance tests:</strong> if your course
            needs the CEnT-S (CISIA), IMAT or the university’s own test, we explain it and help you
            book it.
          </>,
          <>
            <strong className="font-semibold text-forest">Offer letter and acceptance:</strong> we
            compare offers, pay attention to acceptance deadlines and help you confirm your seat.
          </>,
          <>
            <strong className="font-semibold text-forest">Declaration of Value / CIMEA:</strong> we
            tell you which one your university asks for and get your documents ready in time.
          </>,
          <>
            <strong className="font-semibold text-forest">Universitaly pre-enrolment:</strong> we
            complete it with you and track the university’s validation.
          </>,
          <>
            <strong className="font-semibold text-forest">Visa file and DSU scholarship:</strong>{' '}
            we prepare your <GuideLink id="P3">Type D visa checklist</GuideLink> and your ISEE
            parificato and DSU application.
          </>,
          <>
            <strong className="font-semibold text-forest">Pre-departure and arrival:</strong>{' '}
            codice fiscale, housing, health insurance and the 8-day residence permit rule, covered
            before you fly.
          </>,
        ]}
      />

      <CtaBox>
        Not sure which Italian degrees you qualify for? Bring your marksheets to our Rajouri Garden
        office for a free eligibility check.
      </CtaBox>

      <H2 id="eligibility">Eligibility for Italian universities</H2>

      <H3>Bachelor’s degrees (laurea triennale)</H3>
      <P>
        Italian universities check your total years of schooling. Most Indian students apply with a
        Class 12 certificate from CBSE, ISC or a state board, and the subjects you studied must
        match the course. Some universities also ask for a foundation year or entrance test,
        depending on the course, so read the admission notice for each one. English-taught courses usually ask for
        IELTS, TOEFL or an equivalent, but some accept a{' '}
        <GuideLink id="P5">Medium of Instruction (MOI) letter</GuideLink> or an online interview.
      </P>

      <H3>Master’s degrees (laurea magistrale)</H3>
      <P>
        You need a three- or four-year bachelor’s degree in a related field, and many courses check
        how many credits you have in specific subjects. Each university assesses your transcript
        individually, so we map your subjects to the course requirements before you apply.
      </P>

      <H3>Single-cycle degrees (medicine, dentistry, architecture, law)</H3>
      <P>
        These run 5–6 years straight after Class 12. English-taught medicine and dentistry at
        public universities need the IMAT. See our{' '}
        <GuideLink id="P12">Medicine in Italy guide</GuideLink>.
      </P>

      <H2 id="calendar">When to apply: the Italy admission calendar</H2>
      <Table
        head={['Period', 'What happens']}
        rows={[
          [
            'October – December',
            'Shortlist courses; prepare SOP, CV and documents; start the DoV/CIMEA process',
          ],
          [
            'November – April',
            'Most university application windows for September intake open and close (some close as early as January); each university sets its own dates',
          ],
          [
            'February – June',
            'Results and offer letters; DSU scholarship and ISEE parificato preparation',
          ],
          ['April – July', 'Universitaly pre-enrolment (each university sets its own deadline)'],
          ['June – September', 'Visa appointment, visa decision, housing, flights'],
          ['September – October', 'Arrival, residence permit within 8 working days, classes begin'],
        ]}
      />

      <H2 id="why-us">Why students choose Italy Education Consultants</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Italy only:</strong> we don’t sell 20
            countries. Italy is all we do, so we know Declaration of Value, CEnT-S, Universitaly, DSU
            and permesso inside out.
          </>,
          <>
            <strong className="font-semibold text-forest">Everything in one office:</strong>{' '}
            admission, scholarship, visa and arrival support, at Rajouri Garden, West Delhi.
          </>,
          <>
            <strong className="font-semibold text-forest">Honest shortlists:</strong> we recommend
            courses you can actually get into and afford.
          </>,
          <>
            <strong className="font-semibold text-forest">Support after you land:</strong> codice
            fiscale, housing and residence permit guidance.
          </>,
          <>
            <strong className="font-semibold text-forest">5-Star Rating</strong> on Google from our
            students.
          </>,
        ]}
      />
    </GuidePage>
  );
}
