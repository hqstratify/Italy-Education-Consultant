/**
 * ---------------------------------------------------------------------------
 * SITE CONTENT — single source of truth
 * ---------------------------------------------------------------------------
 * Anything marked TO CONFIRM is a placeholder. It must be replaced with
 * verified business information before this website goes live.
 *
 * Nothing in this file invents reviews, student names, university
 * partnerships, awards, affiliations or scholarship outcomes.
 * ---------------------------------------------------------------------------
 */
import { GOOGLE_BUSINESS_URL, HOURS } from './contact.js';
import { LOCATION_ROUTES } from './locations/index.js';
import {
  BRANCH_ROUTES,
  BRANCHES,
  branchPath,
  LOCATIONS_HUB,
} from './branches.js';

/**
 * Phone, hours and the Maps listing live in contact.js so that branches.js can
 * read them without site.js and branches.js importing each other. Re-exported
 * here so every existing `from '../data/site'` import keeps working.
 */
export {
  PHONE_DISPLAY,
  PHONE_DIGITS,
  PHONE_HREF,
  GOOGLE_BUSINESS_URL,
  HOURS,
} from './contact.js';

/** TO CONFIRM — direct Google Reviews link (only surface real reviews). */
export const GOOGLE_REVIEWS_URL = 'https://maps.app.goo.gl/w7wQryRTsKEsRbgY6';

/**
 * Owner-confirmed 19 Nov 2026 as this business's own account, in answer to
 * correction C12 (which had assumed it belonged to a different brand).
 */
/**
 * Hero eyebrow rating, and the figures shown in the trust bar, the reviews
 * section and the student stories page. All four read this one object.
 *
 * Set to 4.9 from 41 reviews on 8 Dec 2026, read off the live Google
 * listing. BOTH numbers changed: the rating is no longer 5.0, because a
 * review below five stars has landed.
 *
 * History, because it shows how fast this moves and in which directions:
 *
 *   25 Nov  5.0 / 43   histogram (41 five-star + 2 four-star); the headline
 *                      count was drifting between 39, 42 and 43 per load
 *   30 Nov  5.0 / 38   headline count; five reviews had gone
 *    8 Dec  4.9 / 41   headline count and rating, both moved
 *
 * So: the count goes DOWN as well as up, because Google removes reviews it
 * judges to be spam or policy violations, and the rating is not fixed at
 * 5.0 either. Never carry an old number forward, never round up, and read
 * the live listing — not the histogram, not a cached search result — before
 * changing either field.
 *
 * A site claiming a higher rating than the listing it links to is worse
 * than one claiming nothing: `count` may be set to null, and the UI then
 * omits it entirely. Consider doing that if this needs correcting again.
 */
export const GOOGLE_RATING = { stars: '4.9', count: 41 };

export const INSTAGRAM_URL = 'https://www.instagram.com/iestudyitaly';
export const INSTAGRAM_HANDLE = '@iestudyitaly';

/**
 * NAP — must stay identical here, in the footer, on the contact page, in the
 * schema and on the Google Business Profile (corrections C10 and C11).
 *
 * Postcode owner-confirmed 19 Nov 2026 as 110015, matching the Google
 * listing. The site previously showed 110027. Do not change it again
 * without checking Google first — repeated NAP edits hurt local ranking.
 */
export const ADDRESS_LINES = [
  'Italy Education Consultants',
  'Third Floor, B-11, Frontside,',
  'Block B, Rajouri Garden,',
  'New Delhi 110015',
];

/** Single-line NAP, for schema and anywhere the address must not wrap. */
export const ADDRESS_ONE_LINE =
  'Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi 110015';

export const POSTAL_CODE = '110015';

/**
 * [ADD] "How to reach us" line for the contact page (brief 2.4): nearest
 * Metro station and a recognisable landmark. Left null because guessing the
 * nearest station for this exact address would be inventing a fact. Set it to
 * a sentence such as:
 *   'Five minutes from Rajouri Garden Metro station (Blue and Pink lines), just behind [landmark].'
 * The block is hidden on the page while this is null.
 */
export const HOW_TO_REACH = null;

/**
 * Verified listing coordinates, resolved from the business Google Maps link.
 * `DIRECTIONS_URL` is the business's own short link, so "Get Directions" opens
 * the exact listing; the embed is pinned to the same coordinates.
 */
export const GEO = { lat: 28.6487068, lng: 77.12657 };

export const DIRECTIONS_URL = GOOGLE_BUSINESS_URL;

