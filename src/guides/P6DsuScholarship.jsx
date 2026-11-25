import GuidePage, {
  H2,
  H3,
  P,
  Points,
  Steps,
  Table,
  Checklist,
  CtaBox,
  Note,
  GuideLink,
} from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Can Indian students get the DSU scholarship?',
    a: 'Yes. DSU is open to international students who meet the region’s income, asset and merit rules.',
  },
  {
    q: 'What is the ISEE parificato?',
    a: 'It is the Italian income and assets indicator calculated for students whose family lives outside Italy, using family documents from the home country.',
  },
  {
    q: 'How much is the DSU scholarship?',
    a: 'It depends on the region, your income band and whether you live away from home. It can include a cash grant, a fee waiver, housing and meals.',
  },
  {
    q: 'When should I start preparing DSU documents?',
    a: 'As soon as you begin applying to universities. Family certificates from India take weeks to issue, apostille and translate.',
  },
  {
    q: 'Do I have to repay the DSU scholarship?',
    a: 'No, but you must meet the merit requirements to keep it in later years. Rules on missed credits vary by region.',
  },
];

export default function P6DsuScholarship() {
  return (
    <GuidePage
      meta={{
        path: '/dsu-scholarship-italy/',
        breadcrumb: 'DSU Scholarship Italy',
        h1: 'DSU Scholarship Italy 2027: The Complete Guide for Indian Students',
        subheading:
          'Free tuition, a yearly grant, housing and meals, for students who prepare the right documents on time.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P6}
      ctaLabel="Check my DSU eligibility"
      faqs={faqs}
      relatedIds={['P2', 'P7', 'P1']}
      formId="dsu_p6"
      finalCta={{
        heading: 'Start your DSU file early, with specialists',
        text: 'Italy Education Consultants will check your family’s eligibility and build a DSU document plan for your region, free.',
        formHeading: 'Check my DSU eligibility',
      }}
    >
      <P>
        The DSU scholarship (<em>Diritto allo Studio Universitario</em>, “right to university
        study”) is the main reason Italy is affordable for Indian families. It is funded by
        Italy’s regions, awarded mainly on family income and assets, and open to international
        students. Each year many students miss it, not because they aren’t eligible but because
        their income documents from India weren’t ready, translated or legalised on time. Italy
        Education Consultants prepares DSU files from our Rajouri Garden office every year.
      </P>

      <H2 id="what-it-covers">What does the DSU scholarship cover?</H2>
      <P>
        Each region funds its own scheme, so the exact benefits and their value differ. Read the
        bando published by the regional body for your university.
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Tuition fee exemption</strong> at the
            university
          </>,
          <>
            <strong className="font-semibold text-forest">A yearly cash grant.</strong> The amount
            depends on your income band and whether you live away from home. It can reach several
            thousand euros a year for off-site students.
          </>,
          <>
            <strong className="font-semibold text-forest">University housing,</strong> a free or
            subsidised place in a residence (where available)
          </>,
          <>
            <strong className="font-semibold text-forest">Meals:</strong> free or discounted meals
            at university canteens
          </>,
        ]}
      />

      <H2 id="regional-bodies">Who manages DSU? The regional bodies</H2>
      <Table
        head={['Region', 'Body', 'Main university cities']}
        rows={[
          ['Emilia-Romagna', 'ER.GO', 'Bologna, Modena, Parma, Ferrara'],
          ['Veneto', 'ESU Padova / ESU Venezia / ESU Verona', 'Padua, Venice, Verona'],
          ['Piedmont', 'EDISU Piemonte', 'Turin'],
          ['Tuscany', 'DSU Toscana', 'Florence, Pisa, Siena'],
          ['Lazio', 'DiSCo Lazio', 'Rome'],
          ['Lombardy', 'Each university’s own scholarship office', 'Milan, Pavia'],
          ['Others', 'Regional DSU agency', 'Naples, Bari, Messina, Trieste and more'],
        ]}
        caption="Each body publishes its own call (bando) every summer with its own thresholds, documents and deadlines."
      />

      <H2 id="eligibility">Eligibility: income, assets and merit</H2>

      <H3>Economic requirements</H3>
      <P>
        Eligibility depends on two indicators calculated from your family’s income and assets:
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">ISEE:</strong> a combined income and
            assets indicator. Regional limits sit at roughly €25,000–€27,000, but each bando sets
            its own and they are revised every year.
          </>,
          <>
            <strong className="font-semibold text-forest">ISPE:</strong> an assets indicator.
            Limits sit at roughly €50,000–€60,000, again set by each bando.
          </>,
        ]}
      />
      <P>
        For students whose family lives outside Italy, these are calculated as the{' '}
        <strong>ISEE parificato</strong> (“equivalent ISEE”) through an authorised CAF in Italy.
      </P>

      <H3>Merit requirements</H3>
      <P>
        First-year students qualify on income alone. From the second year, you must have earned a
        minimum number of ECTS credits by the region’s deadline to keep or renew the scholarship.
      </P>

      <CtaBox label="Check my DSU eligibility">
        Find out if your family’s income qualifies for DSU. Bring your income documents for a free
        check.
      </CtaBox>

      <H2 id="documents">Documents from India</H2>
      <P>
        The documents below are what regional bodies normally ask Indian students for. The
        binding list is the one in your region’s bando.
      </P>
      <Checklist
        items={[
          'Family composition certificate (all members of the household)',
          'Income of each family member for the year the bando specifies (ITR, Form 16 or employer income certificate)',
          'Property and real-estate certificate, with the area in square metres, for property owned by family members',
          'Bank balance certificates on 31 December of the reference year for each family member',
          'Certificates legalised or apostilled and translated into Italian, as the bando requires',
          'Passport copies',
        ]}
      />

      <H2 id="process">Step-by-step DSU process</H2>
      <Steps
        items={[
          <>
            <strong className="font-semibold text-forest">Check the bando</strong> for your
            university’s region (usually published in June–July).
          </>,
          <>
            <strong className="font-semibold text-forest">
              Collect family documents in India,
            </strong>{' '}
            starting early because issuing them takes time.
          </>,
          <>
            <strong className="font-semibold text-forest">Apostille and translate</strong> the
            documents as required.
          </>,
          <>
            <strong className="font-semibold text-forest">Get the ISEE parificato</strong>{' '}
            calculated through an authorised CAF.
          </>,
          <>
            <strong className="font-semibold text-forest">Submit the DSU application</strong>{' '}
            online before the regional deadline (often July–September).
          </>,
          <>
            <strong className="font-semibold text-forest">
              Check the provisional and final rankings,
            </strong>{' '}
            and accept housing if offered.
          </>,
          <>
            <strong className="font-semibold text-forest">Keep your merit:</strong> earn the
            minimum credits for renewal.
          </>,
        ]}
      />

      <Note title="Plan for the gap">
        Rankings are published on the region’s own timetable, often well into the academic year,
        and the first grant instalment can arrive later still. Budget as though the scholarship
        has not yet been paid for your first term. See the{' '}
        <GuideLink id="P2">cost of studying guide</GuideLink> for a full breakdown.
      </Note>

      <H2 id="why-applications-fail">Common reasons DSU applications fail</H2>
      <Points
        items={[
          'Documents for the wrong reference year',
          'Missing a family member’s income or property certificate',
          'Translations or legalisation not as specified',
          'Applying for the ISEE parificato too late',
          'Missing the regional deadline because the university admission came late',
        ]}
      />

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        We read your region’s bando, list the exact documents your family needs, check every
        certificate before apostille and translation, coordinate the ISEE parificato and help you
        submit the application before the deadline. If the scholarship will not cover everything,
        we look at an <GuideLink id="P7">education loan</GuideLink> alongside it so your funding
        plan is complete before you fly.
      </P>
    </GuidePage>
  );
}
