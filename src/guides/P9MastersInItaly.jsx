import GuidePage, { H2, P, Points, Steps, Table, CtaBox, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Can I do a master’s in Italy after a 3-year degree?',
    a: 'Yes. Italian master’s courses generally accept 3-year bachelor’s degrees, subject to subject and credit requirements.',
  },
  {
    q: 'Is GRE required for a master’s in Italy?',
    a: 'Usually not, but some courses ask for or recommend it, especially in management.',
  },
  {
    q: 'Are master’s courses in Italy taught in English?',
    a: 'Many are, particularly in engineering, data science, economics, management and design.',
  },
  {
    q: 'Can I work after a master’s in Italy?',
    a: 'Graduates can usually apply to convert their residence permit to look for work or take a job. Check the current rules before you plan.',
  },
  {
    q: 'When should I apply for September 2027?',
    a: 'Between November 2026 and the spring of 2027. The earlier rounds are better for both admission and scholarships.',
  },
];

export default function P9MastersInItaly() {
  return (
    <GuidePage
      meta={{
        path: '/masters-in-italy/',
        breadcrumb: 'Master’s in Italy',
        h1: 'Master’s in Italy for Indian Students (2027)',
        subheading:
          'Two-year English-taught master’s degrees at public universities, with scholarships to match.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P9}
      ctaLabel="Evaluate my profile"
      faqs={faqs}
      relatedIds={['P1', 'P6', 'P5', 'P2']}
      formId="masters_p9"
      finalCta={{
        heading: 'Get your master’s shortlist from Italy specialists',
        text: 'Italy Education Consultants will evaluate your transcript and build a shortlist you can realistically get into, free.',
        formHeading: 'Evaluate my profile',
      }}
    >
      <P>
        A master’s in Italy (<em>laurea magistrale</em>) gives Indian graduates a European degree
        in two years, often in English, at public-university fees linked to family income.
        Engineering, data science, management, economics, architecture and design are among the
        most popular choices. Admission is decided by each university, which checks your
        bachelor’s subjects and credits closely. That is where most applications succeed or fail.
        Italy Education Consultants maps your transcript to each course before you apply.
      </P>

      <H2 id="why">Why a master’s in Italy?</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">2 years, 120 ECTS credits:</strong> a
            full European master’s, recognised across the EU
          </>,
          <>
            <strong className="font-semibold text-forest">Wide choice in English:</strong>{' '}
            engineering, computer science, data science, finance, management, architecture,
            design, life sciences
          </>,
          <>
            <strong className="font-semibold text-forest">Affordable:</strong> income-based public
            fees plus <GuideLink id="P6">DSU scholarships</GuideLink>
          </>,
          <>
            <strong className="font-semibold text-forest">Industry links:</strong> internships (
            <em>tirocinio</em>) with credit, and Erasmus+ exchanges
          </>,
          <>
            <strong className="font-semibold text-forest">After graduation:</strong> you can
            can convert your study permit into a job-search permit, which runs for up to a year
          </>,
        ]}
      />

      <H2 id="fields">Popular master’s fields for Indian students</H2>
      <Table
        head={['Background', 'Common master’s choices']}
        rows={[
          [
            'B.Tech / B.E.',
            'Computer engineering, data science, AI, mechanical, civil, electrical, automation, energy engineering',
          ],
          [
            'B.Com / BBA / BA Economics',
            'Management, finance, economics, marketing, international business',
          ],
          [
            'B.Arch / B.Des',
            'Architecture, interior design, product design, fashion and luxury management',
          ],
          [
            'B.Sc / B.Pharm',
            'Biotechnology, molecular biology, pharmaceutical sciences, physics, mathematics',
          ],
          ['BA', 'International relations, political science, cultural heritage'],
        ]}
        caption="[ADD real course examples from partner universities, with links.]"
      />

      <H2 id="eligibility">Eligibility</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Degree:</strong> a 3- or 4-year
            bachelor’s in a related field, from a recognised Indian university
          </>,
          <>
            <strong className="font-semibold text-forest">Credit requirements:</strong> many
            courses ask for a minimum number of credits in specific subject areas. Universities
            convert your Indian marks and subjects to check this.
          </>,
          <>
            <strong className="font-semibold text-forest">Grades:</strong> competitive courses
            rank applicants by GPA or percentage
          </>,
          <>
            <strong className="font-semibold text-forest">English:</strong> IELTS, TOEFL or
            Duolingo, or an <GuideLink id="P5">MOI letter or interview</GuideLink> where accepted
          </>,
          <>
            <strong className="font-semibold text-forest">GRE / GMAT:</strong> asked by some
            management and engineering programmes, or used for scholarships. The course page says whether yours needs one
          </>,
          <>
            <strong className="font-semibold text-forest">Other documents:</strong> SOP, CV, 1–2
            recommendation letters, a portfolio for design and architecture
          </>,
          <>
            <strong className="font-semibold text-forest">Final-year students:</strong> many
            universities accept applications before graduation, with the degree to follow
          </>,
        ]}
      />

      <CtaBox label="Evaluate my profile">
        Send us your transcript. We’ll check your subject credits against your target Italian
        master’s courses, free.
      </CtaBox>

      <H2 id="credit-mapping">How credit mapping actually works</H2>
      <P>
        This is the part of an Italian master’s application that Indian students most often
        underestimate. Italian universities do not simply check that you hold a degree in a
        related field. Most publish a minimum number of credits you must already have in named
        subject areas, for example a set number in mathematics and informatics for a computer
        engineering master’s, or in economics and statistics for a finance master’s.
      </P>
      <P>
        Your Indian transcript is then read against that list. Because Indian universities
        describe subjects differently and often do not use ECTS, the admissions office has to
        interpret your marksheet, converting credit hours and matching course titles to their own
        categories. Two graduates with the same degree name can get different answers depending
        on their electives.
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Check before you apply, not after.</strong>{' '}
            A rejection on credits is rarely reversible within the same round.
          </>,
          <>
            <strong className="font-semibold text-forest">Keep detailed syllabi.</strong> Where a
            subject title is ambiguous, the course content page from your university often
            settles it in your favour.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Electives can make or break a match.
            </strong>{' '}
            If you are still in your final year, choosing the right electives now can open courses
            that would otherwise be closed.
          </>,
          <>
            <strong className="font-semibold text-forest">A shortfall is not always fatal.</strong>{' '}
            Some universities admit with a “debt” of credits to clear in the first year, or offer
            a different but related course. It is worth asking the admissions office directly rather than ruling yourself out.
          </>,
        ]}
      />
      <P>
        We map your transcript against each shortlisted course before a single application goes
        in, which is why our shortlists are shorter and more realistic than a generic list of
        popular universities.
      </P>

      <H2 id="costs">Costs and scholarships</H2>
      <P>
        Public-university tuition is income-based. Read the{' '}
        <GuideLink id="P2">cost guide</GuideLink>. Most Indian master’s students apply for the{' '}
        <GuideLink id="P6">DSU scholarship</GuideLink>, and some universities offer their own
        merit scholarships or fee waivers for international students, which are listed on their own admission pages.
      </P>

      <H2 id="timeline">Timeline for September 2027</H2>
      <Table
        head={['When', 'Step']}
        rows={[
          [
            'October – December 2026',
            'Shortlist; prepare SOP, CV and LORs; book IELTS/GRE if needed',
          ],
          [
            'November 2026 – April 2027',
            'Application rounds open and close; many have 2–4 rounds, and early rounds give the best chance and scholarship priority. Each university publishes its own round dates',
          ],
          ['February – May 2027', 'Results and offer letters'],
          ['April – July 2027', 'DoV/CIMEA; Universitaly pre-enrolment; DSU documents'],
          ['June – August 2027', 'Visa appointment'],
          ['September 2027', 'Arrival; residence permit; classes begin'],
        ]}
      />

      <H2 id="sop">Writing a strong SOP for Italy</H2>
      <Steps
        items={[
          'Connect your bachelor’s subjects and projects to the specific course modules.',
          'Explain why Italy and why that university, with concrete reasons.',
          'Show your career goal after the master’s.',
          'Keep it within the university’s word limit, and write it in your own words.',
        ]}
      />

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        Credit mapping against course requirements, a realistic shortlist, SOP and CV review,
        applications across rounds, <GuideLink id="P6">DSU</GuideLink>,{' '}
        <GuideLink id="P4">DoV/CIMEA</GuideLink>,{' '}
        <GuideLink id="P10">Universitaly</GuideLink> and{' '}
        <GuideLink id="P3">visa</GuideLink>, all handled by one Italy-only team in Rajouri Garden.
      </P>
    </GuidePage>
  );
}
