/**
 * ---------------------------------------------------------------------------
 * BRANCHES — one source of truth for every location
 * ---------------------------------------------------------------------------
 * Drives: the navbar Locations dropdown, the footer Locations column, the
 * homepage locations section, the /locations/ hub, the 17 short location
 * pages, ROUTES and the sitemap. Adding a city means editing this file only.
 *
 * `type` is deliberately honest and load-bearing:
 *
 *   'office'       → a real, staffed address. The page and cards show the
 *                    address, phone, hours and a Maps link, and the page
 *                    emits LocalBusiness schema.
 *   'service-area' → students served online, with the Delhi office to visit.
 *                    NO address is shown anywhere and the page emits Service
 *                    schema with areaServed instead.
 *
 * Every row the owner marked "CONFIRM" is kept as 'service-area' with its
 * address held in a COMMENT rather than a data field, so an unconfirmed
 * address never reaches the browser bundle at all. To promote one: flip
 * `type` to 'office' and move the commented address into an `office` block
 * like Delhi's.
 *
 * Only Rajouri Garden is published as an office (correction C10/C11: one NAP,
 * identical to the Google Business Profile).
 * ---------------------------------------------------------------------------
 */
import { PHONE_DISPLAY, PHONE_HREF, GOOGLE_BUSINESS_URL, HOURS } from './contact.js';

const DELHI_OFFICE = {
  address: [
    'Third Floor, B-11, Frontside,',
    'Block B, Rajouri Garden,',
    'New Delhi 110015',
  ],
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: PHONE_HREF,
  hours: `${HOURS.days}, ${HOURS.time}`,
  mapUrl: GOOGLE_BUSINESS_URL,
};

