import GuidePage, { H2, P, Points, Table, CtaBox, Note, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'Can international students work in Italy?',
    a: 'Yes. With a valid study residence permit, students can usually work part-time within legal limits.',
  },
  {
    q: 'How many hours can I work on a student permit in Italy?',
    a: 'Generally up to 20 hours a week, with an annual cap of about 1,040 hours. Check current rules before you start a job.',
  },
  {
    q: 'Can I work without speaking Italian?',
    a: 'Some jobs, such as tutoring, delivery and some university jobs, need little Italian, but basic Italian opens far more options.',
  },
  {
    q: 'Can part-time work pay my fees?',
    a: 'It helps with living costs, but it shouldn’t be your plan for fees or rent. Plan funding through savings, scholarships or a loan.',
  },
  {
    q: 'Can I work full-time in the holidays?',
    a: 'The permitted hours apply across the year. Ask us how the annual cap works for your case.',
  },
];

export default function P13PartTimeWork() {
  return (
    <GuidePage
      meta={{
        path: '/part-time-work-in-italy/',
        breadcrumb: 'Part-time Work in Italy',
        h1: 'Part-time Work Rules for Students in Italy',
        subheading:
          'What a study permit allows, what jobs students find, and how much it really helps.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P13}
      ctaLabel="Ask a counsellor"
      faqs={faqs}
      relatedIds={['P2', 'P6', 'P7', 'P1']}
      formId="parttime_p13"
      finalCta={{
        heading: 'Plan your Italy budget the realistic way',
        text: 'Talk to Italy Education Consultants in Rajouri Garden about costs, scholarships and part-time work, before you fly.',
        formHeading: 'Ask a counsellor',
      }}
    >
      <P>
        “Can I work while studying in Italy?” is a question we hear from almost every student and
        parent. Yes: international students with a valid study residence permit can usually work
        part-time, within limits set by Italian law. But part-time work should help with
        expenses, not fund your whole stay. Italy Education Consultants explains the rules, so
        you plan your budget realistically before you fly.
      </P>

      <H2 id="hours">How many hours can students work?</H2>
      <P>
        These are the limits set for non-EU students holding a study permit. Your contract can
        never run beyond the expiry of that permit.
      </P>
      <Points
        items={[
          <>
            Students holding a <em>permesso di soggiorno per studio</em> can generally work up to{' '}
            <strong className="font-semibold text-forest">20 hours a week</strong>, with an annual
            cap of about <strong className="font-semibold text-forest">1,040 hours</strong>.
          </>,
          <>
            You need a valid <GuideLink id="P3">residence permit</GuideLink> (or the receipt of
            your application) and a codice fiscale.
          </>,
          'The employer must register you with a regular contract. Avoid informal “cash” work, which can put your permit at risk.',
        ]}
      />

      <H2 id="jobs">Common student jobs</H2>
      <Table
        head={['Job', 'Italian needed?', 'Notes']}
        rows={[
          [
            'University jobs (collaborazioni studentesche: library, help desks)',
            'Basic to good',
            'Paid by the university; apply through the calls your university publishes',
          ],
          ['Tutoring and English teaching', 'Low', 'English is an advantage'],
          ['Hospitality: cafes, restaurants, hotels', 'Basic to good', 'Busiest in tourist cities'],
          ['Delivery and logistics', 'Low to basic', 'Flexible hours'],
          ['Retail and customer service', 'Good', 'Easier once you reach A2–B1 Italian'],
          [
            'Internships (tirocinio)',
            'Depends',
            'Often part of your degree and credited; some are paid',
          ],
        ]}
      />

      <H2 id="earnings">How much can you earn?</H2>
      <P>
        Part-time pay varies by city, sector and contract. Many student jobs pay roughly{' '}
        <strong>€7–€10 an hour</strong> before tax, though this moves with the city and the
        sector, and a contract is the only place the real figure is settled. Even at full
        permitted hours, earnings cover part of your monthly costs, not tuition plus living costs
        together. Use this when you read our <GuideLink id="P2">cost guide</GuideLink>.
      </P>

      <CtaBox label="Ask a counsellor">
        Want a realistic budget that includes part-time income? We’ll build one for your city.
      </CtaBox>

      <H2 id="italian">Does Italian help you find work?</H2>
      <P>
        Yes, a lot. Your degree may be fully in English, but most customer-facing jobs need at
        least basic Italian. Start at A1 before you fly and aim for A2–B1 in your first year. Ask
        us for free beginner resources.
      </P>

      <H2 id="tirocinio">Internships during your degree (tirocinio)</H2>
      <P>
        Many Italian degrees include or allow a <strong>tirocinio</strong>, a credited internship
        with a company or lab. It adds real work experience to your CV and often leads to
        contacts for after graduation. Your university’s career office lists opportunities.
      </P>

      <H2 id="taxes">Taxes and contracts</H2>
      <Points
        items={[
          <>
            You get a <strong className="font-semibold text-forest">codice fiscale</strong> (tax
            code), which every employer needs.
          </>,
          'Income from a regular contract is taxed under Italian rules. A low annual income may fall below the threshold at which tax is due, but the threshold changes, so check the figure for the year you are working.',
          <>
            Keep your payslips (<em>buste paga</em>): they support your permit renewal and{' '}
            <GuideLink id="P6">DSU applications</GuideLink>.
          </>,
        ]}
      />

      <H2 id="protect">Rules that protect your permit and scholarship</H2>
      <Points
        items={[
          'Stay within the hours your permit allows.',
          'Keep studying: permit renewal and the DSU scholarship depend on earning credits.',
          'If you have the DSU scholarship, check how income from work is treated in your region’s bando. Each regional body sets its own rules, and earnings can affect the following year’s eligibility.',
        ]}
      />
      <Note>
        This is the trade-off students miss. Hours spent working are hours not spent earning
        credits, and both your permit renewal and your scholarship renewal are tied to credits.
        A job that costs you an exam session can cost far more than it pays.
      </Note>

      <H2 id="finding-work">How students actually find their first job</H2>
      <P>
        Almost none of it happens through job portals. In most Italian university cities the
        first part-time job comes from being physically present and asking, which is why
        students who arrive a couple of weeks before term starts tend to find work sooner.
      </P>
      <Points
        items={[
          'University job calls (bandi) for library, help-desk and lab roles are posted on your university portal and have deadlines, so check it in your first week.',
          'Walking into cafes and shops near campus with a one-page Italian CV, in the quiet hours rather than at lunch.',
          'Student noticeboards and Facebook or Telegram groups for your city and university.',
          'Your course coordinator, for tutoring and lab assistant work in your own department.',
          'Indian and other international student associations, which pass work around informally.',
        ]}
      />
      <P>
        Wait until your residence permit application is in before you accept anything, and ask
        for a written contract every time.
      </P>

      <H2 id="after-graduation">After graduation</H2>
      <P>
        Graduates can usually apply to convert their study permit to look for work or take up a
        job in Italy. The job-search permit runs for up to a year and is not renewable, so a role
        has to be found inside it. Internships and part-time experience
        during your degree make this much easier.
      </P>

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        We explain work rules for your permit, plan your budget with realistic part-time income,
        point you to university job calls and internships, and help you start learning Italian
        before departure. If the numbers still do not add up, we look at{' '}
        <GuideLink id="P6">DSU</GuideLink> and an{' '}
        <GuideLink id="P7">education loan</GuideLink> with you at our Rajouri Garden office
        rather than letting you plan around work income you may not get.
      </P>
    </GuidePage>
  );
}
