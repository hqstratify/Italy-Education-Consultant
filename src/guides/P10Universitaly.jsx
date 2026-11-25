import GuidePage, {
  H2,
  P,
  Points,
  Steps,
  Checklist,
  CtaBox,
  Note,
  GuideLink,
} from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';

const faqs = [
  {
    q: 'What is Universitaly?',
    a: 'It is the official MUR portal where non-EU students submit pre-enrolment for Italian higher-education courses before applying for a study visa.',
  },
  {
    q: 'Is Universitaly the same as university admission?',
    a: 'No. Admission comes from the university. Universitaly pre-enrolment is the step that links your admission to your visa application.',
  },
  {
    q: 'What is the Universitaly deadline for 2027?',
    a: 'Each university sets its own date. Check your university’s notice and submit as early as possible.',
  },
  {
    q: 'How long does validation take?',
    a: 'It depends on the university, usually from a few days to a few weeks. Peak months take longer.',
  },
  {
    q: 'Can I change my consulate after submitting?',
    a: 'Only before validation, by contacting Universitaly technical assistance.',
  },
];

export default function P10Universitaly() {
  return (
    <GuidePage
      meta={{
        path: '/universitaly-pre-enrolment/',
        breadcrumb: 'Universitaly Pre-enrolment',
        h1: 'Universitaly Pre-enrolment 2027: A Step-by-Step Guide',
        subheading: 'The step between your offer letter and your visa, done right the first time.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P10}
      ctaLabel="Get help with Universitaly"
      faqs={faqs}
      relatedIds={['P3', 'P4', 'P1']}
      formId="universitaly_p10"
      finalCta={{
        heading: 'Let Italy specialists handle your Universitaly',
        text: 'Bring your offer letter to Italy Education Consultants, Rajouri Garden. We’ll complete your pre-enrolment and move straight to your visa file.',
        formHeading: 'Get help with Universitaly',
      }}
    >
      <P>
        Every Indian student who needs a visa to study at an Italian university must complete{' '}
        <strong>pre-enrolment on Universitaly</strong>, the official portal of Italy’s Ministry of
        University and Research (MUR). Your university validates the application, and only then
        can the Italian Embassy or Consulate process your study visa. A wrong document, the wrong
        consulate or a missed university deadline can hold up the whole process. Italy Education
        Consultants completes Universitaly applications with students at our Rajouri Garden
        office.
      </P>

      <H2 id="who-needs">Who needs Universitaly pre-enrolment?</H2>
      <P>
        Non-EU students living outside Italy who need a visa to enrol in the first year of a
        bachelor’s, master’s, single-cycle or AFAM course. That includes almost every Indian
        student. Some private universities run their own parallel procedure instead, which their
        admission notice will set out.
      </P>

      <H2 id="before-you-start">Before you start: what to keep ready</H2>
      <Checklist
        items={[
          'Passport (scanned, valid)',
          'Passport-size photograph (digital)',
          'Admission or acceptance letter from the university, if already issued',
          'Final school or degree certificates and transcripts',
          <>
            <GuideLink id="P4">Declaration of Value or CIMEA statement</GuideLink>, if already
            available
          </>,
          'Language certificate (English or Italian) as required by your course',
          'Your Italian Embassy/Consulate jurisdiction in India',
        ]}
      />

      <H2 id="step-by-step">Step by step</H2>
      <Steps
        items={[
          <>
            <strong className="font-semibold text-forest">Create an account</strong> on
            universitaly.it and choose the international student pre-enrolment area.
          </>,
          <>
            <strong className="font-semibold text-forest">Fill in personal details</strong>{' '}
            exactly as in your passport.
          </>,
          <>
            <strong className="font-semibold text-forest">Select your university and course.</strong>{' '}
            In most cases you choose the course you have been admitted to.
          </>,
          <>
            <strong className="font-semibold text-forest">Upload documents:</strong> passport,
            photo, qualifications and any documents your university asks for.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Choose the Italian diplomatic representation
            </strong>{' '}
            that covers your place of residence in India.
          </>,
          <>
            <strong className="font-semibold text-forest">Submit the application</strong> before
            your university’s Universitaly deadline.
          </>,
          <>
            <strong className="font-semibold text-forest">Wait for university validation.</strong>{' '}
            You receive an email from the portal (sent from noreply@cineca.it) once it is
            validated.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Download the pre-enrolment summary
            </strong>{' '}
            and book your visa appointment.
          </>,
        ]}
      />

      <CtaBox label="Get help with Universitaly">
        Already holding an offer? Book a Universitaly session. We’ll complete and check it with
        you in one sitting.
      </CtaBox>

      <H2 id="deadlines">Deadlines: each university sets its own</H2>
      <P>
        There is no single national date. Universities publish their own Universitaly deadlines,
        and for 2026/27 these ranged roughly from <strong>mid-May to 30 September</strong>, with
        limited-enrolment courses often earlier. Dates are published per university and change
        each year, so confirm yours rather than working from last year’s. The study
        visa itself must be issued by the date set in the ministerial circular:{' '}
        <strong>30 November 2026</strong> for 2026/27 and <strong>31 October 2027</strong> for
        2027/28.
      </P>
      <Note title="Our advice">
        Submit Universitaly as soon as the portal opens and your offer arrives. Visa slots in
        Delhi tighten from June.
      </Note>

      <H2 id="mistakes">Common mistakes</H2>
      <Points
        items={[
          'Name spelling that doesn’t match the passport',
          'Choosing a different course from the one you were admitted to',
          'Selecting the wrong embassy or consulate (it can be changed only before validation, through Universitaly technical assistance)',
          'Uploading provisional certificates when the university asked for final ones',
          'Waiting for validation without checking the university’s email or portal messages',
          'Missing the university’s own deadline, which may be earlier than you expect',
        ]}
      />

      <H2 id="delayed-validation">What to do if validation is delayed</H2>
      <P>
        Validation is done by a person at the university’s international office, not by the
        portal, so it moves at the speed of that office. In June and July, when thousands of
        applications land at once, a few weeks of silence is normal rather than a sign that
        something is wrong. What matters is knowing when silence has stopped being normal.
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Check your spam folder first.</strong>{' '}
            The validation email comes from an automated address and is frequently filtered.
          </>,
          <>
            <strong className="font-semibold text-forest">Log in to the portal directly</strong>{' '}
            rather than waiting for email. The application status updates there first.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Re-read the university’s own instructions.
            </strong>{' '}
            Some ask you to email the international office separately once you have submitted,
            and will not look at your file until you do.
          </>,
          <>
            <strong className="font-semibold text-forest">Chase politely, in writing,</strong>{' '}
            quoting your application number and course. One clear email to the right office is
            worth more than several to a general address.
          </>,
          <>
            <strong className="font-semibold text-forest">Do not submit a second application</strong>{' '}
            to force things along. Duplicates confuse the queue and can delay you further.
          </>,
        ]}
      />
      <P>
        Because validation sits between your offer and your visa appointment, a delay here
        compresses everything after it. That is why we submit as early as possible and follow up
        on your behalf rather than waiting.
      </P>

      <H2 id="after-validation">After validation</H2>
      <Steps
        items={[
          <>
            Book your VFS appointment (<GuideLink id="P3">visa checklist</GuideLink>).
          </>,
          <>
            Complete your DoV/CIMEA if not done (<GuideLink id="P4">guide</GuideLink>).
          </>,
          <>
            Prepare DSU documents (<GuideLink id="P6">guide</GuideLink>).
          </>,
          'Plan housing and arrival.',
        ]}
      />

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        We check your documents, fill in Universitaly with you, select the right consulate,
        monitor validation, follow up with the university’s international office if it is
        delayed, and move straight on to your{' '}
        <GuideLink id="P3">visa file</GuideLink>. It is the same team that handled your{' '}
        <GuideLink id="P1">admission</GuideLink>, working from one office in Rajouri Garden,
        Delhi.
      </P>
    </GuidePage>
  );
}