export const MAP_EMBED_URL =
  `https://www.google.com/maps?q=${encodeURIComponent(
    `Italy Education Consultants, ${ADDRESS_ONE_LINE}`
  )}&ll=${GEO.lat},${GEO.lng}&z=17&hl=en&output=embed`;



/**
 * Anchors for the two conversion destinations on the page.
 * `LEGAL_LINK_PREFIX` is prepended on the standalone legal pages so the same
 * navigation and footer components link back to the home page correctly.
 */
export const COUNSELLING_ANCHOR = '#counselling';
export const CONTACT_ANCHOR = '#contact';

/**
 * Trust-bar figures (brief 2.1 B). Owner confirmed on 19 Nov 2026 that all
 * four are provable from records, which is what correction C15 requires.
 * Refresh them with verified numbers each quarter (brief 2.6).
 *
 * Note: the label is "University connections", not "partner universities".
 * The brief only allows the word partner for universities you hold a real
 * agreement with — see PARTNER_UNIVERSITIES below.
 */
export const STATS = [
  { value: 11, suffix: 'K+', label: 'Students guided' },
  { value: 50, suffix: '+', label: 'University connections' },
  { value: 10, suffix: '', unit: ' Years', label: 'Experience' },
  { value: 99, suffix: '%', label: 'Visa success rate' },
];

/**
 * [ADD] Partner universities for the trust bar (brief 2.1 B).
 * Empty on purpose: the brief allows only universities you have a real
 * agreement or working relationship with, and naming one without that would
 * be a fabricated partnership. The strip is hidden while this is empty.
 * Format: { name: 'University of Padua', logo: '/images/partners/padua.webp' }
 */
export const PARTNER_UNIVERSITIES = [];

/**
 * ---------------------------------------------------------------------------
 * CANONICAL ORIGIN
 * ---------------------------------------------------------------------------
 * Non-www is the single working version of the site. Every canonical tag,
 * Open Graph URL, schema `@id` and sitemap entry must use this origin, and
 * www must 301-redirect here (see deploy/ and OWNER_ACTIONS.md).
 * No trailing slash — paths below supply their own.
 */
export const SITE_ORIGIN = 'https://italyeducationconsultants.com';

/**
 * ---------------------------------------------------------------------------
 * CONTENT PAGES (P1–P13 from the brief, section 3)
 * ---------------------------------------------------------------------------
 * The single registry behind the header menu, the footer quick links, the
 * homepage service and guide sections, and sitemap.xml.
 *
 * `published` is the switch. While it is false the page is NOT linked
 * anywhere and is NOT in the sitemap, so the site never ships a dead link or
 * sends Google to a 404. Build the page in Phase 3–5, flip the flag, done —
 * the menu, footer and sitemap all pick it up with no other edit.
 *
 * `group` places the page in the header menu described in brief section 2.2.
 * `card` / `blurb` are the homepage service-card texts from section 2.1 C.
 * ---------------------------------------------------------------------------
 */