export const BRANCHES = [
  /* ----------------------------- INDIA ----------------------------- */
  {
    id: 'B1',
    slug: 'delhi',
    city: 'Delhi',
    region: 'india',
    type: 'office',
    ownPage: false, // keeps its existing long page at the same URL
    office: DELHI_OFFICE,
    seo: {
      title: 'Italy Education Consultants in Delhi | Rajouri Garden',
      description:
        'Italy Education Consultants in Rajouri Garden, New Delhi: Italian university admissions, DSU scholarships and Type D student visa guidance. Free profile check.',
    },
    intro: [],
  },
  {
    id: 'B2',
    slug: 'noida',
    city: 'Noida',
    region: 'india',
    type: 'service-area',
    // CONFIRM — group office (Apical Immigration Experts). Promote to
    // type: 'office' and move this into `office` only once confirmed as a
    // staffed Italy Education Consultants address.
    // CONFIRM address (kept as a comment, not data, so nothing unverified
    // is shipped in the JS bundle): i-THUM Tower A Office 1122 11th Floor Sector 62 Noida 201309
    seo: {
      title: 'Italy Education Consultants in Noida',
      description:
        'Planning to study in Italy from Noida? Italian public university admissions, DSU scholarships and Type D visa guidance, online or at our Delhi office.',
    },
    intro: [
      'Noida sends more engineering and management graduates abroad each year than almost anywhere else in the NCR, and a growing number are looking at Italy rather than the usual English-speaking destinations. Students from Amity, Jaypee, Sharda, Galgotias and the AKTU-affiliated colleges around Sector 62 and Greater Noida typically come to us for English-taught Master’s programmes in computer, mechanical and management engineering, or for economics and management at Italian public universities.',
      'We guide Noida students online — counselling, transcript checks, applications, the DSU scholarship file and the Type D visa file are all handled over video calls. Our office is in Rajouri Garden, around an hour across the city, and many families come in once before the visa appointment.',
    ],
  },
  {
    id: 'B3',
    slug: 'ghaziabad',
    city: 'Ghaziabad',
    region: 'india',
    type: 'service-area', // CONFIRM — mark as office only if a real staffed address exists
    seo: {
      title: 'Italy Education Consultants in Ghaziabad',
      description:
        'Italy study guidance for Ghaziabad students: Italian public university admissions, DSU scholarships, document recognition and Type D visa support.',
    },
    intro: [
      'Ghaziabad students arrive with strong technical profiles and a clear budget in mind, which is a good fit for Italy. Graduates of ABES, KIET, IMS and the other AKTU colleges along the NH-9 corridor usually apply for English-taught Master’s degrees in engineering, computer science and management, where Italian public universities set fees against family income rather than charging a flat international rate.',
      'Everything is handled online, from the first profile check through to the visa file. Trans-Hindon and Indirapuram families often prefer to visit our Rajouri Garden office in person once documents are ready, which is a straightforward trip on the Blue Line.',
    ],
  },
  {
    id: 'B4',
    slug: 'faridabad',
    city: 'Faridabad',
    region: 'india',
    type: 'service-area', // CONFIRM — mark as office only if a real staffed address exists
    seo: {
      title: 'Italy Education Consultants in Faridabad',
      description:
        'Italy study guidance for Faridabad students: Italian public university admissions, DSU scholarships and Type D visa support, online or at our Delhi office.',
    },
    intro: [
      'Faridabad’s engineering intake — J.C. Bose University of Science and Technology, Manav Rachna and the surrounding colleges — produces exactly the profile Italian technical universities look for: a four-year degree with a heavy core in mathematics and physics. Most students we work with from Faridabad apply for Master’s programmes in mechanical, automotive or production engineering, fields where Italy has a genuine industrial reputation rather than just a marketing one.',
      'Counselling, credit mapping and the visa file are done remotely. Our only office is in Rajouri Garden, New Delhi, which is a direct run up the Mathura Road for families who want to come in.',
    ],
  },
  {
    id: 'B5',
    slug: 'lucknow',
    city: 'Lucknow',
    region: 'india',
    type: 'service-area',
    // CONFIRM — group office: Suite 104, Eldeco Elegante, Vibhuti Khand, Gomti Nagar, Lucknow 226010
    // CONFIRM address (kept as a comment, not data, so nothing unverified
    // is shipped in the JS bundle): Suite 104 Eldeco Elegante Vibhuti Khand Gomti Nagar Lucknow 226010
    seo: {
      title: 'Italy Education Consultants in Lucknow',
      description:
        'Italy study guidance for Lucknow students: Italian university admissions, DSU scholarships, Declaration of Value and Type D visa support.',
    },
    intro: [
      'Lucknow students tend to come to Italy from two directions. Graduates of the University of Lucknow, BBAU and Integral University looking at Master’s degrees in economics, management or the sciences; and architecture and design students, for whom Italy is an obvious destination rather than a compromise. Both groups benefit from the same thing: public university fees calculated against family income, with the regional DSU scholarship on top.',
      'We work with Lucknow families online, which in practice means evening video calls once students are home from college. Document collection from Lucknow institutions can be slow, so we start transcripts and attestation earlier than most agencies would.',
    ],
  },
  {
    id: 'B6',
    slug: 'meerut',
    city: 'Meerut',
    region: 'india',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants in Meerut',
      description:
        'Italy study guidance for Meerut students: admissions to Italian public universities, DSU scholarships and student visa support, online or in Delhi.',
    },
    intro: [
      'Meerut students usually reach us through CCS University and the engineering and management colleges around it, and the questions are almost always about cost before they are about course. That is the right order, and it is where Italy does well: a public university place with income-linked fees is often cheaper over two years than a private Indian programme, before any scholarship.',
      'We handle Meerut applications remotely, from profile check to visa file. The Rapid Rail has made the trip to our Rajouri Garden office short enough that most families now visit once, usually to have original documents checked before the Declaration of Value is started.',
    ],
  },
  {
    id: 'B7',
    slug: 'jaipur',
    city: 'Jaipur',
    region: 'india',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants in Jaipur',
      description:
        'Italy study guidance for Jaipur students: Italian university admissions, design and architecture pathways, DSU scholarships and Type D visa support.',
    },
    intro: [
      'Jaipur sends us a different mix from the NCR. Alongside MNIT and University of Rajasthan engineering graduates, we see architecture and design students — a city built on craft produces students who want to study where that is taken seriously, and Italian design and architecture schools are among the few places that genuinely qualify.',
      'Design applications need more lead time than most: portfolios, and sometimes an entrance test, sit on top of the usual transcript and recognition work. We plan Jaipur applications backwards from the portfolio deadline. All counselling is online, with our Delhi office available for a document check.',
    ],
  },
  {
    id: 'B8',
    slug: 'mumbai',
    city: 'Mumbai',
    region: 'india',
    type: 'service-area',
    // CONFIRM — group office: Office 10, 1st Floor, Laxmi Chambers, Gaondevi Maidan, Thane West 400601
    // CONFIRM address (kept as a comment, not data, so nothing unverified
    // is shipped in the JS bundle): Office 10 1st Floor Laxmi Chambers Gaondevi Maidan Thane West 400601
    seo: {
      title: 'Italy Education Consultants in Mumbai',
      description:
        'Italy study guidance for Mumbai students: Italian public university admissions, fashion and finance pathways, DSU scholarships and Type D visa support.',
    },
    intro: [
      'Mumbai students ask sharper questions about return on investment than most, and Italy answers them well in two areas in particular: finance and management at public universities, and fashion, luxury management and design, where Milan is not a sideways move. Graduates of Mumbai University colleges, VJTI and ICT also apply strongly to Italian engineering and chemical engineering programmes.',
      'Our counselling for Mumbai is online end to end, including the DSU scholarship file and the visa document check. Students apply through the Italian consular jurisdiction that covers Maharashtra, which differs from Delhi — we confirm yours before you book anything.',
    ],
  },
  {
    id: 'B9',
    slug: 'pune',
    city: 'Pune',
    region: 'india',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants in Pune',
      description:
        'Italy study guidance for Pune students: Italian public university admissions, engineering and design pathways, DSU scholarships and visa support.',
    },
    intro: [
      'Pune is a student city with a habit of looking abroad, and Savitribai Phule Pune University, COEP and Symbiosis graduates make competitive applicants for Italian Master’s programmes in automotive, mechanical and computer engineering as well as management. The automotive link in particular is real: Pune’s industry and Italy’s overlap closely enough that the degree reads well on both sides.',
      'We guide Pune students online, from the first eligibility check through credit mapping, the scholarship file and the visa documents. Our only office is in Rajouri Garden, New Delhi, and students are welcome to visit at any stage.',
    ],
  },
  {
    id: 'B10',
    slug: 'hyderabad',
    city: 'Hyderabad',
    region: 'india',
    type: 'service-area',
    // CONFIRM — group office: Manjeera Majestic, Office 309, Kukatpally JNTU Rd, Hyderabad 500072
    // CONFIRM address (kept as a comment, not data, so nothing unverified
    // is shipped in the JS bundle): Manjeera Majestic Office 309 Kukatpally JNTU Road Hyderabad 500072
    seo: {
      title: 'Italy Education Consultants in Hyderabad',
      description:
        'Italy study guidance for Hyderabad students: Italian university admissions for CS and engineering, DSU scholarships and Type D visa support, online.',
    },
    intro: [
      'Hyderabad produces a very large computer science and engineering cohort — Osmania, JNTUH, IIIT and the colleges along the Kukatpally corridor — and most of it looks at the US by default. Italy is worth a second look for students who want a European degree without US-scale fees: data science, AI and computer engineering are widely taught in English at Italian public universities, with fees set against family income.',
      'Everything is handled online for Hyderabad students, including transcript credit mapping, which matters more for Italian Master’s admission than most applicants expect. Our office is in Rajouri Garden, New Delhi, for anyone who wants to come in.',
    ],
  },
  {
    id: 'B11',
    slug: 'kolkata',
    city: 'Kolkata',
    region: 'india',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants in Kolkata',
      description:
        'Italy study guidance for Kolkata students: Italian public university admissions, DSU scholarships, document recognition and Type D visa support.',
    },
    intro: [
      'Kolkata students bring strong academic records from Jadavpur, Calcutta University and Presidency, and a tradition of taking the humanities and pure sciences seriously — which suits Italy better than destinations that treat anything outside engineering as a risk. We see applications across economics, engineering, architecture and the sciences, and Italian public universities read a strong transcript closely rather than screening on test scores alone.',
      'Counselling runs online, with particular attention to getting transcripts and syllabus copies out of Kolkata institutions early. Students apply through the Italian consular jurisdiction covering West Bengal; we confirm yours before documents are prepared.',
    ],
  },
  {
    id: 'B12',
    slug: 'chennai',
    city: 'Chennai',
    region: 'india',
    type: 'service-area',
    // CONFIRM — group office: AO/3362, 8th Street, 12th Main Road, AF Block, Anna Nagar, Chennai 600040
    // CONFIRM address (kept as a comment, not data, so nothing unverified
    // is shipped in the JS bundle): AO/3362 8th Street 12th Main Road AF Block Anna Nagar Chennai 600040
    seo: {
      title: 'Italy Education Consultants in Chennai',
      description:
        'Italy study guidance for Chennai students: Italian university admissions for engineering and design, DSU scholarships and Type D visa support, online.',
    },
    intro: [
      'Chennai’s engineering pipeline is one of the deepest in the country, and Anna University and University of Madras graduates apply well to Italian Master’s programmes in mechanical, civil, electrical and computer engineering. The appeal is usually straightforward: a two-year European degree, taught in English, at public university fees linked to family income rather than a flat overseas rate.',
      'We work with Chennai students entirely online, including the credit mapping that decides most Italian Master’s applications. Our only office is in Rajouri Garden, New Delhi, and visiting is optional rather than expected.',
    ],
  },
  {
    id: 'B13',
    slug: 'bangalore',
    city: 'Bangalore',
    region: 'india',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants in Bangalore',
      description:
        'Italy study guidance for Bangalore students: Italian public university admissions in CS, design and engineering, DSU scholarships and visa support.',
    },
    intro: [
      'Bangalore students often already have a few years of work behind them, and they ask about Italy for specific reasons: a Master’s in data science, AI or computer engineering from a European public university, without the fee structure of the US or UK. Bangalore University, RVCE and Christ graduates also apply strongly to design programmes, where a portfolio counts for more than a test score.',
      'All counselling for Bangalore is online, fitted around work hours where needed. We handle the scholarship file and the visa document check remotely, and our Rajouri Garden office in Delhi is open if you want an in-person review.',
    ],
  },
  {
    id: 'B14',
    slug: 'chandigarh',
    city: 'Chandigarh',
    region: 'india',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants in Chandigarh',
      description:
        'Italy study guidance for Chandigarh and Tricity students: Italian university admissions, DSU scholarships and Type D visa support, online or in Delhi.',
    },
    intro: [
      'Chandigarh and the wider Tricity send a steady stream of students to Europe, and Panjab University and PEC graduates are well placed for Italian Master’s programmes in engineering and architecture. Students here tend to arrive already comparing destinations seriously, which makes the conversation about Italy a short one: income-linked public fees, English-taught programmes and the DSU scholarship.',
      'We guide Chandigarh students online from the first profile check to the visa appointment. Delhi is a few hours away by train, and families regularly combine an office visit with the trip for their visa documentation.',
    ],
  },
  {
    id: 'B15',
    slug: 'dehradun',
    city: 'Dehradun',
    region: 'india',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants in Dehradun',
      description:
        'Italy study guidance for Dehradun students: Italian public university admissions, DSU scholarships, document recognition and Type D visa support.',
    },
    intro: [
      'Dehradun students come to us mainly from UPES, Graphic Era, DIT and the other private universities in the valley, usually with engineering, computer science or management degrees and a clear preference for Europe over a longer-haul move. Italy fits that brief: English-taught Master’s programmes at public universities, fees calculated against family income and a scholarship system open to international students.',
      'Counselling, applications and the visa file are handled online. Dehradun to Delhi is a short enough trip that most families visit our Rajouri Garden office once, usually to have original certificates checked before recognition is started.',
    ],
  },

  /* -------------------------- INTERNATIONAL -------------------------- */
  {
    id: 'B16',
    slug: 'canada',
    city: 'Canada',
    region: 'international',
    type: 'service-area',
    // CONFIRM — group office, Toronto (345 Bloor Street East)
    // CONFIRM address (kept as a comment, not data, so nothing unverified
    // is shipped in the JS bundle): 345 Bloor Street East Toronto Ontario
    seo: {
      title: 'Italy Education Consultants for Students in Canada',
      description:
        'Indian-origin students in Canada considering an Italian degree: public university admissions, DSU scholarships and Italy student visa guidance, online.',
    },
    intro: [
      'We hear from two kinds of students in Canada. Indian students already studying there who are weighing a European Master’s against continuing in Canada, and families settled in Canada whose children want an Italian degree in design, architecture or engineering. Both find the same thing attractive: Italian public university fees are set against family income, which is a very different structure from North American tuition.',
      'All guidance is delivered online across time zones, covering admissions, academic recognition, the DSU scholarship and the study visa. Note that the Italian visa is applied for from your country of residence, not from India — we will tell you which consulate applies to you before anything is prepared.',
    ],
  },
  {
    id: 'B17',
    slug: 'australia',
    city: 'Australia',
    region: 'international',
    type: 'service-area',
    // CONFIRM — group office, Melbourne (Level 1, 530 Little Collins St)
    // CONFIRM address (kept as a comment, not data, so nothing unverified
    // is shipped in the JS bundle): Level 1 530 Little Collins Street Melbourne Victoria
    seo: {
      title: 'Italy Education Consultants for Students in Australia',
      description:
        'Indian-origin students in Australia considering an Italian degree: admissions, DSU scholarships and Italy student visa guidance, delivered online.',
    },
    intro: [
      'Students contacting us from Australia are usually comparing a second degree in Italy against staying put, and the deciding factor is almost always cost against outcome. Italian public universities charge fees linked to family income and teach a wide range of Master’s programmes fully in English, so a European qualification often costs substantially less than an equivalent Australian one.',
      'Everything is handled online, scheduled around the time difference. We cover eligibility, credit mapping, applications, the DSU scholarship and the visa file. Your Italian study visa is applied for from your country of residence, and we confirm the right consulate at the start.',
    ],
  },
  {
    id: 'B18',
    slug: 'usa',
    city: 'USA',
    region: 'international',
    type: 'service-area', // CONFIRM — no office is listed anywhere
    seo: {
      title: 'Italy Education Consultants for Students in the USA',
      description:
        'Indian-origin students in the USA considering an Italian degree: public university admissions, DSU scholarships and Italy student visa guidance, online.',
    },
    intro: [
      'The students who write to us from the USA are generally doing the maths on a second degree, and Italy comes up because the cost structure is so different. Fees at Italian public universities are assessed against family income, and a two-year Master’s taught in English in engineering, economics or design can cost a fraction of the US equivalent while still sitting inside the European credit system.',
      'We guide students in the USA entirely online, covering eligibility, applications, academic recognition, the DSU scholarship and the visa file. The Italian study visa is applied for from your country of residence, so we confirm your consulate before preparing documents.',
    ],
  },
];

