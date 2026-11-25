import GuidePage, { H2, P, Points, Steps, Table, CtaBox, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Can I study in Italy without IELTS?',
    a: 'Yes, at many universities that accept an MOI letter, an interview or another English test. It depends on the course.',
  },
  {
    q: 'Is an MOI letter accepted for the Italy visa?',
    a: 'If your university admitted you on an MOI letter, that admission is what you present. Confirm with the latest consulate checklist.',
  },
  {
    q: 'Do Italian universities accept the Duolingo English Test?',
    a: 'Some do. Check each course’s admission notice.',
  },
  {
    q: 'Can I study in Italy without IELTS for a master’s?',
    a: 'Yes, many master’s programmes accept an MOI letter from your bachelor’s university or an online interview.',
  },
  {
    q: 'Do I need to learn Italian?',
    a: 'Not for English-taught degrees, but basic Italian (A1–A2) helps a lot with daily life and part-time work.',
  },
];

export default function P5WithoutIelts() {
  return (
    <GuidePage
      meta={{
        path: '/study-in-italy-without-ielts/',
        breadcrumb: 'Study in Italy without IELTS',
        h1: 'Study in Italy without IELTS (2027): What Universities Accept',
        subheading: 'No IELTS? You may still qualify. Here’s what Italian universities actually accept.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P5}
      ctaLabel="Check my eligibility"
      faqs={faqs}
      relatedIds={['P1', 'P8', 'P9', 'P3']}
      formId="without_ielts_p5"
      finalCta={{
        heading: 'Find Italian courses that accept you without IELTS',
        text: 'Italy Education Consultants will check your profile and shortlist the courses that fit, free.',
        formHeading: 'Check my eligibility',
      }}
    >
      <P>
        Many Indian students hold back on Italy because they don’t have an IELTS score, or their
        score is below the cut-off. The good news: Italian universities set their own English
        requirements, and several accept alternatives such as a Medium of Instruction (MOI)
        letter, an online interview or other tests. The catch: it is decided{' '}
        <strong>course by course</strong>, not country-wide, so you need the right shortlist.
        Italy Education Consultants builds that shortlist for you.
      </P>

      <H2 id="is-ielts-mandatory">Is IELTS mandatory to study in Italy?</H2>
      <P>
        No single national rule requires IELTS. Each university, and often each course, decides
        what proof of English it accepts for English-taught degrees. Some insist on IELTS, TOEFL or
        Cambridge certificates. Others accept alternatives. Italian-taught courses instead ask for
        Italian language proof (usually B2).
      </P>

      <H2 id="alternatives">Alternatives Italian universities may accept</H2>
      <P>
        What counts as evidence is decided by the course, not by national rule, so confirm the
        list below against the admission notice for each university you apply to.
      </P>
      <Table
        head={['Alternative', 'What it is', 'Commonly accepted for']}
        rows={[
          [
            'MOI (Medium of Instruction) letter',
            'A letter from your school or college confirming that your education was in English',
            'Many bachelor’s and master’s programmes; CBSE/ISC English-medium students',
          ],
          [
            'Online interview',
            'The university tests your English in a video interview',
            'Some master’s programmes',
          ],
          ['TOEFL iBT', 'An alternative to IELTS', 'Most English-taught programmes'],
          ['Duolingo English Test', 'Online English test', 'A growing number of universities'],
          ['PTE Academic', 'Pearson English test', 'Some universities'],
          ['University’s own English test', 'An internal assessment', 'Selected universities'],
          [
            'High Class 12 English marks',
            'English score on your board marksheet',
            'Occasionally, case by case',
          ],
        ]}
      />

      <CtaBox label="Check my eligibility">
        Tell us your Class 12 English marks and your school’s medium. We’ll list the Italian
        courses that may accept you without IELTS.
      </CtaBox>

      <H2 id="who-can-apply">Who can usually apply without IELTS?</H2>
      <Points
        items={[
          'Students from English-medium schools (CBSE, ISC or English-medium state boards) with an MOI letter',
          'Graduates whose bachelor’s degree was taught in English, with an MOI letter from the university',
          'Students who perform well in a university’s English interview',
        ]}
      />

      <H2 id="visa">What about the student visa?</H2>
      <P>
        The visa follows your admission. If your university admitted you on an MOI letter or an
        interview, you show that acceptance in your{' '}
        <GuideLink id="P3">visa file</GuideLink> instead of an IELTS score. Some consulates may
        interview applicants or check their English, so you must be able to talk comfortably about
        your course and plans.
      </P>

      <H2 id="should-you-skip">Should you skip IELTS?</H2>
      <P>Skipping IELTS keeps some doors open but closes others:</P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">More choice with IELTS:</strong>{' '}
            competitive universities and courses may insist on it.
          </>,
          <>
            <strong className="font-semibold text-forest">Scholarships:</strong> a strong English
            score can help in merit-based selections.
          </>,
          <>
            <strong className="font-semibold text-forest">Your study experience:</strong>{' '}
            lectures, exams and theses are in English, so you need real fluency.
          </>,
        ]}
      />
      <P>
        Our advice: apply without IELTS where it is accepted, and take IELTS, TOEFL or Duolingo in
        parallel if your target list includes courses that require it.
      </P>

      <H2 id="moi-letter">How to get an MOI letter</H2>
      <Steps
        items={[
          'Ask your school or college office for a letter on official letterhead.',
          'It should state your full name, course, years of study and that the medium of instruction and examination was English.',
          'It should be signed and stamped by the principal or registrar, and dated.',
          'Check whether your university wants it apostilled or attested.',
        ]}
      />

      <H2 id="beyond-english">What else universities check besides English</H2>
      <P>
        English proof is only one box on the admission form, and students who focus on it alone
        are often surprised by the rest. Whatever route you take, an Italian university still
        assesses the substance of your application.
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Subject match:</strong> your Class 12
            stream or bachelor’s credits have to line up with the course. A strong English score
            will not compensate for missing mathematics or physics on an engineering application.
          </>,
          <>
            <strong className="font-semibold text-forest">Years of schooling:</strong> Italian
            universities count total years of education before entry, which is why your Class 10
            and Class 12 certificates both matter.
          </>,
          <>
            <strong className="font-semibold text-forest">Entrance tests:</strong> the CEnT-S, IMAT
            or an internal test is set by the course, not by your language route. The CEnT-S is
            sat in English but is not an English certificate, so it does not replace the language
            evidence your course asks for.
          </>,
          <>
            <strong className="font-semibold text-forest">Portfolio and motivation:</strong>{' '}
            design and architecture courses weigh your portfolio heavily, and most master’s
            courses read the statement of purpose closely.
          </>,
          <>
            <strong className="font-semibold text-forest">Document recognition:</strong> you will
            still need a <GuideLink id="P4">Declaration of Value or CIMEA statement</GuideLink>,
            whichever English route you used.
          </>,
        ]}
      />

      <H2 id="italian-taught">What if the course is taught in Italian?</H2>
      <P>
        Italian-taught degrees are usually cheaper to live alongside and far less competitive for
        international applicants, but they ask for Italian at roughly B2 level, evidenced by a
        recognised certificate such as CILS, CELI or PLIDA, or by the university’s own language
        test. Reaching B2 from scratch typically takes a year or more of
        steady study, so this is a route to plan deliberately rather than fall back on late. If
        you are early in your planning and open to it, starting Italian now widens your course
        list considerably and helps with part-time work once you arrive.
      </P>

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        We check each shortlisted course’s English rules, prepare your MOI letter format, coach you
        for university and consulate interviews, and build a backup plan with a test where needed.
        Visit us in Rajouri Garden, Delhi, or start with a free profile check below.
      </P>
    </GuidePage>
  );
}