export const CONTENT_PAGES = [
  {
    id: 'P1',
    path: '/italy-university-admissions/',
    label: 'University Admissions',
    group: 'Services',
    publish: '2026-12-02',
    published: true,
    card: 'University admissions',
    blurb: 'Italy university admission consultants in Delhi: shortlist, applications and offer letters',
    icon: 'GraduationCap',
    priority: '0.9',
  },
  {
    id: 'P2',
    path: '/cost-of-studying-in-italy/',
    label: 'Cost of Studying',
    group: 'Guides',
    publish: '2026-12-09',
    published: true,
    guide: 'Cost of Studying in Italy 2027',
    priority: '0.8',
  },
  {
    id: 'P3',
    path: '/italy-student-visa-checklist/',
    label: 'Student Visa',
    group: 'Services',
    publish: '2026-12-16',
    published: true,
    card: 'Student visa',
    blurb: 'Type D visa file prepared and checked line by line by our Delhi team',
    icon: 'Stamp',
    guide: 'Italy Student Visa Checklist 2027',
    priority: '0.8',
  },
  {
    id: 'P4',
    path: '/declaration-of-value-italy/',
    label: 'Declaration of Value & CIMEA',
    group: 'Services',
    publish: '2026-12-23',
    published: true,
    card: 'Declaration of Value & CIMEA',
    blurb: 'Which one you need, and getting it on time',
    icon: 'FileCheck',
    guide: 'Declaration of Value & CIMEA',
    priority: '0.8',
  },
  {
    id: 'P5',
    path: '/study-in-italy-without-ielts/',
    label: 'Without IELTS',
    group: 'Study Options',
    publish: '2026-12-30',
    published: true,
    guide: 'Study in Italy without IELTS',
    priority: '0.8',
  },
  {
    id: 'P6',
    path: '/dsu-scholarship-italy/',
    label: 'DSU Scholarship',
    group: 'Guides',
    publish: '2027-01-06',
    published: true,
    card: 'DSU scholarship',
    blurb: 'ISEE parificato, documents and deadlines',
    icon: 'Coins',
    guide: 'DSU Scholarship Guide 2027',
    priority: '0.9',
  },
  {
    id: 'P7',
    path: '/education-loan-for-italy/',
    label: 'Education Loan',
    group: 'Services',
    publish: '2027-01-13',
    published: true,
    card: 'Education loan',
    blurb: 'Loan options and documents for Indian families',
    icon: 'Landmark',
    priority: '0.8',
  },
  {
    id: 'P8',
    path: '/study-in-italy-after-12th/',
    label: "After 12th (Bachelor's)",
    group: 'Study Options',
    publish: '2027-01-20',
    published: true,
    guide: "Bachelor's in Italy after 12th",
    priority: '0.8',
  },
  {
    id: 'P9',
    path: '/masters-in-italy/',
    label: "Master's in Italy",
    group: 'Study Options',
    publish: '2027-01-27',
    published: true,
    guide: "Master's in Italy",
    priority: '0.8',
  },
  {
    id: 'P10',
    path: '/universitaly-pre-enrolment/',
    label: 'Universitaly Pre-enrolment',
    group: 'Services',
    publish: '2027-02-03',
    published: true,
    card: 'Universitaly pre-enrolment',
    blurb: 'Your pre-enrolment, done right the first time',
    icon: 'ClipboardCheck',
    priority: '0.8',
  },
  {
    id: 'P11',
    path: '/student-stories/',
    label: 'Student Reviews',
    group: 'Top',
    publish: '2027-02-10',
    published: false,
    priority: '0.7',
  },
  {
    id: 'P12',
    path: '/medicine-in-italy/',
    label: 'Medicine in Italy',
    group: 'Study Options',
    publish: '2027-02-17',
    published: true,
    guide: 'Medicine in Italy in English',
    priority: '0.8',
  },
  {
    id: 'P13',
    path: '/part-time-work-in-italy/',
    label: 'Part-time Work',
    group: 'Guides',
    publish: '2027-02-24',
    published: true,
    guide: 'Part-time work rules',
    priority: '0.7',
  },
];

/** Only pages that actually exist. Everything that links or indexes uses this. */
export const LIVE_PAGES = CONTENT_PAGES.filter((p) => p.published);

const livePage = (id) => LIVE_PAGES.find((p) => p.id === id);

/** Pages in one menu group that are live; used to hide empty dropdowns. */
export const liveGroup = (group) => LIVE_PAGES.filter((p) => p.group === group);

/**
 * The 6 homepage service cards (brief 2.1 C). The cards describe real
 * services, so they are always shown; each becomes a link only once its page
 * is published.
 */
export const SERVICE_CARDS = CONTENT_PAGES.filter((p) => p.card).map((p) => ({
  id: p.id,
  title: p.card,
  blurb: p.blurb,
  icon: p.icon,
  href: p.published ? p.path : null,
}));

/** The homepage "Free guides" list (brief 2.1 D). */
export const GUIDE_LINKS = CONTENT_PAGES.filter((p) => p.guide).map((p) => ({
  id: p.id,
  title: p.guide,
  href: p.published ? p.path : null,
}));

/**
 * Every indexable route on the site, in sitemap order.
 * `scripts/generate-sitemap.mjs` reads this list at build time, so a page
 * cannot go live without appearing in sitemap.xml.
 *
 * As pages P1–P13 are built, add each one here on its publish day.
 * `priority` is advisory only — Google ignores it, but it keeps the file
 * readable for the owner.
 */
export const ROUTES = [
  { path: '/', priority: '1.0' },
  { path: '/contact/', priority: '0.8' },
  // Published content pages are added automatically — see CONTENT_PAGES.
  ...LIVE_PAGES.map((p) => ({ path: p.path, priority: p.priority })),
  // Delhi's long location page — see src/data/locations/.
  ...LOCATION_ROUTES.map((l) => ({ path: l.path, priority: l.priority })),
  // /locations/ hub + the short location pages — see src/data/branches.js.
  ...BRANCH_ROUTES.filter((b) => b.path !== '/italy-education-consultants-delhi/').map((b) => ({
    path: b.path,
    priority: b.priority,
  })),
  { path: '/privacy-policy/', priority: '0.3' },
  { path: '/terms-and-conditions/', priority: '0.3' },
  { path: '/disclaimer/', priority: '0.3' },
];