/** Locations that get their own SimpleLocationPage (Delhi keeps its long page). */
export const BRANCH_PAGES = BRANCHES.filter((b) => b.ownPage !== false);

export const branchBySlug = (slug) => BRANCHES.find((b) => b.slug === slug);
export const branchById = (id) => BRANCHES.find((b) => b.id === id);

export const OFFICES = BRANCHES.filter((b) => b.type === 'office');
export const SERVICE_AREAS = BRANCHES.filter((b) => b.type === 'service-area');

export const branchPath = (b) => `/italy-education-consultants-${b.slug}/`;

export const LOCATIONS_HUB = '/locations/';

/** Offices first, then service areas — the display order used by every list. */
export const BRANCHES_SORTED = [...OFFICES, ...SERVICE_AREAS];

export const branchesByRegion = (region) =>
  BRANCHES.filter((b) => b.region === region);

/** ROUTES entries for site.js. Group "Locations" keeps them out of the menus. */
export const BRANCH_ROUTES = [
  { id: 'LHUB', path: LOCATIONS_HUB, label: 'All locations', group: 'Locations', published: true, priority: '0.7' },
  ...BRANCHES.map((b) => ({
    id: b.id,
    path: branchPath(b),
    label: b.city,
    group: 'Locations',
    published: true,
    priority: b.slug === 'delhi' ? '0.9' : '0.6',
  })),
];
