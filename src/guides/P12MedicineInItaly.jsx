import GuidePage, { H2, H3, P, Points, Table, CtaBox, Note, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Can I study MBBS in Italy in English?',
    a: 'Yes. Several public universities teach Medicine and Surgery in English. Admission is through the IMAT.',
  },
  {
    q: 'Did the 2025 reform remove the IMAT?',
    a: 'No. The filter-semester reform applies to Italian-taught medicine. English-taught medicine still uses the IMAT.',
  },
  {
    q: 'Is NEET required to study medicine in Italy?',
    a: 'Italian universities don’t require it for admission, but you need NEET-UG and must meet NMC rules if you want to practise in India.',
  },
  {
    q: 'How long is medicine in Italy?',
    a: 'Six years (360 ECTS), including clinical training.',
  },
  {
    q: 'Are there separate seats for Indian students?',
    a: 'Non-EU students compete for seats reserved for non-EU applicants, separately from EU candidates.',
  },
];

export default function P12MedicineInItaly() {
  return (
    <GuidePage
      meta={{
        path: '/medicine-in-italy/',
        breadcrumb: 'Medicine in Italy',
        h1: 'Medicine in Italy in English: Admission Guide for Indian Students',
        subheading:
          'A 6-year European medical degree at public-university fees, through one exam: the IMAT.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P12}
      ctaLabel="Check my medicine eligibility"
      faqs={faqs}
      relatedIds={['P8', 'P6', 'P2', 'P1']}
      formId="medicine_p12"
      finalCta={{
        heading: 'Plan your IMAT and medicine in Italy',
        text: 'Talk to Italy Education Consultants in Rajouri Garden about IMAT, NEET rules, universities and costs, free.',
        formHeading: 'Check my medicine eligibility',
      }}
    >
      <P>
        Italy is one of the few European countries where you can study{' '}
        <strong>Medicine and Surgery in English at public universities</strong>, with fees linked
        to family income and DSU scholarships available. Admission is competitive and runs
        through a single national exam, the <strong>IMAT</strong> (International Medical
        Admissions Test). This guide explains how it works for Indian students, what the 2025
        reform changed and what it didn’t, and what you must know about practising in India
        afterwards.
      </P>

      <H2 id="the-degree">The degree</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Medicine and Surgery (LM-41):</strong> a
            6-year single-cycle degree, 360 ECTS, including clinical rotations
          </>,
          <>
            Also through the IMAT:{' '}
            <strong className="font-semibold text-forest">Dentistry (LM-46)</strong> and, since
            2025, <strong className="font-semibold text-forest">Veterinary Medicine (LM-42)</strong>{' '}
            taught in English
          </>,
          <>
            Offered in English at several public universities [ADD current list, e.g. Milan,
            Pavia, Padua, Bologna, Rome, Naples, Turin, Bari, Messina, Florence; VERIFY]
          </>,
        ]}
      />

      <H2 id="imat-reform">The IMAT and the 2025 reform</H2>
      <Note title="The point most families get wrong">
        In 2025 Italy replaced the entrance test for <strong>Italian-taught</strong> medicine with
        an open first “filter semester” (<em>semestre filtro</em>). That reform{' '}
        <strong>does not apply to English-taught courses</strong>: for 2026/27 the IMAT remained
        the admission route for Medicine, Dentistry and Veterinary Medicine in English. Check each
        year’s ministerial decree for test dates, seats and rules before you plan around them.
      </Note>

      <H3>How the IMAT works</H3>
      <Points
        items={[
          'A single national multiple-choice test, usually held in September, with test centres in Italy and abroad. Centres are confirmed in the yearly decree, so check that one is running near you before you plan travel',
          'Topics: biology, chemistry, physics and mathematics, plus reasoning and general knowledge',
          'You rank your preferred universities, and seats are allocated by score',
          <>
            <strong className="font-semibold text-forest">
              Non-EU seats are reserved separately
            </strong>{' '}
            from EU seats, and you compete within your category
          </>,
        ]}
      />

      <H3>Private universities</H3>
      <P>
        Some private Italian universities run their own English-taught medicine admissions and
        tests, and their fees are considerably higher than at public universities. Each publishes its own admission notice.
      </P>

      <H2 id="eligibility">Eligibility for Indian students</H2>
      <Points
        items={[
          'Class 12 with Physics, Chemistry and Biology (and English)',
          'Meet your target universities’ entry requirements (the IMAT plus university requirements)',
          <>
            <strong className="font-semibold text-forest">NEET:</strong> if you plan to practise
            in India, you must qualify NEET-UG before studying medicine abroad and meet the
            National Medical Commission’s (NMC) foreign medical graduate rules on course length,
            internship and licensing. Read the current NMC regulations in full before you commit to a course.
          </>,
          <>
            <GuideLink id="P10">Universitaly pre-enrolment</GuideLink> and a{' '}
            <GuideLink id="P3">study visa</GuideLink>, like other courses
          </>,
        ]}
      />

      <CtaBox label="Check my medicine eligibility">
        Planning IMAT 2027? Book a free session to check your eligibility, NEET status and
        university preferences.
      </CtaBox>

      <H2 id="costs">Costs</H2>
      <P>
        Public universities charge income-based fees (ISEE parificato), so many medical students
        pay far less than at private medical colleges. DSU scholarships can cover fees, a grant
        and housing. See <GuideLink id="P2">Cost of Studying in Italy</GuideLink> and the{' '}
        <GuideLink id="P6">DSU guide</GuideLink>.
      </P>

      <H2 id="timeline">Timeline for the 2027 intake</H2>
      <P>
        Dates move each year. Confirm every row against the IMAT decree for your intake before
        you build a plan on it.
      </P>
      <Table
        head={['When', 'Step']}
        rows={[
          ['Now – summer 2027', 'IMAT preparation; NEET-UG (if you plan to practise in India)'],
          [
            'Spring – summer 2027',
            'IMAT decree published; IMAT registration; Universitaly pre-enrolment for medicine',
          ],
          ['September 2027', 'IMAT test'],
          ['Autumn 2027', 'Rankings; seat allocation; enrolment; visa and arrival'],
        ]}
      />

      <H2 id="imat-prep">Preparing for the IMAT from India</H2>
      <P>
        The IMAT rewards a different kind of preparation from NEET. The science is broadly
        familiar to a PCB student, but the paper also tests logical reasoning and general
        knowledge, and it is sat in English under tight time pressure. Students who treat it as
        “NEET in English” usually lose marks in the sections they never practised.
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Start with the syllabus, not a
            textbook.</strong> The published IMAT syllabus is narrower than the NEET one in
            places and wider in others. Map the difference before you buy anything.
          </>,
          <>
            <strong className="font-semibold text-forest">Practise the reasoning section
            separately.</strong> It is the part most Indian candidates have never been taught,
            and it is also the most improvable with practice.
          </>,
          <>
            <strong className="font-semibold text-forest">Work through past papers under
            timed conditions.</strong> Pacing, not knowledge, is what usually costs the marks.
          </>,
          <>
            <strong className="font-semibold text-forest">Plan your university ranking
            carefully.</strong> You submit a preference order, and seats are allocated by score
            down that list. A thoughtful order can win a seat that an ambitious one loses.
          </>,
          <>
            <strong className="font-semibold text-forest">Keep NEET running in parallel</strong>{' '}
            if practising in India is part of your plan. The two timetables overlap and you
            cannot sit NEET retrospectively.
          </>,
        ]}
      />

      <H2 id="right-for-you">Is medicine in Italy right for you?</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Yes, if:</strong> you’re strong in
            science, comfortable with a competitive entrance exam, and want a European degree with
            lower fees.
          </>,
          <>
            <strong className="font-semibold text-forest">Think carefully if:</strong> you need
            certainty of a seat this year (IMAT competition is high) or you haven’t checked the
            NMC rules for practising in India.
          </>,
          <>
            <strong className="font-semibold text-forest">Backup:</strong> many IMAT candidates
            also apply to related English-taught degrees (biotechnology, pharmacy, biomedical
            sciences), where places are usually easier to secure. Several of these accept students{' '}
            <GuideLink id="P5">without IELTS</GuideLink> where an MOI letter is allowed, and most
            follow the <GuideLink id="P8">bachelor’s route after Class 12</GuideLink>.
          </>,
        ]}
      />

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        IMAT strategy and university ranking, NEET/NMC checks, Universitaly pre-enrolment for
        medicine, DSU scholarship, visa and arrival, plus a backup shortlist in related fields.
        Medicine applicants are welcome at our Rajouri Garden office in Delhi for a full session
        with parents, because this is a six-year commitment worth planning properly.
      </P>
    </GuidePage>
  );
}