/**
 * Everything an inline [[id|label]] link or a "Read next" card can point at:
 * the P1–P13 guides plus the L1–L10 city pages.
 *
 * GuideLink and GuidePage resolve ids against this list rather than
 * CONTENT_PAGES alone, so a guide can link to a city page and a city page can
 * link to a guide, with the same "only if published" safety in both
 * directions.
 */
export const LINKABLE_PAGES = [...CONTENT_PAGES, ...LOCATION_ROUTES, ...BRANCH_ROUTES];

/**
 * Links flagged `external` are real routes, so they are never prefixed with the
 * home-page path — they work identically from any page.
 */
export const CONTACT_PAGE = '/contact/';

/**
 * Header menu — the structure from brief section 2.2.
 *
 * A `children` array makes the item a dropdown. Dropdown contents are built
 * from the published content pages, so a group that has no live pages yet
 * falls back to the matching homepage section instead of showing an empty
 * menu. As P1–P13 are published the dropdowns fill in automatically.
 */
const pageLink = (p) => ({ label: p.label, href: p.path, external: true });

export const NAV_LINKS = [
  {
    label: 'Services',
    href: '#services',
    children: [
      { label: 'All services', href: '#services' },
      ...liveGroup('Services').map(pageLink),
    ],
  },
  // Hidden until at least one study-option page is live — an empty dropdown
  // is worse than no dropdown.
  ...(liveGroup('Study Options').length
    ? [{ label: 'Study Options', children: liveGroup('Study Options').map(pageLink) }]
    : []),
  {
    label: 'Guides',
    href: '#scholarships',
    children: [
      { label: 'Scholarships', href: '#scholarships' },
      ...liveGroup('Guides').map(pageLink),
    ],
  },
  { label: 'Why Us', href: '#why-us' },
  /**
   * Every piece of outcome evidence lives under one heading rather than
   * competing for space in the top row. Each section carries its own honesty
   * line: the visa row states that no consultancy can guarantee a visa, and
   * the offers row states that admission rests with the university.
   */
  {
    label: 'Student Success',
    href: '#achievements',
    children: [
      {
        label: 'Student Reviews',
        ...(livePage('P11') ? { href: '/student-stories/', external: true } : { href: '#stories' }),
      },
      { label: 'Visa Approvals', href: '#visa-approvals' },
      { label: 'University Offer Letters', href: '#offer-letters' },
    ],
  },
  { label: 'FAQ', href: '#faq' },
  {
    label: 'Locations',
    mega: true,
    footerHref: LOCATIONS_HUB,
    groups: [
      {
        label: 'India',
        items: BRANCHES.filter((b) => b.region === 'india').map((b) => ({
          label: b.city,
          href: branchPath(b),
        })),
      },
      {
        label: 'International',
        items: BRANCHES.filter((b) => b.region === 'international').map((b) => ({
          label: b.city,
          href: branchPath(b),
        })),
      },
    ],
  },
  { label: 'Contact Us', href: CONTACT_PAGE, external: true },
];

export const VALUE_CARDS = [
  { title: 'Clarity', body: 'Straightforward guidance at every stage.' },
  { title: 'Personalization', body: 'Recommendations based on your actual profile.' },
  { title: 'Transparency', body: 'Realistic expectations without false guarantees.' },
];

export const SERVICES = [
  {
    number: '01',
    icon: 'ClipboardCheck',
    title: 'Profile Evaluation & Counselling',
    body: 'Understand your eligibility, opportunities and the smartest route forward before you apply.',
    cta: 'Evaluate My Profile',
  },
  {
    number: '02',
    icon: 'GraduationCap',
    title: 'University & Course Selection',
    body: 'Build a personalized shortlist based on your academics, interests, budget and career direction.',
    cta: 'Find My Universities',
  },
  {
    number: '03',
    icon: 'FileText',
    title: 'University Application Assistance',
    body: 'Navigate documentation, deadlines and application requirements with structured expert guidance.',
    cta: 'Start My Application',
  },
  {
    number: '04',
    icon: 'Coins',
    title: 'Scholarship Guidance',
    body: 'Explore regional, university and other scholarship opportunities that may fit your profile.',
    cta: 'Check Scholarship Eligibility',
  },
  {
    number: '05',
    icon: 'Stamp',
    title: 'Italy Student Visa Guidance',
    body: 'Prepare your documentation and visa application carefully with Italy student visa consultants in Delhi.',
    cta: 'Get Visa Guidance',
  },
  {
    number: '06',
    icon: 'Compass',
    title: 'Pre-Departure Support',
    body: 'Prepare for accommodation, travel, documentation and your transition to student life in Italy.',
    cta: 'Prepare for Italy',
  },
];

