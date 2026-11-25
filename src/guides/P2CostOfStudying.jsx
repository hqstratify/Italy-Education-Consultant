import GuidePage, { H2, H3, P, Points, Steps, Table, CtaBox, Note, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Is studying in Italy cheaper than the UK or Canada?',
    a: 'Usually yes. Public university fees in Italy are often a fraction of UK or Canadian fees, and DSU scholarships can lower the total further.',
  },
  {
    q: 'How much money do I need to show for the Italy student visa?',
    a: 'For 2026/27 and 2027/28 the minimum is €10,179.85 per year in traceable funds. Always check the current embassy checklist.',
  },
  {
    q: 'Which is the cheapest city for students in Italy?',
    a: 'Southern and mid-sized cities such as Messina, Bari, Padua or Turin usually cost less than Milan, Rome or Florence.',
  },
  {
    q: 'Can a scholarship pay my tuition fee?',
    a: 'Yes. DSU winners are usually exempt from tuition and also receive a cash grant and housing or meal support.',
  },
  {
    q: 'Can I work to cover living costs?',
    a: 'Students can work part-time within limits. It helps, but it should not be the main plan to pay rent.',
  },
];

export default function P2CostOfStudying() {
  return (
    <GuidePage
      meta={{
        path: '/cost-of-studying-in-italy/',
        breadcrumb: 'Cost of Studying in Italy',
        h1: 'Cost of Studying in Italy 2027 for Indian Students',
        subheading:
          'Fees, rent and a realistic monthly budget, plus how scholarships bring the total down.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P2}
      ctaLabel="Get my personal budget"
      faqs={faqs}
      relatedIds={['P6', 'P7', 'P13', 'P1']}
      formId="cost_p2"
      finalCta={{
        heading: 'Get your personal Italy budget, free',
        text: 'Tell Italy Education Consultants your course and preferred city. We’ll show you the real yearly cost and which scholarships you can apply for.',
        formHeading: 'Get my personal Italy budget',
      }}
    >
      <P>
        “Is Italy affordable?” is the first question most parents ask us. The honest answer is yes,
        often far more than the UK, US, Canada or Australia, but only if you choose the right
        university, city and scholarship. This guide breaks down every cost an Indian student faces
        in 2027: tuition, rent, food, transport, visa funds and one-time expenses. Italy Education
        Consultants builds a personal budget for every student who visits our Rajouri Garden
        office.
      </P>

      <H2 id="tuition">University tuition fees</H2>

      <H3>Public universities</H3>
      <P>
        Italian public universities usually set fees by family income and assets, measured through
        the ISEE (for international students, the “ISEE parificato”). Students from lower-income
        families can pay very little, and{' '}
        <GuideLink id="P6">DSU scholarship</GuideLink> winners are often exempt from fees
        altogether. Without an ISEE, students usually pay the university’s maximum fee band.
      </P>

      <Table
        head={['Type of university', 'Typical yearly tuition']}
        rows={[
          ['Public university with ISEE parificato', 'approx. €0 – €2,500'],
          ['Public university at the maximum band', 'approx. €2,500 – €4,500'],
          ['Private university', 'approx. €6,000 – €20,000+'],
        ]}
        caption="Indicative bands only: every university sets its own fees, plus a regional tax and stamp duty of around €150–€200 a year."
      />

      <H3>Application and test fees</H3>
      <P>
        Application fees range from free to about €100 per university. Entrance tests such as CEnT-S
        or IMAT charge their own fee for each sitting.
      </P>

      <H2 id="living-costs">Monthly cost of living by city</H2>
      <Table
        head={['City', 'Rent: room in shared flat', 'Total monthly budget incl. rent']}
        rows={[
          ['Milan', '€550 – €850', '€1,100 – €1,500'],
          ['Rome', '€450 – €700', '€950 – €1,300'],
          ['Bologna / Florence', '€400 – €650', '€900 – €1,200'],
          ['Turin / Padua / Pisa', '€300 – €500', '€750 – €1,000'],
          ['Southern cities (Naples, Bari, Messina)', '€250 – €400', '€650 – €900'],
        ]}
      />

      <H3>What a monthly budget includes</H3>
      <Points
        items={[
          'Rent and bills (electricity, gas, Wi-Fi): the biggest item, usually 45–60% of the budget',
          'Food: about €200–€300 when you cook, less if you eat at the university canteen (mensa)',
          'Transport: a student monthly pass costs about €20–€40 in most cities',
          'Phone and data: about €8–€15',
          'Books, personal costs and leisure: about €80–€150',
        ]}
      />

      <CtaBox label="Get my personal budget">
        Want these numbers for your city and course? We’ll build your personal Italy budget, free.
      </CtaBox>

      <H2 id="visa-funds">Funds needed for the student visa</H2>
      <Note title="The figure to plan around">
        The Italian authorities set a minimum each year that students must show in lawful,
        traceable funds, and a scholarship can count towards it. For 2026/27 the figure is{' '}
        <strong className="font-semibold text-forest">€10,179.85 per year</strong>. It is reset
        annually, so read the current figure off the Universitaly or embassy circular before you
        apply.
      </Note>
      <P>
        This is a minimum for the visa, not your real budget. See our{' '}
        <GuideLink id="P3">Italy student visa checklist</GuideLink>.
      </P>

      <H2 id="one-time-costs">One-time costs before and after you fly</H2>
      <Table
        head={['Item', 'Approximate cost']}
        rows={[
          [
            'Declaration of Value / CIMEA statement',
            'varies; CIMEA services are paid in euros',
          ],
          ['Apostille of documents (MEA)', 'per-document fee in India'],
          ['Translations into Italian (if asked)', 'per page'],
          ['Visa fee', 'as listed by VFS / the Italian Embassy'],
          ['Flight Delhi – Italy (one way)', '₹30,000 – ₹60,000'],
          ['Residence permit (permesso di soggiorno) kit, stamps and fee', 'about €100 – €130'],
          ['Health insurance or voluntary national health service registration', 'yearly'],
          ['Housing deposit', 'usually 1–2 months’ rent'],
        ]}
      />

      <H2 id="cut-costs">How to cut your costs</H2>
      <Steps
        items={[
          <>
            <strong className="font-semibold text-forest">Apply for the DSU scholarship:</strong>{' '}
            it can cover tuition, a yearly cash grant, housing and meals. Read the{' '}
            <GuideLink id="P6">DSU guide</GuideLink>.
          </>,
          <>
            <strong className="font-semibold text-forest">Choose your city carefully:</strong> the
            same degree can cost €300 a month less in Padua or Turin than in Milan.
          </>,
          <>
            <strong className="font-semibold text-forest">Use student discounts:</strong>{' '}
            canteens, transport passes, museums and trains.
          </>,
          <>
            <strong className="font-semibold text-forest">Work part-time:</strong> students can
            usually work part-time within legal limits. See our{' '}
            <GuideLink id="P13">part-time work guide</GuideLink>.
          </>,
          <>
            <strong className="font-semibold text-forest">Plan an education loan early:</strong>{' '}
            see <GuideLink id="P7">education loan options</GuideLink>.
          </>,
        ]}
      />

      <H2 id="when-costs-fall-due">When each cost actually falls due</H2>
      <P>
        Families often plan the yearly total correctly and still get caught out by the order in
        which money is needed. The heaviest months are the ones before you fly, when nothing has
        started yet. A rough sequence for a September intake:
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Winter before departure:</strong>{' '}
            apostille fees, translations and the Declaration of Value or CIMEA statement: small
            amounts individually, spread over weeks.
          </>,
          <>
            <strong className="font-semibold text-forest">Spring:</strong> application fees per
            university, and any entrance test fees such as CEnT-S or IMAT.
          </>,
          <>
            <strong className="font-semibold text-forest">Early summer:</strong> the funds for
            the visa must already be sitting in a traceable account. This is a balance to show,
            not a fee to pay, but it has to be there and seasoned.
          </>,
          <>
            <strong className="font-semibold text-forest">Just before departure:</strong> visa
            fee, flight, health insurance and usually a housing deposit of one to two months’
            rent.
          </>,
          <>
            <strong className="font-semibold text-forest">First month in Italy:</strong> the
            residence permit kit, the first month’s rent on top of the deposit already paid, and
            setting up a phone and transport pass.
          </>,
          <>
            <strong className="font-semibold text-forest">After enrolment:</strong> the first
            tuition instalment and the regional tax. DSU results usually come later in the
            academic year, so plan as though the scholarship has not yet arrived.
          </>,
        ]}
      />
      <P>
        That last point matters most. Regional scholarship rankings are published on the region’s
        own timetable, and a student who has budgeted only for the post-scholarship figure can be
        short during the first term. We build both versions of the budget, with and without the
        scholarship, for every student we work with.
      </P>

      <H2 id="sample-budget">
        Sample yearly budget (public university, mid-sized city, no scholarship)
      </H2>
      <Table
        head={['Item', 'Per year']}
        rows={[
          ['Tuition and regional tax', '€2,000 – €4,000'],
          ['Rent and bills', '€4,800 – €6,600'],
          ['Food, transport, phone, personal', '€3,600 – €4,800'],
          ['Total', '€10,400 – €15,400'],
        ]}
      />
      <P>
        With a full DSU scholarship, many students cover most of this. Final figures depend on the
        university and city.
      </P>
    </GuidePage>
  );
}
