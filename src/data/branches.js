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
 *   'service-area' → a city we serve. No address, no office claim either way.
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
        'Planning to study in Italy? Guidance for Noida students on Italian public university admissions, DSU scholarships and the Type D student visa.',
    },
    intro: [
      'Noida sends more engineering and management graduates abroad each year than almost anywhere else in the NCR, and a growing number are looking at Italy rather than the usual English-speaking destinations. Students from Amity, Jaypee, Sharda, Galgotias and the AKTU-affiliated colleges around Sector 62 and Greater Noida typically come to us for English-taught Master’s programmes in computer, mechanical and management engineering, or for economics and management at Italian public universities.',
      'We take Noida students through the whole sequence: the first profile check, transcript and credit checks, applications, the DSU scholarship file and the Type D visa file. Each stage has its own deadline, and we work to the earliest one rather than the last.',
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
      'We cover every stage, from the first profile check through to the visa file. Documents are the usual bottleneck for Ghaziabad applicants, so transcripts and attestation are started well before the application windows open.',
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
        'Italy Education Consultants for Faridabad students: Italian public university admissions, DSU scholarships and Type D student visa support.',
    },
    intro: [
      'Faridabad’s engineering intake, from J.C. Bose University of Science and Technology, Manav Rachna and the surrounding colleges, produces exactly the profile Italian technical universities look for: a four-year degree with a heavy core in mathematics and physics. Most students we work with from Faridabad apply for Master’s programmes in mechanical, automotive or production engineering, fields where Italy has a genuine industrial reputation rather than just a marketing one.',
      'Counselling, credit mapping and the visa file are all handled for you. Faridabad students most often come to us from engineering and management backgrounds, where credit mapping decides how an Italian Master’s application is read.',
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
      'Sessions with Lucknow families usually run in the evening, once students are home from college. Document collection from Lucknow institutions can be slow, so we start transcripts and attestation earlier than most agencies would.',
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
      'We handle Meerut applications from the profile check through to the visa file. Original documents are checked carefully before the Declaration of Value is started, because an error found at that stage costs weeks.',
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
      'Jaipur sends us a different mix from the NCR. Alongside MNIT and University of Rajasthan engineering graduates, we see architecture and design students. A city built on craft produces students who want to study where that is taken seriously, and Italian design and architecture schools are among the few places that genuinely qualify.',
      'Design applications need more lead time than most: portfolios, and sometimes an entrance test, sit on top of the usual transcript and recognition work. We plan Jaipur applications backwards from the portfolio deadline, which is almost always the earliest fixed date in the calendar.',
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
      'Our counselling for Mumbai is online end to end, including the DSU scholarship file and the visa document check. Students apply through the Italian consular jurisdiction that covers Maharashtra, which differs from Delhi. We confirm yours before you book anything.',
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
      'We guide Pune students from the first eligibility check through credit mapping, the scholarship file and the visa documents. Pune’s engineering and management graduates usually have strong transcripts, and the work is in matching them to the right course rather than the best-known one.',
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
      'Hyderabad produces a very large computer science and engineering cohort, from Osmania, JNTUH, IIIT and the colleges along the Kukatpally corridor, and most of it looks at the US by default. Italy is worth a second look for students who want a European degree without US-scale fees: data science, AI and computer engineering are widely taught in English at Italian public universities, with fees set against family income.',
      'Transcript credit mapping matters more for Italian Master’s admission than most Hyderabad applicants expect, and it is the first thing we check. A course that looks like a match on paper can fail on credits in a single subject area.',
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
      'Kolkata students bring strong academic records from Jadavpur, Calcutta University and Presidency, and a tradition of taking the humanities and pure sciences seriously, which suits Italy better than destinations that treat anything outside engineering as a risk. We see applications across economics, engineering, architecture and the sciences, and Italian public universities read a strong transcript closely rather than screening on test scores alone.',
      'We pay particular attention to getting transcripts and syllabus copies out of Kolkata institutions early. Students apply through the Italian consular jurisdiction covering West Bengal; we confirm yours before documents are prepared.',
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
      'Credit mapping decides most Italian Master’s applications, and it is where Chennai students most often need the detail checked. We read your transcript against the course requirement before you commit to an application fee.',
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
      'Many Bangalore enquiries come from people already working, so sessions are fitted around work hours. We handle the scholarship file and the visa document check alongside the application itself.',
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
      'Counselling, applications and the visa file run as one sequence. Original certificates are checked before recognition is started, which is the step where Dehradun applicants most often lose time.',
    ],
  },
  {
    /* Rohini is the only row that is not a city in its own right: it is a
       neighbourhood of Delhi, roughly 13 km from the Rajouri Garden office.
       That has two consequences handled nowhere else.

       Schema: calling Rohini a City would be wrong and search engines read
       it, so `areaType` is Place and `within` nests it inside the City of
       Delhi. `within` is the general form of the `country` field the three
       international rows use.

       Content: because this page and the Delhi page could compete for the
       same searches, the copy here is written for the North West Delhi
       catchment specifically and shares no sentences with the Delhi page.
       It is still a service area, not an office — the only published office
       is Rajouri Garden, and nothing here implies otherwise. */
    id: 'B19',
    slug: 'rohini',
    city: 'Rohini',
    region: 'india',
    type: 'service-area',
    areaType: 'Place',
    within: { type: 'City', name: 'Delhi' },
    seo: {
      title: 'Italy Education Consultants in Rohini, Delhi',
      description:
        'Study-in-Italy guidance for students in Rohini, North West Delhi: public university admissions, DSU scholarships and Type D student visa support.',
    },
    intro: [
      'Rohini is one of Delhi’s largest planned sub-cities, and the applications we see from its sectors tend to come from two groups: students finishing Class 12 at the CBSE schools across the sectors, and engineering or management graduates from the colleges around North West Delhi, Maharaja Agrasen Institute of Technology in Sector 22 and Delhi Technological University up Bawana Road among them. Italy answers both well — English-taught degrees at public universities, tuition calculated against family income rather than a flat international rate, and a scholarship system open to international students.',
      'Counselling for Rohini runs from our Rajouri Garden office, close enough that most families prefer to come in with the documents on the table rather than work through them on a call. Walk in with your marksheets, or call first and we will keep a slot. Everything can be done online instead if that suits you better.',
      'One thing worth knowing before you start: an Italian application is not a UK or Canada application with different forms. Universitaly pre-enrolment and document recognition, the Declaration of Value or a CIMEA statement, both sit outside the university’s own deadline and run on their own clock. Together they are usually what decides whether a September intake is realistic or whether you are really applying for the year after.',
    ],
  },

  /* -------------------------- INTERNATIONAL -------------------------- */
  /* Canada, Australia and the USA were removed on 24 Nov 2026; their old URLs
     301 to /locations/ in vercel.json. Dubai, Nepal and Bangladesh are the
     owner's international list as of 25 Nov 2026.

     `areaType` exists because two of these three are COUNTRIES, not cities.
     The page schema reads it to emit the right areaServed type: marking
     Nepal as a City, or Dubai as a Country, is simply wrong and search
     engines read it. Every India row is a city, so the field defaults there.

     No row here carries an address or implies a local office. Italy's study
     visa is applied for from the applicant's country of residence, so each
     page says that the post covering the applicant is confirmed first,
     without naming one: the arrangement differs by country, has changed
     before, and an out-of-date consulate name on a visa page is worse than
     no name at all. */
  {
    id: 'B16',
    slug: 'dubai',
    city: 'Dubai',
    region: 'international',
    areaType: 'City',
    country: 'United Arab Emirates',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants for Students in Dubai',
      description:
        'Students in Dubai planning an Italian degree: public university admissions, DSU scholarships and Italy student visa guidance.',
    },
    intro: [
      'Indian families in Dubai come to us with a particular question: whether a European degree is a better long-term move than the options closer to home. Italy answers it well. Fees at public universities are assessed against family income rather than charged at a flat international rate, Master’s programmes in engineering, economics, design and architecture are taught fully in English, and the qualification sits inside the European credit system.',
      'We cover eligibility, course shortlists, academic recognition, the DSU scholarship and the study visa file. One point matters more in Dubai than almost anywhere else: the Italian study visa is applied for from your country of residence, so the consulate that covers you may not be the Indian one. We confirm which applies before any document is prepared.',
    ],
  },
  {
    id: 'B17',
    slug: 'nepal',
    city: 'Nepal',
    region: 'international',
    areaType: 'Country',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants for Students in Nepal',
      description:
        'Students in Nepal planning an Italian degree: public university admissions, DSU scholarships, document recognition and Italy student visa guidance.',
    },
    intro: [
      'Students in Nepal looking beyond the usual destinations keep arriving at the same conclusion about Italy: the public universities charge tuition assessed against family income rather than a flat international rate, a large number of Master’s and a growing number of Bachelor’s programmes are taught entirely in English, and the degree sits inside the European credit system. Engineering, computer science, management, economics and the life sciences are where most of the applications we handle from Nepal are concentrated.',
      'The work runs in one sequence: a profile check first, then a course shortlist built around your marks and budget, academic recognition of your qualifications, the Universitaly pre-enrolment, scholarship applications where you qualify, and the study visa file. Recognition is the step that most often costs Nepali applicants time, because a Declaration of Value or a CIMEA statement has to be arranged alongside the application rather than after it.',
      'One point we settle at the very start: an Italian study visa is applied for from your country of residence, and the arrangements covering applicants in Nepal are not the same as those for applicants in India. We confirm the current process and the documents it asks for before anything is prepared, rather than working from a checklist written for somewhere else.',
    ],
  },
  {
    id: 'B18',
    slug: 'bangladesh',
    city: 'Bangladesh',
    region: 'international',
    areaType: 'Country',
    type: 'service-area',
    seo: {
      title: 'Italy Education Consultants for Students in Bangladesh',
      description:
        'Students in Bangladesh planning an Italian degree: public university admissions, DSU scholarships, document recognition and Italy student visa guidance.',
    },
    intro: [
      'Italy has become one of the more realistic European options for students in Bangladesh, for a straightforward reason: at public universities, tuition is calculated against family income instead of a flat international fee, and the scholarship system is open to international students on the same terms as Italian ones. Most of the applications we handle from Bangladesh are for English-taught programmes in engineering, computer science, business and economics, and in the biological and health sciences.',
      'We take the whole sequence in order: eligibility and a course shortlist, academic recognition of your certificates, the Universitaly pre-enrolment, the DSU scholarship file where you qualify, and the study visa application. Financial documentation and proof of accommodation tend to need the most lead time, so they are started early rather than left until the visa stage.',
      'As with every country outside Italy, the study visa is applied for from your country of residence, and the requirements set for applicants in Bangladesh are their own. We confirm the current process, the appointment route and the document list that actually applies to you before any file is built.',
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