export const STEPS = [
  {
    step: '01',
    title: 'Tell Us About Yourself',
    body: 'Share your academics, preferred programme, budget and career goals.',
  },
  {
    step: '02',
    title: 'Profile Evaluation',
    body: 'We assess your eligibility and identify realistic opportunities.',
  },
  {
    step: '03',
    title: 'University Shortlisting',
    body: 'Receive a personalized university and programme strategy.',
  },
  {
    step: '04',
    title: 'Applications',
    body: 'Prepare documents and navigate university applications.',
  },
  {
    step: '05',
    title: 'Scholarship & Visa Guidance',
    body: 'Prepare for applicable scholarships and the student visa process.',
  },
  {
    step: '06',
    title: 'Get Ready for Italy',
    body: 'Complete your pre-departure preparation and begin your next chapter.',
  },
];

export const SCHOLARSHIP_CARDS = [
  {
    icon: 'Landmark',
    title: 'Regional / DSU Scholarships',
    intro: 'Potential benefits may include:',
    items: ['Tuition support', 'Accommodation', 'Meals', 'Living allowances'],
  },
  {
    icon: 'School',
    title: 'University Scholarships',
    body: 'Explore merit-based and programme-specific opportunities offered by individual Italian universities.',
  },
  {
    icon: 'BadgeCheck',
    title: 'Government Scholarships',
    body: 'Understand applicable government-supported opportunities based on current eligibility and calls.',
  },
];

export const ELIGIBILITY_FACTORS = [
  'Academic profile',
  'Family financial circumstances',
  'University/programme',
  'Documentation',
  'Application deadlines',
];

export const SCHOLARSHIP_DOCUMENTS = [
  'Academic records',
  'Identity documents',
  'Income documentation',
  'Family composition documents',
  'Translations',
  'Legalization/Apostille documents',
  'Admission evidence',
];

export const WHY_US = [
  {
    icon: 'Compass',
    title: 'Italy-Focused Expertise',
    body: "Italy isn't a side destination in a giant catalogue.",
  },
  {
    icon: 'UserRound',
    title: 'Personalized Counselling',
    body: 'Recommendations begin with your actual profile.',
  },
  {
    icon: 'Route',
    title: 'End-to-End Support',
    body: 'From your first shortlist to pre-departure and arrival in Italy.',
  },
  {
    icon: 'Coins',
    title: 'Scholarship Guidance',
    body: 'Understand relevant funding opportunities.',
  },
  {
    icon: 'ListChecks',
    title: 'Structured Applications',
    body: 'Stay organized around requirements and deadlines.',
  },
  {
    icon: 'Stamp',
    title: 'Visa Preparation',
    body: 'Prepare confidently after receiving admission.',
  },
  {
    icon: 'MessagesSquare',
    title: 'Transparent Communication',
    body: "Know what's happening and what comes next.",
  },
  {
    icon: 'Heart',
    title: 'Student-First Approach',
    body: 'Your goals come before generic university lists.',
  },
  {
    icon: 'MapPin',
    title: 'A Delhi Office You Can Visit',
    body: 'Meet your counsellor in Rajouri Garden, or consult online from anywhere in India.',
  },
];

/**
 * ---------------------------------------------------------------------------
 * STUDENT REVIEWS — real, from the Google Business Profile
 * ---------------------------------------------------------------------------
 * Read off the live listing on 25 Nov 2026 (5.0, from 41 five-star and 2
 * four-star reviews). These replace six placeholder names and quotes that
 * stood here before and were never real feedback. Do not re-add those.
 *
 * Google shows a signed-out visitor only five reviews, so five is what could
 * be verified and five is what is published. Do not pad the list with
 * anything that is not on the listing.
 *
 * QUOTING RULE. Every quote is the reviewer's own wording. Where a quote is
 * shorter than the review it is a contiguous excerpt cut at sentence
 * boundaries, never stitched together from separate parts. Capitalisation
 * and spelling were corrected where the original slipped ("thoughout",
 * "aswell", lowercase names, "dov"); no word, claim or meaning was changed
 * and no sentence was added. The originals are on the listing if a quote
 * ever needs checking.
 *
 * The meta line is just the source. It is NOT a course: three of the five
 * reviewers never say what they are studying, and inventing one to fill the
 * line is exactly the sort of detail that must not be made up. The two who
 * do name a university say so inside their own quote. It is not a date
 * either — dated reviews age badly on the page, and the month added nothing
 * a reader wanted.
 *
 * Initials are what the avatar shows, so they must match the name.
 */
