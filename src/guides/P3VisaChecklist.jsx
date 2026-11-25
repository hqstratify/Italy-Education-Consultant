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
    q: 'How much bank balance is required for an Italy student visa?',
    a: 'For the 2026/27 and 2027/28 academic years the minimum is €10,179.85 per year, from lawful and traceable sources. A scholarship can count towards it.',
  },
  {
    q: 'Is IELTS mandatory for the Italy student visa?',
    a: 'The visa follows your admission. If your university admitted you without IELTS (for example on an MOI letter), you show the document your university accepted.',
  },
  {
    q: 'Can my parents be my financial sponsor?',
    a: 'Yes. Include a sponsorship affidavit, proof of relationship and their income documents.',
  },
  {
    q: 'Do I need a Declaration of Value for the visa?',
    a: 'Many universities and consulates ask for a Declaration of Value or a CIMEA statement. We confirm which one applies to you.',
  },
  {
    q: 'What happens after I land in Italy?',
    a: 'You must apply for your residence permit within 8 working days of arrival.',
  },
];

export default function P3VisaChecklist() {
  return (
    <GuidePage
      meta={{
        path: '/italy-student-visa-checklist/',
        breadcrumb: 'Italy Student Visa Checklist',
        h1: 'Italy Student Visa (Type D) Checklist 2027 for Indian Students',
        subheading:
          'Every document, in the right order, checked line by line before your VFS appointment.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P3}
      ctaLabel="Book free document check"
      faqs={faqs}
      relatedIds={['P1', 'P4', 'P10', 'P2']}
      formId="visa_p3"
      finalCta={{
        heading: 'Free visa document check at Rajouri Garden',
        text: 'Bring your file to Italy Education Consultants. We’ll check every document against the latest checklist before your VFS appointment.',
        formHeading: 'Book your free document check',
      }}
    >
      <P>
        Your admission is done, but the visa is where most delays happen: a missing apostille,
        funds that don’t match the rules, or a Declaration of Value started too late. Indian
        students apply for a national long-stay <strong>Type D study visa</strong> through VFS
        Global on behalf of the Italian Embassy or Consulate for their jurisdiction. This checklist
        covers what you need for university enrolment in the 2026/27 and 2027/28 academic years.
        Italy Education Consultants checks every visa file at our Rajouri Garden office before
        submission.
      </P>

      <H2 id="who-needs">Who needs a Type D study visa?</H2>
      <P>
        Any Indian citizen enrolling in a full bachelor’s, master’s, single-cycle or AFAM (art,
        music, design academy) course in Italy that lasts more than 90 days. Only students
        enrolling in the <strong>first year</strong> apply for a study visa. Students in later
        years renew their residence permit in Italy.
      </P>

      <H2 id="deadlines">Key deadlines</H2>
      <Table
        head={['Academic year', 'Last date the visa can be issued']}
        rows={[
          ['2026/27', '30 November 2026'],
          ['2027/28', '31 October 2027'],
        ]}
        caption="Visa appointments in Delhi fill up fast between June and August, so plan your documents backwards from your target appointment date."
      />

      <H2 id="checklist">The checklist</H2>
      <P>
        This is the usual set of documents. Your consulate publishes the binding list, so check
        the current VFS India checklist for your jurisdiction before you assemble the file.
      </P>

      <H3>Identity and application</H3>
      <Checklist
        items={[
          'Passport issued within the last 10 years, valid at least 3 months beyond the visa, with 2 blank pages, plus copies of previous passports',
          'Completed national visa application form, signed',
          'Recent passport-size photographs to the embassy’s specification',
          'Visa fee, paid as instructed by VFS',
        ]}
      />

      <H3>Admission and academic documents</H3>
      <Checklist
        items={[
          <>
            <GuideLink id="P10">Universitaly pre-enrolment</GuideLink> summary, validated by the
            university
          </>,
          'Admission or offer letter from the Italian university',
          'Original Class 10, Class 12 and degree certificates and transcripts, with copies',
          'Apostille from the MEA on the documents that need it',
          <>
            <GuideLink id="P4">Declaration of Value or CIMEA statement</GuideLink>, if your
            university asks for it
          </>,
          'Language certificate (IELTS/TOEFL, MOI or Italian certificate) as per your admission',
        ]}
      />

      <H3>Financial documents</H3>
      <Checklist
        items={[
          <>
            Proof of funds of at least{' '}
            <strong className="font-semibold text-forest">€10,179.85 per year</strong> (about €783
            a month over the academic year), from lawful and traceable sources. Cash is not
            accepted.
          </>,
          'Bank statements, stamped and signed by the bank; six months is the usual period, but consulates differ, so check which they ask for',
          'If a parent is the sponsor: affidavit of support, relationship proof (birth certificate) and the sponsor’s income documents (ITRs, salary slips or business proof)',
          <>
            Scholarship letter (<GuideLink id="P6">DSU</GuideLink> or other), if any: it can count
            towards the funds
          </>,
          <>
            <GuideLink id="P7">Education loan</GuideLink> sanction letter, if any
          </>,
        ]}
      />

      <H3>Accommodation, travel and insurance</H3>
      <Checklist
        items={[
          'Proof of accommodation in Italy: university residence letter, rent contract or hostel booking, as accepted by your consulate',
          'Flight reservation (a booking, not a paid ticket, unless asked)',
          'Health insurance valid in Italy for the visa period, with cover of at least €30,000 for illness, accident and hospital treatment',
        ]}
      />

      <CtaBox label="Book free document check">
        Book a free visa document check. Our counsellors go through your file line by line before
        your appointment.
      </CtaBox>

      <H2 id="mistakes">The 3 mistakes that delay Italy visas</H2>
      <Steps
        items={[
          <>
            <strong className="font-semibold text-forest">
              Certificates not apostilled or legalised correctly.
            </strong>{' '}
            Check which documents need an MEA apostille before you apply.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Starting the Declaration of Value or CIMEA too late.
            </strong>{' '}
            It takes weeks, so start it as soon as you have an offer.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Financial documents that don’t match the rules.
            </strong>{' '}
            Sudden large deposits, unclear sources or the wrong sponsor documents cause refusals.
            We check them line by line.
          </>,
        ]}
      />

      <H2 id="permesso">After the visa: the 8-day residence permit rule</H2>
      <P>
        Within <strong>8 working days</strong> of arriving in Italy, you must apply for a{' '}
        <em>permesso di soggiorno</em> (residence permit) for study, usually through a post-office
        kit and then at the Questura (police headquarters). Keep the receipt: it is your proof of
        legal stay while the permit is processed. We prepare you for this before you fly.
      </P>

      <H2 id="appointment">Booking the VFS appointment</H2>
      <P>
        Indian applicants submit through VFS Global on behalf of the Italian Embassy or Consulate
        that covers their jurisdiction, which is decided by where you live rather than where you
        studied. Slots for Delhi open on the VFS portal and are taken
        quickly once results are released, so treat the appointment date as the fixed point and
        work backwards from it.
      </P>
      <Points
        items={[
          'Check which consular jurisdiction your address falls under before creating an account. Applying to the wrong one costs weeks.',
          'Have your Universitaly pre-enrolment validated first; most checklists expect it at submission.',
          'Book as soon as your offer letter and funds are in place, even if one supporting document is still in progress.',
          'Carry originals plus one clear photocopy of everything, arranged in the order of the checklist.',
          'Go in person: biometrics are collected at the centre.',
        ]}
      />

      <H2 id="how-long">How long does the visa take?</H2>
      <P>
        The embassy usually decides within a few weeks of a complete application, though published
        processing times change through the year. Peak season (July–August) takes longer, so apply as early as your
        documents allow.
      </P>
    </GuidePage>
  );
}
