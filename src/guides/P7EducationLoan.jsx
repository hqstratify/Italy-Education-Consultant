import GuidePage, {
  H2,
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
    q: 'Can I get an education loan for studying in Italy?',
    a: 'Yes. Indian banks and NBFCs fund studies at recognised Italian universities, both secured and unsecured.',
  },
  {
    q: 'Can an education loan be shown for the Italy student visa?',
    a: 'A sanction letter or disbursed funds can support your proof of funds. Check the current consulate checklist for the accepted format.',
  },
  {
    q: 'Do I need collateral?',
    a: 'Not always. Unsecured loans are available based on the co-applicant’s income and the university, usually at a higher interest rate.',
  },
  {
    q: 'Does the DSU scholarship reduce the loan I need?',
    a: 'Yes. It can cover tuition, part of living costs and housing.',
  },
  {
    q: 'Is the interest tax-deductible?',
    a: 'Interest on an education loan for higher studies can be deducted under Section 80E. Confirm with your tax adviser.',
  },
];

export default function P7EducationLoan() {
  return (
    <GuidePage
      meta={{
        path: '/education-loan-for-italy/',
        breadcrumb: 'Education Loan for Italy',
        h1: 'Education Loan for Studying in Italy: Options for Indian Families',
        subheading:
          'How to fund an Italian degree, which loan type fits, and how it fits your visa file.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P7}
      ctaLabel="Plan my funding"
      faqs={faqs}
      relatedIds={['P1', 'P2', 'P6', 'P3']}
      formId="loan_p7"
      finalCta={{
        heading: 'Plan your Italy funding with experts',
        text: 'Visit Italy Education Consultants in Rajouri Garden for a free cost-and-funding plan built around your university and visa dates.',
        formHeading: 'Plan my funding',
      }}
    >
      <P>
        Italy is one of the most affordable study destinations in Europe, but families still need
        to plan for tuition, living costs and the visa funds requirement. An education loan
        spreads that cost over time, and the sanction letter can support your visa file. Italy
        Education Consultants helps families choose the right type of loan, prepare documents and
        time the disbursement around admission and visa dates. Final loan decisions, rates and
        terms always come from the lender.
      </P>

      <H2 id="how-much">How much funding do you need?</H2>
      <P>Start with three numbers:</P>
      <Steps
        items={[
          <>
            <strong className="font-semibold text-forest">Tuition and fees:</strong> often modest
            at public universities. See our <GuideLink id="P2">cost guide</GuideLink>.
          </>,
          <>
            <strong className="font-semibold text-forest">Living costs:</strong> rent, food and
            transport, depending on the city.
          </>,
          <>
            <strong className="font-semibold text-forest">Visa funds:</strong> at least{' '}
            <strong className="font-semibold text-forest">€10,179.85 per year</strong> in lawful,
            traceable funds. The amount is reset for each academic year, so read the figure off the
            current consulate checklist rather than assuming last year’s.
          </>,
        ]}
      />
      <P>
        A <GuideLink id="P6">DSU scholarship</GuideLink> can reduce all three. Plan the loan after
        checking DSU eligibility.
      </P>

      <H2 id="loan-types">Types of education loans</H2>
      <P>
        Terms differ sharply between lenders, and the table below describes the usual shape of
        each type rather than any one bank’s offer.
      </P>
      <Table
        head={['Loan type', 'Offered by', 'Collateral', 'Typical features']}
        rows={[
          [
            'Secured loan',
            'Public and private banks',
            'Property, FD or other security',
            'Larger amounts, generally lower interest rates, longer repayment',
          ],
          [
            'Unsecured loan',
            'Private banks and NBFCs',
            'No collateral; a co-applicant’s income is assessed',
            'Faster processing, generally higher interest rates, limits depend on university and co-applicant',
          ],
          [
            'Government-scheme loans',
            'Public sector banks',
            'Depends on amount',
            'Interest subsidy schemes may apply for eligible income groups; the bank can tell you whether you qualify',
          ],
        ]}
      />

      <H2 id="what-covered">What a loan usually covers</H2>
      <Points
        items={[
          'Tuition and university fees',
          'Living expenses (rent, food, transport)',
          'Travel to Italy',
          'Health insurance',
          'Laptop and study materials (some lenders)',
          'Loan insurance premium (some lenders)',
        ]}
      />

      <CtaBox label="Plan my funding">
        Not sure whether you need a secured or unsecured loan? We’ll estimate your total funding
        need and the documents lenders ask for.
      </CtaBox>

      <H2 id="documents">Documents lenders usually ask for</H2>
      <Checklist
        items={[
          'Admission or offer letter from the Italian university',
          'Academic records: Class 10, Class 12, degree and transcripts',
          'Cost of study: university fee details plus a living-cost estimate',
          'Student’s and co-applicant’s KYC (PAN, Aadhaar, passport)',
          'Co-applicant’s income proof: salary slips, ITRs, bank statements, or business financials',
          'Collateral documents (for secured loans)',
          'Test scores, if any',
        ]}
      />

      <H2 id="loan-and-visa">Loan and the Italy student visa</H2>
      <Note title="Timing matters more than the amount">
        A <strong>loan sanction letter</strong>, and in many cases the disbursed amount in the
        student’s or sponsor’s account, can support the proof-of-funds requirement. Consulates
        look for funds that are <strong>lawful and traceable</strong>, so plan disbursement timing
        with your <GuideLink id="P3">visa appointment</GuideLink>. Confirm the format your
        consulate accepts before you book.
      </Note>

      <H2 id="repayment">Repayment and tax benefit</H2>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Moratorium:</strong> most loans allow
            repayment to start after the course plus a grace period, with interest during study
            either paid or added to the loan.
          </>,
          <>
            <strong className="font-semibold text-forest">Tax benefit:</strong> interest paid on
            an education loan for higher studies can be deducted under{' '}
            <strong className="font-semibold text-forest">Section 80E</strong> of the Income Tax
            Act. The deduction covers the interest only, not the principal, and runs for up to eight
            consecutive years from the year repayment begins. It applies under the old tax
            regime and only to loans from banks or approved institutions.
          </>,
        ]}
      />

      <H2 id="comparing-offers">Comparing two loan offers properly</H2>
      <P>
        Families often compare only the headline interest rate, then find the cheaper-looking
        loan costs more overall. When you have two sanction letters in front of you, read these
        lines against each other, confirming each one with the lender:
      </P>
      <Points
        items={[
          <>
            <strong className="font-semibold text-forest">Margin money:</strong> the share of the
            total cost you must fund yourself. A loan covering 100% of costs can beat a cheaper
            one that covers only 85%.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Interest during the moratorium:
            </strong>{' '}
            whether simple interest accrues while you study, and whether paying it monthly
            reduces the final amount. Over a two-year master’s this difference is substantial.
          </>,
          <>
            <strong className="font-semibold text-forest">Processing fee and insurance:</strong>{' '}
            often a percentage of the sanctioned amount, sometimes added to the loan itself.
          </>,
          <>
            <strong className="font-semibold text-forest">Prepayment terms:</strong> whether you
            can repay early without a penalty once you start earning.
          </>,
          <>
            <strong className="font-semibold text-forest">Forex and disbursement:</strong> how
            the lender remits to Italy, the exchange rate applied and any per-transfer charge.
          </>,
          <>
            <strong className="font-semibold text-forest">
              Whether the letter suits your visa file:
            </strong>{' '}
            some consulates want specific wording or a disbursement schedule rather than a bare
            sanction.
          </>,
        ]}
      />

      <H2 id="timeline">Timeline</H2>
      <Table
        head={['When', 'What to do']}
        rows={[
          ['While applying', 'Estimate costs; check DSU eligibility; compare loan types'],
          ['On receiving the offer letter', 'Apply to 2–3 lenders; submit documents'],
          [
            '4–8 weeks before the visa appointment',
            'Get the sanction letter; plan disbursement for the visa funds',
          ],
          ['Before departure', 'First disbursement (tuition / living costs)'],
        ]}
      />

      <H2 id="how-we-help">How Italy Education Consultants helps</H2>
      <P>
        We calculate your total cost of study, prepare the cost letter and admission documents
        lenders ask for, introduce you to loan partners [ADD partner names once agreed], and align
        the loan timeline with your visa. We do not lend money or set interest rates; the lender
        decides.
      </P>
    </GuidePage>
  );
}