export const TESTIMONIALS = [
  {
    name: 'Aryan Gupta',
    initials: 'AG',
    meta: 'Google review',
    quote:
      'My name is Aryan and I will be studying bachelors in biology at Naples Federico this year. The team at Italy Education Consultants helped me throughout my admission, pre-enrolment, DoV, visa and accommodation process. My visa came in 9 days from the Bangalore consulate.',
  },
  {
    name: 'Manoj Mukherjee',
    initials: 'MM',
    meta: 'Google review',
    quote:
      'Best consultant, very cooperative, proper guidance, no waiting for any query. In a word I will say they guide me through entire process properly with hand holding so all can rely on the service. Good value for money, thanks.',
  },
  {
    name: 'Sonal Khatter',
    initials: 'SK',
    meta: 'Google review',
    quote:
      'I wanted to study abroad but wasn’t sure where to start, and they guided me through every step from choosing the right University to the application process. They also help me find options with free tuition fees and apply for regional scholarships, which made studying in Italy affordable for me.',
  },
  {
    name: 'Akshit Rawal',
    initials: 'AR',
    meta: 'Google review',
    quote:
      'Really delighted with the service for my younger sister. The consultants helped her achieve her Italy study abroad dream in very affordable manner. 7200 euro of regional scholarship and admission to the University of Padua.',
  },
  {
    name: 'Mansi Flora',
    initials: 'MF',
    meta: 'Google review',
    quote:
      'I received helpful guidance and detailed information about Italy universities, and opportunities for higher education abroad. The staff was very supportive, professional, and cooperative throughout the consultation.',
  },
];

/**
 * ---------------------------------------------------------------------------
 * STUDENT STORIES (page P11)
 * ---------------------------------------------------------------------------
 * EMPTY ON PURPOSE. The brief is explicit: this page is built from real
 * students only, with written consent, and no story, quote, name or photo may
 * be invented. None have been supplied yet, so the array is empty and P11 is
 * left unpublished in CONTENT_PAGES.
 *
 * To publish: add at least six entries (the brief asks for 6 x 120-150 words
 * to clear the 1,000-word rule), then set published: true on P11.
 *
 * Consent checklist before adding a story (brief P11): signed photo and quote
 * release, the student has approved the final text, no passport or visa
 * document images, no exact home addresses.
 *
 * Shape:
 * {
 *   name: 'First name only',
 *   course: 'MSc Computer Engineering',
 *   university: 'University of Padua',
 *   city: 'Padua',
 *   from: 'Rajouri Garden, Delhi',
 *   background: 'B.Tech CSE',
 *   intake: 'September 2026',
 *   challenge: '...',   // in the student's words
 *   whatWeDid: '...',
 *   outcome: '...',     // must match your own records
 *   quote: '...',       // unedited apart from spelling
 *   photo: '/images/stories/first-name.jpg',  // optional
 * }
 */
export const STUDENT_STORIES = [];

/**
 * [ADD] Video testimonials for P11 (brief: Week 8 drive).
 * Shape: { youtubeId: '...', caption: 'Name, Course, University, City, intake year' }
 */
export const STUDENT_VIDEOS = [];

/**
 * [ADD] "At a glance" figures for P11 - only numbers provable from records.
 * Each stays hidden until a real value is set.
 */
export const STORY_STATS = {
  studentsGuided: null,
  universitiesAttended: null,
  dsuScholarshipsWon: null,
};

export const FAQS = [
  {
    q: 'Why should I study in Italy?',
    a: 'Italy combines long-established universities, a wide range of English-taught programmes and comparatively accessible public university fees, alongside strong traditions in design, architecture, engineering, business and the arts. Whether it suits you specifically depends on your academic background, budget and career goals, which is exactly what a profile assessment is for.',
  },
  {
    q: 'Can Indian students study in Italy?',
    a: 'Yes. Indian students regularly apply to Italian universities for Bachelor’s, Master’s and other higher-education programmes. Admission depends on your academic qualifications, the individual university’s entry requirements and the pre-enrolment procedures applicable in the relevant academic year.',
  },
  {
    q: 'Can I study in Italy in English?',
    a: 'Many Italian universities offer degree programmes taught fully in English, particularly at Master’s level and in fields such as engineering, business, design and economics. Availability differs by university and intake, so the English-taught options relevant to you should be confirmed against the current programme catalogues.',
  },
  {
    q: 'Do I need IELTS to study in Italy?',
    a: 'It depends on the university and programme. Some institutions accept IELTS, TOEFL or other recognised English tests; some accept a medium-of-instruction certificate; others set their own internal assessment. Always confirm the current requirement for each specific programme, as policies can change from year to year.',
  },
  {
    q: 'Which intake is best for Italy?',
    a: 'The main intake for most Italian universities is the September/autumn intake, with some programmes also offering a spring intake. The right intake for you depends on your academic timeline, document readiness and the deadlines of your shortlisted programmes.',
  },
  {
    q: 'When should I start my application?',
    a: 'Starting early is strongly advised, usually around 8 to 12 months before your intended intake. Italian applications involve pre-enrolment steps, document verification, translations and legalisation, and scholarship calls with their own deadlines, so an early start gives you room to prepare properly.',
  },
  {
    q: 'Are Italian public universities affordable?',
    a: 'Public universities in Italy are generally more affordable than in many other popular study destinations, and tuition at many institutions is calculated with reference to family income documentation. Actual costs vary by university, programme and your individual circumstances, so they should be verified for each shortlisted option.',
  },
  {
    q: 'Are scholarships available for Indian students?',
    a: 'Eligible international students, including Indian students, may be able to apply for regional (DSU), university-level and certain government-supported scholarship opportunities. Eligibility criteria, benefits and deadlines are set by the awarding institutions and can change each academic year.',
  },
  {
    q: 'What is a DSU scholarship?',
    a: 'DSU (Diritto allo Studio Universitario) refers to right-to-study support administered at regional level in Italy. Depending on the region and the annual call, benefits may include tuition support, accommodation, meals or a living allowance. Criteria, benefit levels and available places are decided by the relevant regional authority.',
  },
  {
    q: 'Can scholarships cover tuition or accommodation?',
    a: 'Some scholarships may include tuition support, accommodation, meal services or a living allowance, while others are partial or purely merit-based. What is actually covered depends entirely on the specific scholarship, the region or university offering it and that year’s published call.',
  },
  {
    q: 'Is a scholarship guaranteed?',
    a: 'No. Scholarships are awarded by the relevant institutions or authorities based on their own criteria, available funding and the applicant pool. We help you understand the opportunities, requirements and documentation, but no consultancy can guarantee a scholarship outcome.',
  },
  {
    q: 'Can you guarantee admission?',
    a: 'No. Admission decisions are made solely by the universities. Our role is to help you build a realistic shortlist, prepare a well-organised application and meet the stated requirements and deadlines. That is very different from guaranteeing a result.',
  },
  {
    q: 'Can you guarantee an Italy student visa?',
    a: 'No. Student visas are issued at the discretion of the relevant Italian consular authorities in accordance with current rules. We provide guidance on documentation and preparation for the process; the decision is never ours to make, and requirements can change.',
  },
  {
    q: 'Can you help me choose universities?',
    a: 'Yes. University and course selection is a core part of our service. We build a shortlist around your academic record, chosen field, budget, intake and long-term career direction, rather than handing over a generic list.',
  },
  {
    q: 'Do you assist with Bachelor’s applications?',
    a: 'Yes. We guide students applying for Bachelor’s programmes in Italy, including eligibility assessment, programme selection, documentation, pre-enrolment steps and the applicable admission requirements.',
  },
  {
    q: 'Do you assist with Master’s applications?',
    a: 'Yes. We support Master’s and MBA applicants across fields such as engineering, business, design, architecture and the arts, from shortlisting through documentation and application submission.',
  },
  {
    q: 'Can students with backlogs apply?',
    a: 'It may be possible, depending on the number of backlogs, your overall academic record and the specific requirements of each university and programme. This is best assessed individually rather than answered with a blanket yes or no.',
  },
  {
    q: 'What documents do I need?',
    a: 'Requirements vary by programme, but commonly include academic transcripts and certificates, identity documents, a valid passport, language test results where applicable, a CV or statement of purpose, and, for scholarships, income and family composition documentation. Translations, legalisation or Apostille may also be required.',
  },
  {
    q: 'How long does admission take?',
    a: 'Timelines differ by university and intake. Some programmes respond within a few weeks of the application window closing; others take longer, especially where pre-enrolment or portfolio review is involved. Planning several months ahead is the safest approach.',
  },
  {
    q: 'Can I apply to multiple universities?',
    a: 'In most cases yes, though the number of universities or programmes you may apply to can be limited by university rules and by pre-enrolment procedures for a given academic year. We help you build a balanced shortlist within the applicable limits.',
  },
  {
    q: 'Do you provide support after admission?',
    a: 'Yes. Our guidance continues through the visa preparation stage and pre-departure planning, including documentation, accommodation preparation and getting ready for student life in Italy.',
  },
  {
    q: 'Do I need to know Italian?',
    a: 'Not necessarily for English-taught programmes, though some universities may ask for a basic level of Italian and certain programmes are taught in Italian only. Learning some Italian is genuinely useful for daily life, part-time opportunities and settling in.',
  },
  {
    q: 'How much does studying in Italy cost?',
    a: 'Your total cost depends on the university, whether it is public or private, the city you live in, your accommodation and your lifestyle. Tuition at public universities is often income-linked. We help you build a realistic budget estimate for your specific shortlist rather than quoting a single figure.',
  },
  {
    q: 'How do I know whether Italy is right for my profile?',
    a: 'That is precisely what the free profile assessment covers. We look at your academics, chosen field, budget and career goals and tell you honestly what looks realistic, including whether a different route would serve you better.',
  },
  {
    q: 'Where is your Italy education consultancy in Delhi?',
    a: 'Italy Education Consultants is at Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi 110015, near Rajouri Garden metro station. As Italy Education Consultants, we are open Monday to Saturday, 10:00 AM to 7:00 PM. Call +91 8796371248 to book a free profile check, or just walk in with your marksheets.',
  },
  {
    q: 'Do you guide students from outside Delhi?',
    a: 'Yes. We work with students from across India, including Noida, Ghaziabad, Meerut, Agra, Kanpur, Lucknow, Faizabad, Prayagraj and Varanasi, and the support is the same wherever you are: eligibility, course shortlists, applications, scholarships and the visa file.',
  },
  {
    q: 'Where do Delhi students apply for the Italy student visa?',
    a: 'Students resident in Delhi apply at the visa application centre that serves the Embassy of Italy in New Delhi. As Italy student visa consultants in Delhi, we review your complete file before the appointment.',
  },
  {
    q: 'How do I start?',
    a: 'Start with a free profile assessment. Share a few details about your academics, preferred programme and budget, and we will come back to you with a clear view of your options and the next steps.',
  },
];

export const FOOTER_LINKS = {
  quick: [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Scholarships', href: '#scholarships' },
    // Mirrors the Student Success menu in the header, so the proof sections
    // are reachable from the bottom of any page too.
    { label: 'Student Reviews', href: '#stories' },
    { label: 'Visa Approvals', href: '#visa-approvals' },
    { label: 'Offer Letters', href: '#offer-letters' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact Us', href: CONTACT_PAGE, external: true },
  ],
  /**
   * Brief 2.3: quick links to all 13 new pages. Only the published ones are
   * listed, so the footer never carries a dead link; the rest appear as they
   * go live. While none are published this column falls back to the homepage
   * service sections.
   */
  // City pages are excluded here — they get their own "Students we guide
  // from" column via <AreasWeServe variant="footer" />. Without the filter a
  // future Locations entry in CONTENT_PAGES would land in this column.
  services: LIVE_PAGES.filter((p) => p.group !== 'Locations').length
    ? LIVE_PAGES.filter((p) => p.group !== 'Locations').map((p) => ({
        label: p.label,
        href: p.path,
        external: true,
      }))
    : [
        { label: 'University Admissions', href: '#services' },
        { label: 'Student Visa Guidance', href: '#services' },
        { label: 'Declaration of Value & CIMEA', href: '#services' },
        { label: 'DSU Scholarship', href: '#scholarships' },
        { label: 'Universitaly Pre-enrolment', href: '#services' },
        { label: 'Education Loan', href: '#services' },
      ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy/', external: true },
    { label: 'Terms & Conditions', href: '/terms-and-conditions/', external: true },
    { label: 'Disclaimer', href: '/disclaimer/', external: true },
    // Required attribution for the CC BY-SA photography currently in use.
    // Remove once every image is replaced with the business's own photography.
    { label: 'Image Credits', href: '/image-credits.html', external: true },
  ],
};

export const COURSE_OPTIONS = [
  'Engineering',
  'Business / Management',
  'MBA',
  'Design',
  'Architecture',
  'Arts & Humanities',
  'Computer Science / IT',
  'Economics & Finance',
  'Fashion',
  'Other / Not sure yet',
];

export const QUALIFICATION_OPTIONS = [
  'Class 12 / Higher Secondary',
  'Diploma',
  'Bachelor’s (in progress)',
  'Bachelor’s (completed)',
  'Master’s (completed)',
  'Other',
];

export const INTAKE_OPTIONS = ['2027', '2028', 'Not decided yet'];

/** Brief 2.1 H adds a City field to the enquiry form. */
export const CITY_PLACEHOLDER = 'e.g. New Delhi';
