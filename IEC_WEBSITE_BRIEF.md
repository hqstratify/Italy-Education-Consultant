# CLAUDE CODE TASK BRIEF — Italy Education Consultants website update

> Save this file in the root of the website project as `IEC_WEBSITE_BRIEF.md`.
> Then start Claude Code in the project folder and paste one of the PHASE prompts (at the bottom of this file, or from chat).

## 0. Instructions for Claude Code (read first)

You are updating the existing website for **Italy Education Consultants** (italyeducationconsultants.com), which was built in this repository. The goal is to rank #1 on Google for **"Italy Education Consultants in Delhi"**. Everything you need is in this file: the corrections (section 1), changes to existing pages (section 2), the list of new pages (section 3), the rules for every page (section 4) and the full ready-to-use content for 13 new pages (P1–P13).

**Business facts — use exactly, everywhere:**
- Name: Italy Education Consultants (never add keywords to the name)
- Address: Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi 1100__ (postcode is being confirmed — leave as `[VERIFY postcode]` until the owner gives it; the old site value 110027 conflicts with Google's 110015)
- Phone (the ONLY public number): 087963 71248 → link `tel:+918796371248`
- Domain: https://italyeducationconsultants.com (non-www is the single working version)
- Instagram: @italyeducationconsultants (confirm with owner; remove every link to @iestudyitaly)

**How to work:**
1. **Inspect the repo first.** Identify the framework (plain HTML, React/Vite, Next.js, Astro, etc.), the routing method, where the header/footer/layout live, how styles work, and how the site is deployed (Vercel, Netlify, cPanel, etc.). Summarise this in 5–10 lines before changing anything.
2. **Reuse the existing design system** — colours, fonts, components, buttons. Build ONE reusable page template/component for guide pages (hero, content area, mid-page CTA box, FAQ accordion, final CTA + enquiry form) and use it for all 13 pages. Add a subtle Italian tricolour accent; keep the look different from Italy Study Consultants' site.
3. **Content is final copy.** In P1–P13, lines written as "**H1: …**", "**H2: …**" and "**H3: …**" become real `<h1>`/`<h2>`/`<h3>` headings (remove the "H1:/H2:/H3:" labels). The "Field | Value" table at the top of each page gives the URL, title tag and meta description — use them exactly; don't print that table on the page. "Mid-page CTA box", "Final CTA section", "Buttons:" and "Internal links:" are instructions — render them as components/links, not as literal labels. Plan notes in italics are for the owner, not the page.
4. **Never invent facts.** Keep every `[VERIFY]` and `[ADD]` visible in the code as a placeholder and list them all in a file `PLACEHOLDERS_TODO.md` (page, line, what's needed). Do not invent student names, testimonials, statistics, partner universities or prices.
5. **SEO for each page:** exact `<title>`, meta description, self-referencing canonical on the non-www https URL, Open Graph tags, one H1, `FAQPage` JSON-LD built from the page's FAQ, `BreadcrumbList` JSON-LD. Add each page to the header menu (structure in section 2.2), the footer quick links and `sitemap.xml`. Keep/ensure `robots.txt` points to the sitemap.
6. **Performance & accessibility:** mobile-first, images as WebP with width/height and alt text, lazy-load below the fold, no layout shift, keyboard-accessible FAQ accordion. Target mobile PageSpeed 80+.
7. **Brand separation:** no phone numbers, emails, WhatsApp, Instagram, review widgets or text from IE Study Abroad / Immigration Experts or Italy Study Consultants.
8. **Things you cannot do from code:** SSL certificate issuance, DNS, Google Search Console/GA4 verification and the Google Business Profile link are done in hosting / Google dashboards. For those, add whatever is possible in code (redirect rules, canonical tags, GA4 snippet placeholder `G-XXXXXXX`, verification meta tag placeholder) and write clear step-by-step owner instructions in `OWNER_ACTIONS.md`.
9. Work in the phases below. After each phase: run the build, fix errors, start a local preview, check every new/changed page on a mobile viewport, and give me a short summary of what changed plus anything blocked. Commit after each phase with a clear message (if this is a git repo).

## Phases

| Phase | Scope | Sections |
| --- | --- | --- |
| 1 | Technical fixes: www→non-www redirect config, canonicals, sitemap, robots, GA4/Search Console placeholders, UTM notes, owner instructions | Section 1 (C1–C6, C13–C15 notes) |
| 2 | Homepage, header menu, footer, contact page, NAP, phone, Instagram link, LocalBusiness schema, enquiry form tracking | Section 1 (C7–C12) + Section 2 |
| 3 | Shared guide-page template + P1–P5 | Sections 3–4 + P1–P5 |
| 4 | P6–P10 | P6–P10 |
| 5 | P11–P13, internal-link pass across all pages, final QA | P11–P13 + 5.4 QA checklist |

The owner may publish pages on the dates in section 3; build them all now but if the framework allows, it is fine to keep later pages unlinked from the menu until their date — ask the owner which they prefer.

---

## 1. Detailed correction list

There are 15 corrections. C1–C6 are technical and come first, because Google currently sends some visitors to a page with a security warning. C7–C15 fix content and consistency.

| # | Problem found | Where | Exact change | Done when |
| --- | --- | --- | --- | --- |
| C1 | www.italyeducationconsultants.com shows a certificate (SSL) error. Google lists the www address, so some visitors land on a warning page. | Hosting / SSL settings | Choose ONE version. **Recommended:** keep non-www (italyeducationconsultants.com) and 301-redirect every www URL to the same path on non-www. Alternative: reissue the SSL certificate to cover both www and non-www. | Both https://www.italyeducationconsultants.com and http:// versions open the site with no warning and end on one https URL. |
| C2 | The canonical tag points to the broken www URL. | `<head>` of every page | Set `<link rel="canonical" href="https://italyeducationconsultants.com/<path>/">`: self-referencing, on the working version, on every page. | View source shows the working URL on all pages. |
| C3 | Sitemap and internal links may still use www. | sitemap.xml, menus, internal links, schema `url` fields | Rebuild sitemap.xml with the working version only. Replace www links site-wide. | sitemap.xml lists only working URLs. |
| C4 | Search Console and GA4 are not confirmed. | Google Search Console, GA4 | Verify the Domain property in Search Console (DNS) and install GA4. In Week 6, confirm www/non-www is resolved in the Pages report and submit the sitemap. | Both properties receive data. Sitemap status: Success. |
| C5 | The website link on the Google Business Profile is untracked and may use www. | Business Profile → Website | Set it to `https://italyeducationconsultants.com/?utm_source=gbp&utm_medium=organic&utm_campaign=profile` (the plan requires `?utm_source=gbp`). | GBP clicks show in GA4 under source "gbp". |
| C6 | Social bio links are untracked. | Instagram, Facebook, YouTube, LinkedIn bios | Point each bio link to the site with UTM tags, for example `?utm_source=instagram&utm_medium=social&utm_campaign=bio`. | Each source shows separately in GA4. |
| C7 | Homepage H1 is "Study in Italy With Specialists Who Know the Process." It lacks the main keyword. | Homepage hero | Change the H1 to **Italy Education Consultants in Delhi**. Move the old line into the subheading (see section 2). Only one H1 on the page. | H1 = exact phrase; one H1 only. |
| C8 | Homepage title tag | Homepage `<title>` | Keep: **Italy Education Consultants in Delhi \| Study in Italy**. Do not change it. | Unchanged. |
| C9 | The site lists three phone numbers. | Header, hero, footer, contact page, schema | Make **087963 71248** the main and only public number everywhere. Remove the other two, or move one to an "Admissions WhatsApp" line only if it belongs to this business alone. Use `tel:+918796371248` in links. | One number site-wide, matching Google. |
| C10 | Postcode mismatch: Google profile says 110015; website and schema say 110027. | Footer, contact page, schema, all citations | Confirm the correct postcode from a utility bill or rent agreement **[VERIFY]**. Use it everywhere. If the website is right, correct Google **once**. If Google is right, change the website and schema. Never change it twice. | The same postcode on site, schema and Google. |
| C11 | Name, address and phone (NAP) differ between pages. | Footer, contact page, schema | Use this block, word for word: **Italy Education Consultants, Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi 1100\_\_ [VERIFY postcode] · 087963 71248** | The NAP is identical in all three places and on Google. |
| C12 | The footer Instagram link goes to @iestudyitaly, an account that is not this brand's. | Footer and any social icons | Create or confirm an Instagram handle that belongs only to Italy Education Consultants (the plan's mockups use **@italyeducationconsultants**) and link to it. Remove @iestudyitaly. | The footer links only to this brand's own accounts. |
| C13 | The site is one page, with no service pages or guides. | Whole site | Publish the 13 pages in section 3 and add them to the menu. | All 13 are live and in the menu. |
| C14 | Brand separation from IE Study Abroad and Italy Study Consultants | Whole site | Remove any shared phone, email, WhatsApp, Instagram, reviews widget or copied text. Never copy text from italystudyconsultants.com. Use a visual style different from Italy Study Consultants. | No shared contact details. Copyscape/Siteliner shows no copied text. |
| C15 | Unprovable statistics | Homepage trust bar and any page | Show "Students guided" and "Visas approved" only with numbers you can prove from records. Otherwise remove the two counters. | Every number has a record behind it. |

## 2. Existing page modifications

The homepage keeps its title tag but gets a new H1, a trust bar, links to every new page, and the same NAP and phone number as Google. The layout below follows the plan's homepage mockup (page 14), top to bottom.

### 2.1 Homepage: section-by-section layout and copy

**A. Hero (dark background, photo on the right)**

- Eyebrow line (small text above the H1): `Rajouri Garden, New Delhi · ★5.0 Google rating` (pull the rating live from the reviews widget, or update it monthly)
- **H1:** Italy Education Consultants in Delhi
- Subheading (the old H1, kept): Study in Italy with specialists who know the process: admissions, DSU scholarships, Declaration of Value and visa.
- Primary button (red): **Book free profile check** → scrolls to the enquiry form (or links to /contact/#enquiry)
- Secondary button (outline): **Call 087963 71248** → `tel:+918796371248`
- Right column: a **real photo of the team at the Rajouri Garden office**. No stock photos. Alt text: "Italy Education Consultants team at the Rajouri Garden office, New Delhi"

**B. Trust bar (light strip under the hero, 4 items)**

| Item | Content | Rule |
| --- | --- | --- |
| Students guided | [ADD verified number]+ | Only if records prove it; otherwise remove |
| Visas approved | [ADD verified number]+ | Only if records prove it; otherwise remove |
| Partner universities | Logos or names of partner universities [ADD] | Only universities you have a real agreement or working relationship with |
| Google reviews widget | Live ★ rating + review count from the Google Business Profile | Must be this listing's reviews only |

**C. Services (H2: "Our services for studying in Italy")** — a card grid; each card links to its page:

| Card title | One-line description | Links to |
| --- | --- | --- |
| University admissions | Course shortlist, applications and offer letters from Italian public universities | /italy-university-admissions/ |
| Student visa | Type D visa file prepared and checked line by line | /italy-student-visa-checklist/ |
| Declaration of Value & CIMEA | Which one you need, and getting it on time | /declaration-of-value-italy/ |
| DSU scholarship | ISEE parificato, documents and deadlines | /dsu-scholarship-italy/ |
| Universitaly pre-enrolment | Your pre-enrolment, done right the first time | /universitaly-pre-enrolment/ |
| Education loan | Loan options and documents for Indian families | /education-loan-for-italy/ |

**D. Guides (H2: "Free guides")** — the mockup's "Guides: DSU · DoV · Visa · Costs" row, plus the remaining pages as text links:

- Cost of Studying in Italy 2027 → /cost-of-studying-in-italy/
- DSU Scholarship Guide 2027 → /dsu-scholarship-italy/ (the plan says to link this from the homepage in Week 7)
- Declaration of Value & CIMEA → /declaration-of-value-italy/
- Italy Student Visa Checklist 2027 → /italy-student-visa-checklist/
- Study in Italy without IELTS → /study-in-italy-without-ielts/
- Bachelor's in Italy after 12th → /study-in-italy-after-12th/
- Master's in Italy → /masters-in-italy/
- Medicine in Italy in English → /medicine-in-italy/
- Part-time work rules → /part-time-work-in-italy/

**E. Student stories (H2: "Delhi to Italy: our students")** — 3 short story cards (photo, name, university, city, one line in the student's own words) linking to /student-stories/. Only real students who agreed in writing.

**F. FAQ** — keep the existing FAQ and its FAQ schema (the plan says it is already in place). Check that every answer still matches the new pages, and add one question: "Where is your office?" → the NAP block.

**G. Office (H2: "Visit our Rajouri Garden office")** — Google Map embed of the Business Profile (embed the listing, not a plain address pin), address, phone and opening hours. These must be identical to Google.

**H. Enquiry form (H2: "Book your free profile check")** — fields: Name, Phone (required), Email, City, Highest qualification (12th / Bachelor's / Master's), Course interest, Intake (2027 / 2028). Button: **Submit**. Track a submission as a GA4 conversion (`generate_lead`) and import it into Google Ads.

### 2.2 Header menu (add the new pages)

| Menu item | Dropdown items |
| --- | --- |
| Home | — |
| Services | University Admissions · Student Visa · Declaration of Value & CIMEA · Universitaly Pre-enrolment · Education Loan |
| Study Options | After 12th (Bachelor's) · Master's in Italy · Medicine in Italy · Without IELTS |
| Guides | Cost of Studying · DSU Scholarship · Part-time Work |
| Student Stories | — |
| Contact | — |

Add a sticky mobile bar with two buttons: **Call** (tel link) and **Book free check** (form).

### 2.3 Footer (every page)

- NAP block, exactly: Italy Education Consultants · Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi 1100\_\_ [VERIFY] · 087963 71248
- Opening hours, as on Google
- Social icons that link only to this brand's own accounts (Instagram @italyeducationconsultants [confirm the handle], YouTube, Facebook, LinkedIn). Remove @iestudyitaly.
- Quick links to all 13 new pages
- Do **not** mention, link to or share contact details with IE Study Abroad / Immigration Experts or Italy Study Consultants

### 2.4 Contact page

Use the same NAP, phone, hours and map embed as the footer and Google. Add the enquiry form and a "How to reach us" line: nearest Metro station and a landmark [ADD].

### 2.5 LocalBusiness schema (homepage and contact page)

Replace the existing schema with the block below, after filling the postcode, hours and profile URLs. The NAP must match Google exactly.

```json
{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "additionalType": "https://schema.org/ProfessionalService",
  "name": "Italy Education Consultants",
  "url": "https://italyeducationconsultants.com/",
  "telephone": "+91-87963-71248",
  "image": "https://italyeducationconsultants.com/images/office-rajouri-garden.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Third Floor, B-11, Frontside, Block B, Rajouri Garden",
    "addressLocality": "New Delhi",
    "addressRegion": "Delhi",
    "postalCode": "1100__",
    "addressCountry": "IN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": "__", "longitude": "__" },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    "opens": "__:__", "closes": "__:__"
  }],
  "areaServed": "Delhi NCR",
  "sameAs": [
    "https://www.instagram.com/italyeducationconsultants/",
    "https://www.youtube.com/@__",
    "https://www.facebook.com/__",
    "https://maps.google.com/?cid=__"
  ]
}
```

### 2.6 Homepage refresh in Week 12 (8–14 Feb 2027)

Update the trust-bar numbers, the review count and the student-story cards with the quarter's verified figures. In Week 11, use Search Console to find queries where pages rank 8–20, and add a sub-section or FAQ to each such page that answers that query.

## 3. New pages to be added

Thirteen new pages go live on Wednesdays between 2 Dec 2026 and 24 Feb 2027. The dates follow the plan's content calendar, and each page backs up the Google posts and reels for that week. Use the title tags exactly as written.

| # | Publish | URL | Title tag | Purpose (the search it should win) |
| --- | --- | --- | --- | --- |
| P1 | Wed 2 Dec 2026 | /italy-university-admissions/ | Italy University Admissions for Indian Students \| Italy Education Consultants | Main service page. Wins "italy admission consultants delhi" and "study in italy consultants in delhi". It is the landing page for Google Ads. |
| P2 | Wed 9 Dec 2026 | /cost-of-studying-in-italy/ | Cost of Studying in Italy 2027: Fees, Rent & Monthly Budget | Answers the families' first question ("is it affordable?") and feeds the DSU and loan pages. |
| P3 | Wed 16 Dec 2026 | /italy-student-visa-checklist/ | Italy Student Visa (Type D) Checklist 2027 for Indian Students | Visa intent; supports "italy student visa consultants delhi". |
| P4 | Wed 23 Dec 2026 | /declaration-of-value-italy/ | Declaration of Value & CIMEA for Italy: Guide from Delhi | Shows the Italy-only expertise that general agents lack. Targets "declaration of value italy delhi". |
| P5 | Wed 30 Dec 2026 | /study-in-italy-without-ielts/ | Study in Italy without IELTS 2027: What Universities Accept | A high-volume question from students with weaker English scores. |
| P6 | Wed 6 Jan 2027 | /dsu-scholarship-italy/ | DSU Scholarship Italy 2027 & ISEE Parificato: Full Guide | The plan's flagship guide; linked from the homepage. Targets "dsu scholarship italy". |
| P7 | Wed 13 Jan 2027 | /education-loan-for-italy/ | Education Loan for Studying in Italy: Options for Indian Families | Parents' financing question. Ask loan partners to link to this page. |
| P8 | Wed 20 Jan 2027 | /study-in-italy-after-12th/ | Bachelor's in Italy after 12th: Courses, Eligibility, Costs | Undergraduate funnel for 12th-grade students and parents. |
| P9 | Wed 27 Jan 2027 | /masters-in-italy/ | Master's in Italy for Indian Students 2027 | Postgraduate funnel. |
| P10 | Wed 3 Feb 2027 | /universitaly-pre-enrolment/ | Universitaly Pre-enrolment 2027: Step-by-Step | A process guide that ranks for "universitaly" searches. |
| P11 | Wed 10 Feb 2027 | /student-stories/ | Student Stories: Delhi to Italy \| Italy Education Consultants | Social proof; reuses video testimonials from Week 8. |
| P12 | Wed 17 Feb 2027 | /medicine-in-italy/ | Medicine in Italy in English: Admission Guide | The IMAT / MBBS-in-Italy audience. |
| P13 | Wed 24 Feb 2027 | /part-time-work-in-italy/ | Part-time Work Rules for Students in Italy | Answers a common parent and student worry; supports the cost page. |

**Internal-link map (add these links on every page):** every guide links to P1 (admissions) and the enquiry form. P2 ↔ P6 ↔ P7 (the money cluster). P3 ↔ P4 ↔ P10 (the documents cluster). P8, P9 and P12 each link to P5, P2 and P6.

## 4. Rules every new page must follow

Every new page uses the same template: 1,000+ words of unique text, one keyword H1, FAQ schema, a real photo, and a CTA after every two or three sections.

1. **Length and originality:** at least 1,000 words of unique text. Never copy from italystudyconsultants.com, the IE Study Abroad site or other consultants. Run every page through a plagiarism check before publishing.
2. **One H1 per page**, containing the page's keyword. Use H2s for sections and H3s for sub-points.
3. **Title tag** exactly as in section 3. **Meta description** as given in each page section (150–160 characters).
4. **URL** exactly as in section 3: lowercase, hyphens, trailing slash.
5. **FAQ schema** (`FAQPage` JSON-LD) built from the page's FAQ section. Add `BreadcrumbList` schema too.
6. **Hero block on every page:** H1, a one-line subheading, a **Book free profile check** button and a **Call 087963 71248** button.
7. **Mid-page CTA box** after the second or third H2, and a **final CTA section** with the enquiry form.
8. **Images:** at least one real photo (office, counsellor, students). Use WebP under 150 KB, descriptive alt text, and no phone numbers or URLs inside images.
9. **Internal links:** link to the services page (P1), at least two related guides (see the link map in section 3), and the contact form.
10. **Menu and footer:** add the page to the header menu and the footer quick links on publish day. Add it to sitemap.xml and request indexing in Search Console.
11. **Speed:** mobile PageSpeed score of 80+. Lazy-load images below the fold.
12. **Facts:** check every **[VERIFY]** line against the official source (MUR / Universitaly, the Italian Embassy or VFS, the university, the regional DSU body) before publishing. Add "Last updated: [date]" under the H1.
13. **Brand:** write "Italy Education Consultants" in full at least twice per page (intro and final CTA). Mention "Rajouri Garden, Delhi" naturally once or twice. Never add keywords to the business name.

Where the page content says **[ADD]**, put in your own real details. Where it says **[VERIFY]**, check the figure first. The content below is otherwise ready to paste.

---

# NEW PAGE CONTENT (P1–P13)

## P1. Italy University Admissions (publish Wed 2 Dec 2026)

| Field | Value |
| --- | --- |
| URL | /italy-university-admissions/ |
| Title tag | Italy University Admissions for Indian Students \| Italy Education Consultants |
| Meta description | Admission to Italian public universities from Delhi: eligibility check, course shortlist, applications, DoV, Universitaly and visa. Book a free profile check. |
| Primary keyword | italy university admissions for indian students |
| Secondary keywords | italy education consultants in delhi, study in italy consultants delhi, admission in italian universities |

**H1: Italy University Admissions for Indian Students**

Subheading: From your first shortlist to your offer letter, handled by Delhi's Italy-only specialists.

Buttons: **Book free profile check** · **Call 087963 71248**

**Intro**

Italy offers degrees from some of Europe's oldest universities, many taught fully in English, with public tuition linked to family income. Applying is different from the UK, US or Canada. Every university sets its own deadlines and portal, many ask for a Declaration of Value or CIMEA statement, and every non-EU student must complete pre-enrolment on Universitaly before applying for a visa. Italy Education Consultants works on Italy only. From our office in Rajouri Garden, New Delhi, we take Indian students through every step, so nothing is missed and no deadline slips.

**H2: Why study in Italy?**

- **Affordable public universities:** tuition at public universities is usually set by family income (ISEE), so fees can be far lower than in English-speaking countries [VERIFY per university].
- **English-taught degrees:** hundreds of bachelor's and master's programmes are taught fully in English, in engineering, management, economics, design, architecture, medicine and the sciences.
- **Scholarships:** regional DSU scholarships can cover fees, a yearly cash allowance, housing and meals for eligible students.
- **A European degree:** Italian degrees follow the Bologna system (ECTS credits), so they are recognised across Europe, and Erasmus+ lets students spend a semester in another country.
- **Life after study:** graduates can usually apply to convert their residence permit to look for work or start a job in Italy [VERIFY current rules].

**H2: Our admissions service, step by step**

1. **Free profile check:** we read your marksheets, years of schooling, subjects, English level and budget, and tell you which Italian degrees you are eligible for.
2. **University and course shortlist:** 5–8 realistic options matched to your marks, budget, city preference and scholarship chances.
3. **Applications:** we prepare and submit each application on the university's own portal: statement of purpose, CV, recommendation letters, portfolio (design and architecture) and test scores where needed.
4. **Entrance tests:** if your course needs a TOLC (CISIA), IMAT or the university's own test, we explain it and help you book it.
5. **Offer letter and acceptance:** we compare offers, pay attention to acceptance deadlines and help you confirm your seat.
6. **Declaration of Value / CIMEA:** we tell you which one your university asks for and get your documents ready in time.
7. **Universitaly pre-enrolment:** we complete it with you and track the university's validation.
8. **Visa file and DSU scholarship:** we prepare your Type D visa checklist and your ISEE parificato and DSU application.
9. **Pre-departure and arrival:** codice fiscale, housing, health insurance and the 8-day residence permit rule, covered before you fly.

**Mid-page CTA box:** *Not sure which Italian degrees you qualify for? Bring your marksheets to our Rajouri Garden office for a free eligibility check.* Button: **Book free profile check**

**H2: Eligibility for Italian universities**

**H3: Bachelor's degrees (laurea triennale)**

Italian universities check your total years of schooling. Most Indian students apply with a Class 12 certificate from CBSE, ISC or a state board, and the subjects you studied must match the course. Some universities also ask for a foundation year or entrance test, depending on the course [VERIFY per university]. English-taught courses usually ask for IELTS, TOEFL or an equivalent, but some accept a Medium of Instruction (MOI) letter or an online interview.

**H3: Master's degrees (laurea magistrale)**

You need a three- or four-year bachelor's degree in a related field, and many courses check how many credits you have in specific subjects. Each university assesses your transcript individually, so we map your subjects to the course requirements before you apply.

**H3: Single-cycle degrees (medicine, dentistry, architecture, law)**

These run 5–6 years straight after Class 12. English-taught medicine and dentistry at public universities need the IMAT. See our Medicine in Italy guide.

**H2: When to apply: the Italy admission calendar**

| Period | What happens |
| --- | --- |
| October – December | Shortlist courses; prepare SOP, CV and documents; start the DoV/CIMEA process |
| November – April | Most university application windows for September intake open and close (some close as early as January) [VERIFY per university] |
| February – June | Results and offer letters; DSU scholarship and ISEE parificato preparation |
| April – July | Universitaly pre-enrolment (each university sets its own deadline) |
| June – September | Visa appointment, visa decision, housing, flights |
| September – October | Arrival, residence permit within 8 working days, classes begin |

**H2: Why students choose Italy Education Consultants**

- **Italy only:** we don't sell 20 countries. Italy is all we do, so we know Declaration of Value, TOLC, Universitaly, DSU and permesso inside out.
- **Everything in one office:** admission, scholarship, visa and arrival support, at Rajouri Garden, West Delhi.
- **Honest shortlists:** we recommend courses you can actually get into and afford.
- **Support after you land:** codice fiscale, housing and residence permit guidance.
- **Rated ★[ADD current rating] on Google** by our students.

**H2: Frequently asked questions** (add as FAQ schema)

**Q: Can Indian students study in Italy in English?** A: Yes. Many Italian public universities offer bachelor's and master's degrees taught fully in English, especially in engineering, economics, management, design, architecture and medicine.

**Q: Is there an entrance exam for Italian universities?** A: Some courses use one: CISIA TOLC tests for engineering or economics, IMAT for medicine in English, or the university's own test. Many master's courses select on your transcript and documents only.

**Q: How much does it cost to apply?** A: Application fees are set by each university and range from free to around €100 per application [VERIFY]. Our profile check is free.

**Q: When should I start for the September 2027 intake?** A: Now. Many application windows open between November and February, and the Declaration of Value takes weeks.

**Q: Do you help with the visa and scholarships too?** A: Yes. Admissions, Universitaly pre-enrolment, DSU scholarship, visa file and pre-departure support are all handled by the same team.

**Q: Where is your office?** A: Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi. Call 087963 71248.

**Final CTA section**

H2: **Start your Italy admission with a free profile check** Text: Bring your marksheets to Italy Education Consultants in Rajouri Garden, or send them on WhatsApp. We'll tell you which Italian universities you're eligible for, free. Buttons: **Book free profile check** · **Call 087963 71248** + enquiry form

Internal links: /declaration-of-value-italy/, /universitaly-pre-enrolment/, /dsu-scholarship-italy/, /italy-student-visa-checklist/, /cost-of-studying-in-italy/

## P2. Cost of Studying in Italy 2027 (publish Wed 9 Dec 2026)

| Field | Value |
| --- | --- |
| URL | /cost-of-studying-in-italy/ |
| Title tag | Cost of Studying in Italy 2027: Fees, Rent & Monthly Budget |
| Meta description | What studying in Italy really costs Indian students in 2027: university fees, rent by city, monthly budget, visa funds and how DSU scholarships cut costs. |
| Primary keyword | cost of studying in italy for indian students |
| Secondary keywords | italy university fees, cost of living in italy for students, study in italy budget |

**H1: Cost of Studying in Italy 2027 for Indian Students**

Subheading: Fees, rent and a realistic monthly budget, plus how scholarships bring the total down.

Buttons: **Get my personal budget** · **Call 087963 71248**

**Intro**

"Is Italy affordable?" is the first question most parents ask us. The honest answer is yes, often far more than the UK, US, Canada or Australia, but only if you choose the right university, city and scholarship. This guide breaks down every cost an Indian student faces in 2027: tuition, rent, food, transport, visa funds and one-time expenses. Italy Education Consultants builds a personal budget for every student who visits our Rajouri Garden office.

**H2: University tuition fees**

**H3: Public universities**

Italian public universities usually set fees by family income and assets, measured through the ISEE (for international students, the "ISEE parificato"). Students from lower-income families can pay very little, and DSU scholarship winners are often exempt from fees altogether. Without an ISEE, students usually pay the university's maximum fee band.

| Type of university | Typical yearly tuition [VERIFY per university] |
| --- | --- |
| Public university with ISEE parificato | approx. €0 – €2,500 |
| Public university at the maximum band | approx. €2,500 – €4,500 |
| Private university | approx. €6,000 – €20,000+ |

Plus a regional tax and stamp duty of around €150–€200 a year [VERIFY].

**H3: Application and test fees**

Application fees range from free to about €100 per university. Entrance tests such as TOLC or IMAT have their own fees [VERIFY].

**H2: Monthly cost of living by city**

| City | Rent: room in shared flat | Total monthly budget incl. rent [VERIFY] |
| --- | --- | --- |
| Milan | €550 – €850 | €1,100 – €1,500 |
| Rome | €450 – €700 | €950 – €1,300 |
| Bologna / Florence | €400 – €650 | €900 – €1,200 |
| Turin / Padua / Pisa | €300 – €500 | €750 – €1,000 |
| Southern cities (Naples, Bari, Messina) | €250 – €400 | €650 – €900 |

**H3: What a monthly budget includes**

- Rent and bills (electricity, gas, Wi-Fi): the biggest item, usually 45–60% of the budget
- Food: about €200–€300 when you cook, less if you eat at the university canteen (mensa)
- Transport: a student monthly pass costs about €20–€40 in most cities [VERIFY]
- Phone and data: about €8–€15
- Books, personal costs and leisure: about €80–€150

**Mid-page CTA box:** *Want these numbers for your city and course? We'll build your personal Italy budget, free.* Button: **Get my personal budget**

**H2: Funds needed for the student visa**

For the 2026/27 and 2027/28 academic years, the Italian authorities ask students to show at least **€10,179.85 per year** in lawful, traceable funds (a scholarship can count). Check the latest Universitaly / embassy circular before you apply [VERIFY]. This is a minimum for the visa, not your real budget. See our visa checklist.

**H2: One-time costs before and after you fly**

| Item | Approximate cost [VERIFY] |
| --- | --- |
| Declaration of Value / CIMEA statement | varies; CIMEA services are paid in euros |
| Apostille of documents (MEA) | per-document fee in India |
| Translations into Italian (if asked) | per page |
| Visa fee | as listed by VFS / the Italian Embassy |
| Flight Delhi – Italy (one way) | ₹30,000 – ₹60,000 |
| Residence permit (permesso di soggiorno) kit, stamps and fee | about €100 – €130 |
| Health insurance or voluntary national health service registration | yearly, see our guide |
| Housing deposit | usually 1–2 months' rent |

**H2: How to cut your costs**

1. **Apply for the DSU scholarship:** it can cover tuition, a yearly cash grant, housing and meals. Read the DSU guide.
2. **Choose your city carefully:** the same degree can cost €300 a month less in Padua or Turin than in Milan.
3. **Use student discounts:** canteens, transport passes, museums and trains.
4. **Work part-time:** students can usually work part-time within legal limits. See our part-time work guide.
5. **Plan an education loan early:** see education loan options.

**H2: Sample yearly budget (public university, mid-sized city, no scholarship)**

| Item | Per year [VERIFY] |
| --- | --- |
| Tuition and regional tax | €2,000 – €4,000 |
| Rent and bills | €4,800 – €6,600 |
| Food, transport, phone, personal | €3,600 – €4,800 |
| **Total** | **€10,400 – €15,400** |

With a full DSU scholarship, many students cover most of this. Final figures depend on the university and city.

**H2: Frequently asked questions**

**Q: Is studying in Italy cheaper than the UK or Canada?** A: Usually yes. Public university fees in Italy are often a fraction of UK or Canadian fees, and DSU scholarships can lower the total further.

**Q: How much money do I need to show for the Italy student visa?** A: For 2026/27 and 2027/28 the minimum is €10,179.85 per year in traceable funds. Always check the current embassy checklist.

**Q: Which is the cheapest city for students in Italy?** A: Southern and mid-sized cities such as Messina, Bari, Padua or Turin usually cost less than Milan, Rome or Florence.

**Q: Can a scholarship pay my tuition fee?** A: Yes. DSU winners are usually exempt from tuition and also receive a cash grant and housing or meal support.

**Q: Can I work to cover living costs?** A: Students can work part-time within limits. It helps, but it should not be the main plan to pay rent.

**Final CTA section**

H2: **Get your personal Italy budget, free** Text: Tell Italy Education Consultants your course and preferred city. We'll show you the real yearly cost and which scholarships you can apply for. Buttons: **Book free profile check** · **Call 087963 71248** + enquiry form

Internal links: /dsu-scholarship-italy/, /education-loan-for-italy/, /part-time-work-in-italy/, /italy-university-admissions/

## P3. Italy Student Visa (Type D) Checklist 2027 (publish Wed 16 Dec 2026)

| Field | Value |
| --- | --- |
| URL | /italy-student-visa-checklist/ |
| Title tag | Italy Student Visa (Type D) Checklist 2027 for Indian Students |
| Meta description | Complete Italy study visa checklist for Indian students: documents, €10,179.85 funds rule, insurance, accommodation, deadlines and the 8-day permesso rule. |
| Primary keyword | italy student visa checklist |
| Secondary keywords | italy student visa consultants delhi, italy study visa requirements india, type d visa italy |

**H1: Italy Student Visa (Type D) Checklist 2027 for Indian Students**

Subheading: Every document, in the right order, checked line by line before your VFS appointment.

Buttons: **Book free document check** · **Call 087963 71248**

**Intro**

Your admission is done, but the visa is where most delays happen: a missing apostille, funds that don't match the rules, or a Declaration of Value started too late. Indian students apply for a national long-stay **Type D study visa** through VFS Global on behalf of the Italian Embassy or Consulate for their jurisdiction. This checklist covers what you need for university enrolment in the 2026/27 and 2027/28 academic years. Italy Education Consultants checks every visa file at our Rajouri Garden office before submission.

**H2: Who needs a Type D study visa?**

Any Indian citizen enrolling in a full bachelor's, master's, single-cycle or AFAM (art, music, design academy) course in Italy that lasts more than 90 days. Only students enrolling in the **first year** apply for a study visa. Students in later years renew their residence permit in Italy.

**H2: Key deadlines**

| Academic year | Last date the visa can be issued [VERIFY] |
| --- | --- |
| 2026/27 | 30 November 2026 |
| 2027/28 | 31 October 2027 |

Visa appointments in Delhi fill up fast between June and August, so plan your documents backwards from your target appointment date.

**H2: The checklist** (confirm against the current VFS India checklist [VERIFY])

**H3: Identity and application**

- [ ] Passport issued within the last 10 years, valid at least 3 months beyond the visa, with 2 blank pages, plus copies of previous passports
- [ ] Completed national visa application form, signed
- [ ] Recent passport-size photographs to the embassy's specification
- [ ] Visa fee, paid as instructed by VFS

**H3: Admission and academic documents**

- [ ] Universitaly pre-enrolment summary, validated by the university (guide)
- [ ] Admission or offer letter from the Italian university
- [ ] Original Class 10, Class 12 and degree certificates and transcripts, with copies
- [ ] Apostille from the MEA on the documents that need it
- [ ] Declaration of Value or CIMEA statement, if your university asks for it (guide)
- [ ] Language certificate (IELTS/TOEFL, MOI or Italian certificate) as per your admission

**H3: Financial documents**

- [ ] Proof of funds of at least **€10,179.85 per year** (about €783 a month over the academic year), from lawful and traceable sources. Cash is not accepted [VERIFY].
- [ ] Bank statements for the last 6 months, stamped and signed by the bank [VERIFY the period for your consulate]
- [ ] If a parent is the sponsor: affidavit of support, relationship proof (birth certificate) and the sponsor's income documents (ITRs, salary slips or business proof)
- [ ] Scholarship letter (DSU or other), if any: it can count towards the funds
- [ ] Education loan sanction letter, if any

**H3: Accommodation, travel and insurance**

- [ ] Proof of accommodation in Italy: university residence letter, rent contract or hostel booking, as accepted by your consulate
- [ ] Flight reservation (a booking, not a paid ticket, unless asked)
- [ ] Health insurance valid in Italy for the visa period, usually with cover of at least €30,000 [VERIFY]

**Mid-page CTA box:** *Book a free visa document check. Our counsellors go through your file line by line before your appointment.* Button: **Book free document check**

**H2: The 3 mistakes that delay Italy visas**

1. **Certificates not apostilled or legalised correctly.** Check which documents need an MEA apostille before you apply.
2. **Starting the Declaration of Value or CIMEA too late.** It takes weeks, so start it as soon as you have an offer.
3. **Financial documents that don't match the rules.** Sudden large deposits, unclear sources or the wrong sponsor documents cause refusals. We check them line by line.

**H2: After the visa: the 8-day residence permit rule**

Within **8 working days** of arriving in Italy, you must apply for a *permesso di soggiorno* (residence permit) for study, usually through a post-office kit and then at the Questura (police headquarters). Keep the receipt: it is your proof of legal stay while the permit is processed. We prepare you for this before you fly.

**H2: How long does the visa take?**

The embassy usually decides within a few weeks of a complete application [VERIFY current processing times]. Peak season (July–August) takes longer, so apply as early as your documents allow.

**H2: Frequently asked questions**

**Q: How much bank balance is required for an Italy student visa?** A: For the 2026/27 and 2027/28 academic years the minimum is €10,179.85 per year, from lawful and traceable sources. A scholarship can count towards it.

**Q: Is IELTS mandatory for the Italy student visa?** A: The visa follows your admission. If your university admitted you without IELTS (for example on an MOI letter), you show the document your university accepted.

**Q: Can my parents be my financial sponsor?** A: Yes. Include a sponsorship affidavit, proof of relationship and their income documents.

**Q: Do I need a Declaration of Value for the visa?** A: Many universities and consulates ask for a Declaration of Value or a CIMEA statement. We confirm which one applies to you.

**Q: What happens after I land in Italy?** A: You must apply for your residence permit within 8 working days of arrival.

**Final CTA section**

H2: **Free visa document check at Rajouri Garden** Text: Bring your file to Italy Education Consultants. We'll check every document against the latest checklist before your VFS appointment. Buttons: **Book free document check** · **Call 087963 71248** + enquiry form

Internal links: /declaration-of-value-italy/, /universitaly-pre-enrolment/, /cost-of-studying-in-italy/, /education-loan-for-italy/

## P4. Declaration of Value & CIMEA (publish Wed 23 Dec 2026)

| Field | Value |
| --- | --- |
| URL | /declaration-of-value-italy/ |
| Title tag | Declaration of Value & CIMEA for Italy: Guide from Delhi |
| Meta description | Declaration of Value or CIMEA statement for Italy? Which one your university needs, documents, apostille order and timelines for Indian students in Delhi. |
| Primary keyword | declaration of value italy |
| Secondary keywords | declaration of value italy delhi, cimea statement of comparability, dichiarazione di valore india |

**H1: Declaration of Value & CIMEA for Italy: A Guide for Students in Delhi**

Subheading: DoV or CIMEA? We tell you which one you need, and get your documents ready in time.

Buttons: **Book free document check** · **Call 087963 71248**

**Intro**

Almost every Indian student going to Italy meets the same two terms: the **Declaration of Value** (*Dichiarazione di Valore in loco*, or DoV) and the **CIMEA statement**. Both tell an Italian university what your Indian certificate is worth in the Italian system. Choosing the wrong one, or starting late, is one of the most common reasons students miss enrolment or visa dates. As Italy-only specialists in Rajouri Garden, Italy Education Consultants handles this every week.

**H2: What is a Declaration of Value?**

A Declaration of Value is an official document issued by the Italian Embassy or Consulate with jurisdiction over the place where your qualification was issued. It confirms that your school or university is officially recognised in India, the legal status of your qualification, the number of years of study, and whether it gives access to higher education. Universities use it to check your eligibility, and some consulates ask for it with the visa file.

**H2: What is a CIMEA statement?**

CIMEA is the Italian centre for academic recognition (the Italian ENIC-NARIC). Through its online platform, Diplome, it issues a **Statement of Comparability** (what your qualification compares to in Italy) and a **Statement of Verification** (that the document is genuine). Many Italian universities accept CIMEA statements instead of a Declaration of Value, and the process is fully online.

**H2: DoV vs CIMEA: which one do you need?**

|  | Declaration of Value | CIMEA statement |
| --- | --- | --- |
| Issued by | Italian Embassy / Consulate in India | CIMEA (Italy), online via Diplome |
| How you apply | Through the embassy's process or appointment [VERIFY current procedure] | Online upload, paid in euros |
| Typical time | Several weeks; longer in peak season [VERIFY] | Several weeks, depending on the service chosen [VERIFY] |
| Accepted by | All Italian universities | Most universities. Check yours. |
| Best when | Your university or consulate specifically asks for a DoV | Your university accepts CIMEA and you want an online process |

**The rule:** follow your university's admission notice. If it accepts either, we compare timing and cost for your case.

**Mid-page CTA box:** *Not sure whether you need a DoV or a CIMEA statement? Send us your offer letter; we'll tell you the same day.* Button: **Book free document check**

**H2: Documents usually needed**

- [ ] Class 10 and Class 12 certificates and marksheets (for a bachelor's)
- [ ] Bachelor's degree certificate, consolidated transcript and provisional certificate (for a master's)
- [ ] Apostille from the Ministry of External Affairs (MEA) on the certificates
- [ ] Translations into Italian or English, if the authority asks for them
- [ ] Passport copy
- [ ] Admission or pre-enrolment details (for the DoV)

**H2: The right order of steps**

1. **Get your final certificates.** A provisional certificate may not be enough.
2. **Apostille at the MEA:** board or university verification first, then the MEA apostille.
3. **Check your university's requirement:** DoV, CIMEA, or either.
4. **Apply for the DoV or CIMEA statement.** Start as soon as you hold an offer.
5. **Upload or carry it** for enrolment, Universitaly and the visa as required.

**H2: How long does it take?**

Plan for **4–8 weeks** in total for apostille plus DoV or CIMEA, and longer between May and August [VERIFY]. That is why our calendar starts this step in winter for a September intake.

**H2: Common mistakes**

- Starting the DoV after the visa appointment is booked
- Apostilling the wrong document, for example a provisional instead of a final certificate
- Spelling mismatches between passport and certificates
- Missing transcripts for every year or semester
- Assuming every university accepts CIMEA

**H2: How Italy Education Consultants helps**

We confirm which document your university wants, arrange the apostille sequence, prepare and check your DoV or CIMEA file, and track it until it arrives. It is the same team that handles your admission and visa, at our Rajouri Garden office.

**H2: Frequently asked questions**

**Q: Is the Declaration of Value mandatory for Italy?** A: Most universities ask for either a Declaration of Value or a CIMEA statement. Your admission notice says which one.

**Q: Can I get a CIMEA statement instead of a DoV?** A: Often yes. Many universities accept CIMEA statements, but always check your university's rules first.

**Q: Do my documents need an apostille first?** A: Yes. Indian certificates usually need an MEA apostille before a DoV or CIMEA statement is issued.

**Q: How long does the Declaration of Value take from Delhi?** A: Usually several weeks, and longer in summer. Start as soon as you get an offer.

**Q: Do I need it for a master's as well as a bachelor's?** A: Yes. For a master's, it is issued on your bachelor's degree.

**Final CTA section**

H2: **Get your DoV or CIMEA right the first time** Text: Visit Italy Education Consultants in Rajouri Garden with your certificates. We'll check them and map out the fastest route. Buttons: **Book free document check** · **Call 087963 71248** + enquiry form

Internal links: /italy-student-visa-checklist/, /universitaly-pre-enrolment/, /italy-university-admissions/

## P5. Study in Italy without IELTS (publish Wed 30 Dec 2026)

| Field | Value |
| --- | --- |
| URL | /study-in-italy-without-ielts/ |
| Title tag | Study in Italy without IELTS 2027: What Universities Accept |
| Meta description | Can you study in Italy without IELTS? The alternatives Italian universities accept, such as MOI letters, interviews, Duolingo and TOEFL, and what it means for your visa. |
| Primary keyword | study in italy without ielts |
| Secondary keywords | italy universities without ielts, moi letter italy, italy without ielts for indian students |

**H1: Study in Italy without IELTS (2027): What Universities Accept**

Subheading: No IELTS? You may still qualify. Here's what Italian universities actually accept.

Buttons: **Check my eligibility** · **Call 087963 71248**

**Intro**

Many Indian students hold back on Italy because they don't have an IELTS score, or their score is below the cut-off. The good news: Italian universities set their own English requirements, and several accept alternatives such as a Medium of Instruction (MOI) letter, an online interview or other tests. The catch: it is decided **course by course**, not country-wide, so you need the right shortlist. Italy Education Consultants builds that shortlist for you.

**H2: Is IELTS mandatory to study in Italy?**

No single national rule requires IELTS. Each university, and often each course, decides what proof of English it accepts for English-taught degrees. Some insist on IELTS, TOEFL or Cambridge certificates. Others accept alternatives. Italian-taught courses instead ask for Italian language proof (usually B2).

**H2: Alternatives Italian universities may accept** [VERIFY per university and course]

| Alternative | What it is | Commonly accepted for |
| --- | --- | --- |
| MOI (Medium of Instruction) letter | A letter from your school or college confirming that your education was in English | Many bachelor's and master's programmes; CBSE/ISC English-medium students |
| Online interview | The university tests your English in a video interview | Some master's programmes |
| TOEFL iBT | An alternative to IELTS | Most English-taught programmes |
| Duolingo English Test | Online English test | A growing number of universities |
| PTE Academic | Pearson English test | Some universities |
| University's own English test | An internal assessment | Selected universities |
| High Class 12 English marks | English score on your board marksheet | Occasionally, case by case |

**Mid-page CTA box:** *Tell us your Class 12 English marks and your school's medium. We'll list the Italian courses that may accept you without IELTS.* Button: **Check my eligibility**

**H2: Who can usually apply without IELTS?**

- Students from English-medium schools (CBSE, ISC or English-medium state boards) with an MOI letter
- Graduates whose bachelor's degree was taught in English, with an MOI letter from the university
- Students who perform well in a university's English interview

**H2: What about the student visa?**

The visa follows your admission. If your university admitted you on an MOI letter or an interview, you show that acceptance in your visa file instead of an IELTS score. Some consulates may interview applicants or check their English, so you must be able to talk comfortably about your course and plans [VERIFY].

**H2: Should you skip IELTS?**

Skipping IELTS keeps some doors open but closes others:

- **More choice with IELTS:** competitive universities and courses may insist on it.
- **Scholarships:** a strong English score can help in merit-based selections.
- **Your study experience:** lectures, exams and theses are in English, so you need real fluency.

Our advice: apply without IELTS where it is accepted, and take IELTS, TOEFL or Duolingo in parallel if your target list includes courses that require it.

**H2: How to get an MOI letter**

1. Ask your school or college office for a letter on official letterhead.
2. It should state your full name, course, years of study and that the medium of instruction and examination was English.
3. It should be signed and stamped by the principal or registrar, and dated.
4. Check whether your university wants it apostilled or attested.

**H2: How Italy Education Consultants helps**

We check each shortlisted course's English rules, prepare your MOI letter format, coach you for university and consulate interviews, and build a backup plan with a test where needed.

**H2: Frequently asked questions**

**Q: Can I study in Italy without IELTS?** A: Yes, at many universities that accept an MOI letter, an interview or another English test. It depends on the course.

**Q: Is an MOI letter accepted for the Italy visa?** A: If your university admitted you on an MOI letter, that admission is what you present. Confirm with the latest consulate checklist.

**Q: Do Italian universities accept the Duolingo English Test?** A: Some do. Check each course's admission notice.

**Q: Can I study in Italy without IELTS for a master's?** A: Yes, many master's programmes accept an MOI letter from your bachelor's university or an online interview.

**Q: Do I need to learn Italian?** A: Not for English-taught degrees, but basic Italian (A1–A2) helps a lot with daily life and part-time work.

**Final CTA section**

H2: **Find Italian courses that accept you without IELTS** Text: Italy Education Consultants will check your profile and shortlist the courses that fit, free. Buttons: **Check my eligibility** · **Call 087963 71248** + enquiry form

Internal links: /italy-university-admissions/, /study-in-italy-after-12th/, /masters-in-italy/, /italy-student-visa-checklist/

## P6. DSU Scholarship Italy 2027 & ISEE Parificato (publish Wed 6 Jan 2027; link from the homepage in Week 7)

| Field | Value |
| --- | --- |
| URL | /dsu-scholarship-italy/ |
| Title tag | DSU Scholarship Italy 2027 & ISEE Parificato: Full Guide |
| Meta description | DSU scholarship in Italy for Indian students: who qualifies, the ISEE parificato, documents from India, deadlines by region and what the scholarship covers. |
| Primary keyword | dsu scholarship italy |
| Secondary keywords | isee parificato for indian students, regional scholarship italy, italy scholarship for indian students |

**H1: DSU Scholarship Italy 2027: The Complete Guide for Indian Students**

Subheading: Free tuition, a yearly grant, housing and meals, for students who prepare the right documents on time.

Buttons: **Check my DSU eligibility** · **Call 087963 71248**

**Intro**

The DSU scholarship (*Diritto allo Studio Universitario*, "right to university study") is the main reason Italy is affordable for Indian families. It is funded by Italy's regions, awarded mainly on family income and assets, and open to international students. Each year many students miss it, not because they aren't eligible but because their income documents from India weren't ready, translated or legalised on time. Italy Education Consultants prepares DSU files from our Rajouri Garden office every year.

**H2: What does the DSU scholarship cover?** [VERIFY per region]

- **Tuition fee exemption** at the university
- **A yearly cash grant.** The amount depends on your income band and whether you live away from home. It can reach several thousand euros a year for off-site students.
- **University housing,** a free or subsidised place in a residence (where available)
- **Meals:** free or discounted meals at university canteens

**H2: Who manages DSU? The regional bodies**

| Region | Body (examples) [VERIFY] | Main university cities |
| --- | --- | --- |
| Emilia-Romagna | ER.GO | Bologna, Modena, Parma, Ferrara |
| Veneto | ESU Padova / ESU Venezia / ESU Verona | Padua, Venice, Verona |
| Piedmont | EDISU Piemonte | Turin |
| Tuscany | DSU Toscana | Florence, Pisa, Siena |
| Lazio | DiSCo Lazio | Rome |
| Lombardy | Each university's own scholarship office | Milan, Pavia |
| Others | Regional DSU agency | Naples, Bari, Messina, Trieste and more |

Each body publishes its own call (*bando*) every summer with its own thresholds, documents and deadlines.

**H2: Eligibility: income, assets and merit**

**H3: Economic requirements**

Eligibility depends on two indicators calculated from your family's income and assets:

- **ISEE:** a combined income and assets indicator. Regional limits are usually around €25,000–€27,000 [VERIFY current bando].
- **ISPE:** an assets indicator. Limits are usually around €50,000–€60,000 [VERIFY current bando].

For students whose family lives outside Italy, these are calculated as the **ISEE parificato** ("equivalent ISEE") through an authorised CAF in Italy.

**H3: Merit requirements**

First-year students qualify on income alone. From the second year, you must have earned a minimum number of ECTS credits by the region's deadline to keep or renew the scholarship.

**Mid-page CTA box:** *Find out if your family's income qualifies for DSU. Bring your income documents for a free check.* Button: **Check my DSU eligibility**

**H2: Documents from India** [VERIFY the exact list in each bando]

- [ ] Family composition certificate (all members of the household)
- [ ] Income of each family member for the year the bando specifies (ITR, Form 16 or employer income certificate)
- [ ] Property and real-estate certificate, with the area in square metres, for property owned by family members
- [ ] Bank balance certificates on 31 December of the reference year for each family member
- [ ] Certificates legalised or apostilled and translated into Italian, as the bando requires
- [ ] Passport copies

**H2: Step-by-step DSU process**

1. **Check the bando** for your university's region (usually published in June–July).
2. **Collect family documents in India,** starting early because issuing them takes time.
3. **Apostille and translate** the documents as required.
4. **Get the ISEE parificato** calculated through an authorised CAF.
5. **Submit the DSU application** online before the regional deadline (often July–September).
6. **Check the provisional and final rankings,** and accept housing if offered.
7. **Keep your merit:** earn the minimum credits for renewal.

**H2: Common reasons DSU applications fail**

- Documents for the wrong reference year
- Missing a family member's income or property certificate
- Translations or legalisation not as specified
- Applying for the ISEE parificato too late
- Missing the regional deadline because the university admission came late

**H2: How Italy Education Consultants helps**

We read your region's bando, list the exact documents your family needs, check every certificate before apostille and translation, coordinate the ISEE parificato and help you submit the application before the deadline.

**H2: Frequently asked questions**

**Q: Can Indian students get the DSU scholarship?** A: Yes. DSU is open to international students who meet the region's income, asset and merit rules.

**Q: What is the ISEE parificato?** A: It is the Italian income and assets indicator calculated for students whose family lives outside Italy, using family documents from the home country.

**Q: How much is the DSU scholarship?** A: It depends on the region, your income band and whether you live away from home. It can include a cash grant, a fee waiver, housing and meals.

**Q: When should I start preparing DSU documents?** A: As soon as you begin applying to universities. Family certificates from India take weeks to issue, apostille and translate.

**Q: Do I have to repay the DSU scholarship?** A: No, but you must meet the merit requirements to keep it in later years. Rules on missed credits vary by region.

**Final CTA section**

H2: **Start your DSU file early, with specialists** Text: Italy Education Consultants will check your family's eligibility and build a DSU document plan for your region, free. Buttons: **Check my DSU eligibility** · **Call 087963 71248** + enquiry form

Internal links: /cost-of-studying-in-italy/, /education-loan-for-italy/, /italy-university-admissions/

## P7. Education Loan for Studying in Italy (publish Wed 13 Jan 2027)

| Field | Value |
| --- | --- |
| URL | /education-loan-for-italy/ |
| Title tag | Education Loan for Studying in Italy: Options for Indian Families |
| Meta description | Education loans for studying in Italy: secured vs unsecured, what banks and NBFCs cover, documents, using the loan for visa funds and the tax benefit on interest. |
| Primary keyword | education loan for italy |
| Secondary keywords | education loan for study in italy from india, study abroad loan italy, loan for italy student visa |

**H1: Education Loan for Studying in Italy: Options for Indian Families**

Subheading: How to fund an Italian degree, which loan type fits, and how it fits your visa file.

Buttons: **Plan my funding** · **Call 087963 71248**

**Intro**

Italy is one of the most affordable study destinations in Europe, but families still need to plan for tuition, living costs and the visa funds requirement. An education loan spreads that cost over time, and the sanction letter can support your visa file. Italy Education Consultants helps families choose the right type of loan, prepare documents and time the disbursement around admission and visa dates. Final loan decisions, rates and terms always come from the lender.

**H2: How much funding do you need?**

Start with three numbers:

1. **Tuition and fees:** often modest at public universities. See our cost guide.
2. **Living costs:** rent, food and transport, depending on the city.
3. **Visa funds:** at least **€10,179.85 per year** in lawful, traceable funds for the 2026/27 and 2027/28 academic years [VERIFY].

A DSU scholarship can reduce all three. Plan the loan after checking DSU eligibility.

**H2: Types of education loans** [VERIFY lender terms]

| Loan type | Offered by | Collateral | Typical features |
| --- | --- | --- | --- |
| Secured loan | Public and private banks | Property, FD or other security | Larger amounts, generally lower interest rates, longer repayment |
| Unsecured loan | Private banks and NBFCs | No collateral; a co-applicant's income is assessed | Faster processing, generally higher interest rates, limits depend on university and co-applicant |
| Government-scheme loans | Public sector banks | Depends on amount | Interest subsidy schemes may apply for eligible income groups [VERIFY] |

**H2: What a loan usually covers**

- Tuition and university fees
- Living expenses (rent, food, transport)
- Travel to Italy
- Health insurance
- Laptop and study materials (some lenders)
- Loan insurance premium (some lenders)

**Mid-page CTA box:** *Not sure whether you need a secured or unsecured loan? We'll estimate your total funding need and the documents lenders ask for.* Button: **Plan my funding**

**H2: Documents lenders usually ask for**

- [ ] Admission or offer letter from the Italian university
- [ ] Academic records: Class 10, Class 12, degree and transcripts
- [ ] Cost of study: university fee details plus a living-cost estimate
- [ ] Student's and co-applicant's KYC (PAN, Aadhaar, passport)
- [ ] Co-applicant's income proof: salary slips, ITRs, bank statements, or business financials
- [ ] Collateral documents (for secured loans)
- [ ] Test scores, if any

**H2: Loan and the Italy student visa**

A **loan sanction letter**, and in many cases the disbursed amount in the student's or sponsor's account, can support the proof-of-funds requirement. Consulates look for funds that are **lawful and traceable**, so plan disbursement timing with your visa appointment [VERIFY the format your consulate accepts].

**H2: Repayment and tax benefit**

- **Moratorium:** most loans allow repayment to start after the course plus a grace period, with interest during study either paid or added to the loan.
- **Tax benefit:** interest paid on an education loan for higher studies can be deducted under **Section 80E** of the Income Tax Act, for up to 8 years, by the individual who took the loan [VERIFY with your tax adviser].

**H2: Timeline**

| When | What to do |
| --- | --- |
| While applying | Estimate costs; check DSU eligibility; compare loan types |
| On receiving the offer letter | Apply to 2–3 lenders; submit documents |
| 4–8 weeks before the visa appointment | Get the sanction letter; plan disbursement for the visa funds |
| Before departure | First disbursement (tuition / living costs) |

**H2: How Italy Education Consultants helps**

We calculate your total cost of study, prepare the cost letter and admission documents lenders ask for, introduce you to loan partners [ADD partner names once agreed], and align the loan timeline with your visa. We do not lend money or set interest rates; the lender decides.

**H2: Frequently asked questions**

**Q: Can I get an education loan for studying in Italy?** A: Yes. Indian banks and NBFCs fund studies at recognised Italian universities, both secured and unsecured.

**Q: Can an education loan be shown for the Italy student visa?** A: A sanction letter or disbursed funds can support your proof of funds. Check the current consulate checklist for the accepted format.

**Q: Do I need collateral?** A: Not always. Unsecured loans are available based on the co-applicant's income and the university, usually at a higher interest rate.

**Q: Does the DSU scholarship reduce the loan I need?** A: Yes. It can cover tuition, part of living costs and housing.

**Q: Is the interest tax-deductible?** A: Interest on an education loan for higher studies can be deducted under Section 80E. Confirm with your tax adviser.

**Final CTA section**

H2: **Plan your Italy funding with experts** Text: Visit Italy Education Consultants in Rajouri Garden for a free cost-and-funding plan built around your university and visa dates. Buttons: **Plan my funding** · **Call 087963 71248** + enquiry form

Internal links: /cost-of-studying-in-italy/, /dsu-scholarship-italy/, /italy-student-visa-checklist/

*Plan note (Week 8): ask loan partners and partner universities to list Italy Education Consultants and link to this page.*

## P8. Bachelor's in Italy after 12th (publish Wed 20 Jan 2027)

| Field | Value |
| --- | --- |
| URL | /study-in-italy-after-12th/ |
| Title tag | Bachelor's in Italy after 12th: Courses, Eligibility, Costs |
| Meta description | Study in Italy after 12th: English-taught bachelor's courses, eligibility for CBSE/ISC/state boards, entrance tests, costs, scholarships and the 2027 timeline. |
| Primary keyword | study in italy after 12th |
| Secondary keywords | bachelor's in italy for indian students, italy after 12th eligibility, undergraduate courses in italy |

**H1: Study in Italy after 12th: Bachelor's Courses, Eligibility & Costs (2027)**

Subheading: A three-year European degree, often in English, at public-university fees.

Buttons: **Check my eligibility** · **Call 087963 71248**

**Intro**

More Class 12 students from Delhi are choosing Italy for their bachelor's degree, and parents are asking why. Italian public universities offer English-taught bachelor's programmes at fees linked to family income, with DSU scholarships on top. This guide explains which courses you can choose, whether your board marks qualify, the entrance tests and the timeline for September 2027. Italy Education Consultants counsels Class 11 and 12 students and their parents at our Rajouri Garden office.

**H2: How bachelor's degrees work in Italy**

- **Laurea triennale (bachelor's):** 3 years, 180 ECTS credits
- **Laurea magistrale a ciclo unico (single-cycle):** 5–6 years straight after school, for medicine, dentistry, pharmacy, architecture and law
- **AFAM diplomas:** 3-year programmes at fine-arts, music and design academies

After a bachelor's, students can continue to a 2-year master's (laurea magistrale) in Italy or anywhere in Europe.

**H2: Popular English-taught bachelor's fields**

| Field | Examples |
| --- | --- |
| Engineering | Computer, mechanical, civil, electronic, management engineering |
| Business & economics | Economics and management, international business, finance |
| Design & architecture | Product design, fashion design, architecture (portfolio often required) |
| Sciences | Biotechnology, physics, data science, environmental sciences |
| Social sciences | Political science, international relations, psychology |
| Medicine & health | Medicine, dentistry, nursing (English-taught medicine needs the IMAT) |

&#91;ADD 6–10 real course examples from partner universities, with links.]

**H2: Eligibility after 12th**

- **Years of schooling:** Italian universities check that your Class 12 gives access to university in India. Most accept a 12-year school certificate from CBSE, ISC, NIOS or a recognised state board for bachelor's admission. Some ask for a foundation year or extra certification in specific cases [VERIFY per university and the current MUR circular].
- **Subjects:** your Class 12 stream must match the course, for example PCM for engineering and PCB for medicine and biotech.
- **Marks:** most universities look at your overall percentage and key subjects. Competitive courses rank applicants.
- **English:** IELTS, TOEFL or Duolingo, or an MOI letter where accepted. See Study in Italy without IELTS.
- **Entrance tests:** some courses use CISIA TOLC tests (TOLC-I for engineering, TOLC-E for economics, and so on), SAT scores or the university's own test. Medicine uses the IMAT.
- **Portfolio:** design and architecture courses often ask for one.

**Mid-page CTA box:** *Class 12 student? Bring your Class 10 and 11 marksheets (and Class 12 predicted marks). We'll tell you which Italian bachelor's courses fit.* Button: **Check my eligibility**

**H2: Costs**

Public-university tuition is usually based on family income (ISEE) and is often far lower than private Indian colleges or universities in English-speaking countries. Living costs vary by city. Read the full Cost of Studying in Italy guide and the DSU scholarship guide.

**H2: Timeline for a September 2027 start**

| When | Step |
| --- | --- |
| Class 11 – early Class 12 | Choose a field; shortlist universities; plan IELTS/SAT/TOLC if needed |
| November 2026 – April 2027 | Applications open and close (some early rounds close by January) [VERIFY] |
| February – April 2027 | Board exams; tests; interviews |
| May – July 2027 | Results; offer letters; DoV/CIMEA after the final marksheet; DSU documents |
| June – August 2027 | Universitaly pre-enrolment; visa appointment |
| September 2027 | Arrival and residence permit; classes begin |

Applications often go in **before** Class 12 results, using predicted or Class 11 marks. Final marksheets follow.

**H2: Why parents choose Italy**

- Recognised European degree with Erasmus+ exchanges
- Lower fees at public universities, plus DSU scholarships
- Safe, student-friendly university cities
- Bachelor's in 3 years, then a choice of master's across Europe

**H2: How Italy Education Consultants helps**

Career and course counselling for students and parents, shortlist and applications, entrance-test guidance, DoV/CIMEA after results, DSU scholarship, visa and pre-departure, all from one Delhi office.

**H2: Frequently asked questions**

**Q: Can I study in Italy after 12th?** A: Yes. Most Italian universities accept Indian Class 12 certificates for bachelor's admission, subject to subject and university requirements.

**Q: Can I apply before my Class 12 results?** A: Yes. Many universities accept applications with Class 11 or predicted marks and ask for the final marksheet later.

**Q: Is there an entrance exam for bachelor's in Italy?** A: Some courses use TOLC, SAT or their own test; others select on marks only.

**Q: Are bachelor's degrees in Italy taught in English?** A: Many are, especially in engineering, economics, design and the sciences.

**Q: How long is a bachelor's in Italy?** A: Three years (180 ECTS). Medicine and some other fields are single-cycle 5–6-year degrees.

**Final CTA section**

H2: **Plan your bachelor's in Italy after 12th** Text: Students and parents are welcome at Italy Education Consultants, Rajouri Garden, for a free course-and-eligibility session. Buttons: **Check my eligibility** · **Call 087963 71248** + enquiry form

Internal links: /study-in-italy-without-ielts/, /cost-of-studying-in-italy/, /dsu-scholarship-italy/, /medicine-in-italy/, /italy-university-admissions/

## P9. Master's in Italy for Indian Students 2027 (publish Wed 27 Jan 2027)

| Field | Value |
| --- | --- |
| URL | /masters-in-italy/ |
| Title tag | Master's in Italy for Indian Students 2027 |
| Meta description | Master's in Italy for Indian students: English-taught courses, eligibility from a 3- or 4-year degree, credit checks, GRE/GMAT, costs, DSU and the 2027 timeline. |
| Primary keyword | masters in italy for indian students |
| Secondary keywords | ms in italy, laurea magistrale international students, mba in italy indian students |

**H1: Master's in Italy for Indian Students (2027)**

Subheading: Two-year English-taught master's degrees at public universities, with scholarships to match.

Buttons: **Evaluate my profile** · **Call 087963 71248**

**Intro**

A master's in Italy (*laurea magistrale*) gives Indian graduates a European degree in two years, often in English, at public-university fees linked to family income. Engineering, data science, management, economics, architecture and design are among the most popular choices. Admission is decided by each university, which checks your bachelor's subjects and credits closely. That is where most applications succeed or fail. Italy Education Consultants maps your transcript to each course before you apply.

**H2: Why a master's in Italy?**

- **2 years, 120 ECTS credits:** a full European master's, recognised across the EU
- **Wide choice in English:** engineering, computer science, data science, finance, management, architecture, design, life sciences
- **Affordable:** income-based public fees plus DSU scholarships
- **Industry links:** internships (*tirocinio*) with credit, and Erasmus+ exchanges
- **After graduation:** you can usually convert your permit to look for work [VERIFY current rules]

**H2: Popular master's fields for Indian students**

| Background | Common master's choices |
| --- | --- |
| B.Tech / B.E. | Computer engineering, data science, AI, mechanical, civil, electrical, automation, energy engineering |
| B.Com / BBA / BA Economics | Management, finance, economics, marketing, international business |
| B.Arch / B.Des | Architecture, interior design, product design, fashion and luxury management |
| B.Sc / B.Pharm | Biotechnology, molecular biology, pharmaceutical sciences, physics, mathematics |
| BA | International relations, political science, cultural heritage |

&#91;ADD real course examples from partner universities, with links.]

**H2: Eligibility**

- **Degree:** a 3- or 4-year bachelor's in a related field, from a recognised Indian university
- **Credit requirements:** many courses ask for a minimum number of credits in specific subject areas. Universities convert your Indian marks and subjects to check this.
- **Grades:** competitive courses rank applicants by GPA or percentage
- **English:** IELTS, TOEFL or Duolingo, or an MOI letter or interview where accepted
- **GRE / GMAT:** asked by some management and engineering programmes, or used for scholarships [VERIFY per course]
- **Other documents:** SOP, CV, 1–2 recommendation letters, a portfolio for design and architecture
- **Final-year students:** many universities accept applications before graduation, with the degree to follow

**Mid-page CTA box:** *Send us your transcript. We'll check your subject credits against your target Italian master's courses, free.* Button: **Evaluate my profile**

**H2: Costs and scholarships**

Public-university tuition is income-based. Read the cost guide. Most Indian master's students apply for the DSU scholarship, and some universities offer their own merit scholarships or fee waivers for international students [VERIFY per university].

**H2: Timeline for September 2027**

| When | Step |
| --- | --- |
| October – December 2026 | Shortlist; prepare SOP, CV and LORs; book IELTS/GRE if needed |
| November 2026 – April 2027 | Application rounds open and close; many have 2–4 rounds, and early rounds give the best chance and scholarship priority [VERIFY] |
| February – May 2027 | Results and offer letters |
| April – July 2027 | DoV/CIMEA; Universitaly pre-enrolment; DSU documents |
| June – August 2027 | Visa appointment |
| September 2027 | Arrival; residence permit; classes begin |

**H2: Writing a strong SOP for Italy**

1. Connect your bachelor's subjects and projects to the specific course modules.
2. Explain why Italy and why that university, with concrete reasons.
3. Show your career goal after the master's.
4. Keep it within the university's word limit, and write it in your own words.

**H2: How Italy Education Consultants helps**

Credit mapping against course requirements, a realistic shortlist, SOP and CV review, applications across rounds, DSU, DoV/CIMEA, Universitaly and visa, all handled by one Italy-only team in Rajouri Garden.

**H2: Frequently asked questions**

**Q: Can I do a master's in Italy after a 3-year degree?** A: Yes. Italian master's courses generally accept 3-year bachelor's degrees, subject to subject and credit requirements.

**Q: Is GRE required for a master's in Italy?** A: Usually not, but some courses ask for or recommend it, especially in management.

**Q: Are master's courses in Italy taught in English?** A: Many are, particularly in engineering, data science, economics, management and design.

**Q: Can I work after a master's in Italy?** A: Graduates can usually apply to convert their residence permit to look for work or take a job. Check the current rules before you plan.

**Q: When should I apply for September 2027?** A: Between November 2026 and the spring of 2027. The earlier rounds are better for both admission and scholarships.

**Final CTA section**

H2: **Get your master's shortlist from Italy specialists** Text: Italy Education Consultants will evaluate your transcript and build a shortlist you can realistically get into, free. Buttons: **Evaluate my profile** · **Call 087963 71248** + enquiry form

Internal links: /italy-university-admissions/, /dsu-scholarship-italy/, /study-in-italy-without-ielts/, /cost-of-studying-in-italy/

## P10. Universitaly Pre-enrolment 2027 (publish Wed 3 Feb 2027)

| Field | Value |
| --- | --- |
| URL | /universitaly-pre-enrolment/ |
| Title tag | Universitaly Pre-enrolment 2027: Step-by-Step |
| Meta description | How to complete Universitaly pre-enrolment for an Italy study visa: who needs it, documents, step-by-step process, deadlines, validation and common mistakes. |
| Primary keyword | universitaly pre enrolment |
| Secondary keywords | universitaly portal, pre-enrolment italy indian students, universitaly validation |

**H1: Universitaly Pre-enrolment 2027: A Step-by-Step Guide**

Subheading: The step between your offer letter and your visa, done right the first time.

Buttons: **Get help with Universitaly** · **Call 087963 71248**

**Intro**

Every Indian student who needs a visa to study at an Italian university must complete **pre-enrolment on Universitaly**, the official portal of Italy's Ministry of University and Research (MUR). Your university validates the application, and only then can the Italian Embassy or Consulate process your study visa. A wrong document, the wrong consulate or a missed university deadline can hold up the whole process. Italy Education Consultants completes Universitaly applications with students at our Rajouri Garden office.

**H2: Who needs Universitaly pre-enrolment?**

Non-EU students living outside Italy who need a visa to enrol in the first year of a bachelor's, master's, single-cycle or AFAM course. That includes almost every Indian student. Some private universities use their own procedure [VERIFY].

**H2: Before you start: what to keep ready**

- [ ] Passport (scanned, valid)
- [ ] Passport-size photograph (digital)
- [ ] Admission or acceptance letter from the university, if already issued
- [ ] Final school or degree certificates and transcripts
- [ ] Declaration of Value or CIMEA statement, if already available
- [ ] Language certificate (English or Italian) as required by your course
- [ ] Your Italian Embassy/Consulate jurisdiction in India

**H2: Step by step**

1. **Create an account** on universitaly.it and choose the international student pre-enrolment area.
2. **Fill in personal details** exactly as in your passport.
3. **Select your university and course.** In most cases you choose the course you have been admitted to.
4. **Upload documents:** passport, photo, qualifications and any documents your university asks for.
5. **Choose the Italian diplomatic representation** that covers your place of residence in India.
6. **Submit the application** before your university's Universitaly deadline.
7. **Wait for university validation.** You receive an email from the portal (sent from noreply@cineca.it) once it is validated.
8. **Download the pre-enrolment summary** and book your visa appointment.

**Mid-page CTA box:** *Already holding an offer? Book a Universitaly session. We'll complete and check it with you in one sitting.* Button: **Get help with Universitaly**

**H2: Deadlines: each university sets its own**

There is no single national date. Universities publish their own Universitaly deadlines, and for 2026/27 these ranged roughly from **mid-May to 30 September**, with limited-enrolment courses often earlier [VERIFY 2027/28 dates per university]. The study visa itself must be issued by the date set in the ministerial circular: **30 November 2026** for 2026/27 and **31 October 2027** for 2027/28 [VERIFY].

Our advice: submit Universitaly as soon as the portal opens and your offer arrives. Visa slots in Delhi tighten from June.

**H2: Common mistakes**

- Name spelling that doesn't match the passport
- Choosing a different course from the one you were admitted to
- Selecting the wrong embassy or consulate (it can be changed only before validation, through Universitaly technical assistance)
- Uploading provisional certificates when the university asked for final ones
- Waiting for validation without checking the university's email or portal messages
- Missing the university's own deadline, which may be earlier than you expect

**H2: After validation**

1. Book your VFS appointment (visa checklist).
2. Complete your DoV/CIMEA if not done (guide).
3. Prepare DSU documents (guide).
4. Plan housing and arrival.

**H2: How Italy Education Consultants helps**

We check your documents, fill in Universitaly with you, select the right consulate, monitor validation, follow up with the university's international office if it is delayed, and move straight on to your visa file.

**H2: Frequently asked questions**

**Q: What is Universitaly?** A: It is the official MUR portal where non-EU students submit pre-enrolment for Italian higher-education courses before applying for a study visa.

**Q: Is Universitaly the same as university admission?** A: No. Admission comes from the university. Universitaly pre-enrolment is the step that links your admission to your visa application.

**Q: What is the Universitaly deadline for 2027?** A: Each university sets its own date. Check your university's notice and submit as early as possible.

**Q: How long does validation take?** A: It depends on the university, usually from a few days to a few weeks. Peak months take longer.

**Q: Can I change my consulate after submitting?** A: Only before validation, by contacting Universitaly technical assistance.

**Final CTA section**

H2: **Let Italy specialists handle your Universitaly** Text: Bring your offer letter to Italy Education Consultants, Rajouri Garden. We'll complete your pre-enrolment and move straight to your visa file. Buttons: **Get help with Universitaly** · **Call 087963 71248** + enquiry form

Internal links: /italy-student-visa-checklist/, /declaration-of-value-italy/, /italy-university-admissions/

## P11. Student Stories: Delhi to Italy (publish Wed 10 Feb 2027)

| Field | Value |
| --- | --- |
| URL | /student-stories/ |
| Title tag | Student Stories: Delhi to Italy \| Italy Education Consultants |
| Meta description | Real stories from Delhi students now studying in Italy: their universities, cities, scholarships and visa journeys with Italy Education Consultants. |
| Primary keyword | italy education consultants reviews |
| Secondary keywords | study in italy success stories, indian students in italy experience |

This page is built from **real students only**. The copy below is the frame; each story is filled in from the student's own words, with written consent. Never invent a story, quote, name or photo. Use the video testimonials collected in Week 8 from students already in Italy. To reach 1,000+ words, publish at least **6 stories** of about 120–150 words each.

**H1: Student Stories: From Delhi to Italy**

Subheading: Real students, real universities, in their own words.

Buttons: **Start your own story** · **Call 087963 71248**

**Intro**

Every year, students walk into our Rajouri Garden office with a marksheet, a dream course and a lot of questions. A few months later, they're in Bologna, Padua, Milan or Turin. Here are some of their journeys: the universities they chose, the scholarships they won and what the visa process was really like. Every story is shared with the student's permission.

**H2: Featured video stories**

Embed 2–3 YouTube videos from the Week 8 testimonial drive, each with a one-line caption: *[Name], [Course], [University], [City], intake [year]*. Upload the same videos to the Google Business Profile (Photos → Video).

**H2: Our students' journeys**

Repeat this card for each student:

**H3: [First name] — [Course], [University], [City]**

- Photo: the student in Italy, or at our office on departure day (with consent)
- **From:** [Delhi neighbourhood / city] · **Background:** [Class 12 board / bachelor's degree] · **Intake:** [year]
- **Challenge:** [one or two sentences in the student's words: e.g. no IELTS, a late DoV, a DSU documents question]
- **What we did:** [one or two sentences: shortlist, DoV/CIMEA, DSU file, visa check]
- **Outcome:** [admitted to X; DSU awarded Y / visa approved on date] [VERIFY with records]
- **In their words:** "[a direct quote from the student, unedited apart from spelling]"

**Mid-page CTA box:** *Your story could start with a free profile check at Rajouri Garden.* Button: **Start your own story**

**H2: At a glance** (only numbers you can prove)

| What | Number |
| --- | --- |
| Students guided to Italy | [ADD verified] |
| Italian universities our students attend | [ADD verified] |
| DSU scholarships won | [ADD verified] |
| Google rating | ★[live from profile] ([count] reviews) |

**H2: What students say on Google**

Embed the Google reviews widget for **this listing only**. Do not copy review text into the page as your own content, and do not add self-made review star schema (Google ignores and may penalise self-serving review markup).

**H2: Share your story**

Already studying in Italy with us? We'd love to hear from you. Send us a 30–60 second video on WhatsApp: your name, course, city, and one thing that surprised you about Italy.

**H2: Frequently asked questions**

**Q: Are these real students?** A: Yes. Every story is from a student who studied with Italy Education Consultants and gave written permission to share it.

**Q: Can I speak to a current student in Italy?** A: Often yes. Ask us, and we'll try to connect you with a student at your target university.

**Q: Which Italian universities do your students attend?** A: [ADD list of verified universities.]

**Final CTA section**

H2: **Start your journey to Italy** Text: Book a free profile check at Italy Education Consultants, Rajouri Garden, and take the first step your seniors took. Buttons: **Start your own story** · **Call 087963 71248** + enquiry form

**Consent checklist before publishing each story:** a signed photo and quote release, the student is happy with the final text, no passport or visa document images, no exact personal addresses.

Internal links: /italy-university-admissions/, /dsu-scholarship-italy/, the homepage "Student stories" cards

## P12. Medicine in Italy in English (publish Wed 17 Feb 2027)

| Field | Value |
| --- | --- |
| URL | /medicine-in-italy/ |
| Title tag | Medicine in Italy in English: Admission Guide |
| Meta description | Study medicine in Italy in English: the IMAT, eligibility for Indian students, non-EU seats, fees, NEET and NMC rules, and how the 2025 reform affects you. |
| Primary keyword | medicine in italy in english |
| Secondary keywords | mbbs in italy for indian students, imat italy, study medicine in italy |

**H1: Medicine in Italy in English: Admission Guide for Indian Students**

Subheading: A 6-year European medical degree at public-university fees, through one exam: the IMAT.

Buttons: **Check my medicine eligibility** · **Call 087963 71248**

**Intro**

Italy is one of the few European countries where you can study **Medicine and Surgery in English at public universities**, with fees linked to family income and DSU scholarships available. Admission is competitive and runs through a single national exam, the **IMAT** (International Medical Admissions Test). This guide explains how it works for Indian students, what the 2025 reform changed and what it didn't, and what you must know about practising in India afterwards.

**H2: The degree**

- **Medicine and Surgery (LM-41):** a 6-year single-cycle degree, 360 ECTS, including clinical rotations
- Also through the IMAT: **Dentistry (LM-46)** and, since 2025, **Veterinary Medicine (LM-42)** taught in English
- Offered in English at several public universities [ADD current list, e.g. Milan, Pavia, Padua, Bologna, Rome, Naples, Turin, Bari, Messina, Florence; VERIFY]

**H2: The IMAT and the 2025 reform**

In 2025 Italy replaced the entrance test for **Italian-taught** medicine with an open first "filter semester" (*semestre filtro*). That reform **does not apply to English-taught courses**: for 2026/27 the IMAT remained the admission route for Medicine, Dentistry and Veterinary Medicine in English. Check each year's ministerial decree for test dates, seats and rules [VERIFY for 2027/28].

**H3: How the IMAT works**

- A single national multiple-choice test, usually held in September, with test centres in Italy and abroad [VERIFY for 2027: dates and whether a centre in India is offered]
- Topics: biology, chemistry, physics and mathematics, plus reasoning and general knowledge
- You rank your preferred universities, and seats are allocated by score
- **Non-EU seats are reserved separately** from EU seats, and you compete within your category

**H3: Private universities**

Some private Italian universities run their own English-taught medicine admissions and tests, at higher fees [VERIFY].

**H2: Eligibility for Indian students**

- Class 12 with Physics, Chemistry and Biology (and English)
- Meet your target universities' entry requirements (the IMAT plus university requirements)
- **NEET:** if you plan to practise in India, you must qualify NEET-UG before studying medicine abroad and meet the National Medical Commission's (NMC) foreign medical graduate rules on course length, internship and licensing. Check the current NMC regulations before choosing [VERIFY].
- Universitaly pre-enrolment and a study visa, like other courses

**Mid-page CTA box:** *Planning IMAT 2027? Book a free session to check your eligibility, NEET status and university preferences.* Button: **Check my medicine eligibility**

**H2: Costs**

Public universities charge income-based fees (ISEE parificato), so many medical students pay far less than at private medical colleges. DSU scholarships can cover fees, a grant and housing. See Cost of Studying in Italy and the DSU guide.

**H2: Timeline for the 2027 intake** [VERIFY with the 2027 IMAT decree]

| When | Step |
| --- | --- |
| Now – summer 2027 | IMAT preparation; NEET-UG (if you plan to practise in India) |
| Spring – summer 2027 | IMAT decree published; IMAT registration; Universitaly pre-enrolment for medicine |
| September 2027 | IMAT test |
| Autumn 2027 | Rankings; seat allocation; enrolment; visa and arrival |

**H2: Is medicine in Italy right for you?**

- **Yes, if:** you're strong in science, comfortable with a competitive entrance exam, and want a European degree with lower fees.
- **Think carefully if:** you need certainty of a seat this year (IMAT competition is high) or you haven't checked the NMC rules for practising in India.
- **Backup:** many IMAT candidates also apply to related English-taught degrees (biotechnology, pharmacy, biomedical sciences) [VERIFY availability].

**H2: How Italy Education Consultants helps**

IMAT strategy and university ranking, NEET/NMC checks, Universitaly pre-enrolment for medicine, DSU scholarship, visa and arrival, plus a backup shortlist in related fields.

**H2: Frequently asked questions**

**Q: Can I study MBBS in Italy in English?** A: Yes. Several public universities teach Medicine and Surgery in English. Admission is through the IMAT.

**Q: Did the 2025 reform remove the IMAT?** A: No. The filter-semester reform applies to Italian-taught medicine. English-taught medicine still uses the IMAT.

**Q: Is NEET required to study medicine in Italy?** A: Italian universities don't require it for admission, but you need NEET-UG and must meet NMC rules if you want to practise in India.

**Q: How long is medicine in Italy?** A: Six years (360 ECTS), including clinical training.

**Q: Are there separate seats for Indian students?** A: Non-EU students compete for seats reserved for non-EU applicants, separately from EU candidates.

**Final CTA section**

H2: **Plan your IMAT and medicine in Italy** Text: Talk to Italy Education Consultants in Rajouri Garden about IMAT, NEET rules, universities and costs, free. Buttons: **Check my medicine eligibility** · **Call 087963 71248** + enquiry form

Internal links: /study-in-italy-after-12th/, /dsu-scholarship-italy/, /universitaly-pre-enrolment/, /cost-of-studying-in-italy/

## P13. Part-time Work Rules for Students in Italy (publish Wed 24 Feb 2027)

| Field | Value |
| --- | --- |
| URL | /part-time-work-in-italy/ |
| Title tag | Part-time Work Rules for Students in Italy |
| Meta description | Can international students work in Italy? Hours allowed on a study permit, common student jobs, typical pay, taxes, internships and what it means for your budget. |
| Primary keyword | part time work in italy for students |
| Secondary keywords | can international students work in italy, student jobs in italy, work hours study permit italy |

**H1: Part-time Work Rules for Students in Italy**

Subheading: What a study permit allows, what jobs students find, and how much it really helps.

Buttons: **Ask a counsellor** · **Call 087963 71248**

**Intro**

"Can I work while studying in Italy?" is a question we hear from almost every student and parent. Yes: international students with a valid study residence permit can usually work part-time, within limits set by Italian law. But part-time work should help with expenses, not fund your whole stay. Italy Education Consultants explains the rules, so you plan your budget realistically before you fly.

**H2: How many hours can students work?** [VERIFY current law]

- Students holding a *permesso di soggiorno per studio* can generally work up to **20 hours a week**, with an annual cap of about **1,040 hours**.
- You need a valid residence permit (or the receipt of your application) and a codice fiscale.
- The employer must register you with a regular contract. Avoid informal "cash" work, which can put your permit at risk.

**H2: Common student jobs**

| Job | Italian needed? | Notes |
| --- | --- | --- |
| University jobs (*collaborazioni studentesche*: library, help desks) | Basic to good | Paid by the university; apply through university calls [VERIFY] |
| Tutoring and English teaching | Low | English is an advantage |
| Hospitality: cafes, restaurants, hotels | Basic to good | Busiest in tourist cities |
| Delivery and logistics | Low to basic | Flexible hours |
| Retail and customer service | Good | Easier once you reach A2–B1 Italian |
| Internships (*tirocinio*) | Depends | Often part of your degree and credited; some are paid |

**H2: How much can you earn?**

Part-time pay varies by city, sector and contract. Many student jobs pay roughly **€7–€10 an hour** before tax [VERIFY current market rates]. Even at full permitted hours, earnings cover part of your monthly costs, not tuition plus living costs together. Use this when you read our cost guide.

**Mid-page CTA box:** *Want a realistic budget that includes part-time income? We'll build one for your city.* Button: **Ask a counsellor**

**H2: Does Italian help you find work?**

Yes, a lot. Your degree may be fully in English, but most customer-facing jobs need at least basic Italian. Start at A1 before you fly and aim for A2–B1 in your first year. Ask us for free beginner resources.

**H2: Internships during your degree (tirocinio)**

Many Italian degrees include or allow a **tirocinio**, a credited internship with a company or lab. It adds real work experience to your CV and often leads to contacts for after graduation. Your university's career office lists opportunities.

**H2: Taxes and contracts**

- You get a **codice fiscale** (tax code), which every employer needs.
- Income from a regular contract is taxed under Italian rules, and a low annual income may fall below the taxable threshold [VERIFY].
- Keep your payslips (*buste paga*): they support your permit renewal and DSU applications.

**H2: Rules that protect your permit and scholarship**

- Stay within the hours your permit allows.
- Keep studying: permit renewal and the DSU scholarship depend on earning credits.
- If you have the DSU scholarship, check whether your income from work affects your eligibility in the next year [VERIFY per region].

**H2: After graduation**

Graduates can usually apply to convert their study permit to look for work or take up a job in Italy, subject to current rules [VERIFY]. Internships and part-time experience during your degree make this much easier.

**H2: How Italy Education Consultants helps**

We explain work rules for your permit, plan your budget with realistic part-time income, point you to university job calls and internships, and help you start learning Italian before departure.

**H2: Frequently asked questions**

**Q: Can international students work in Italy?** A: Yes. With a valid study residence permit, students can usually work part-time within legal limits.

**Q: How many hours can I work on a student permit in Italy?** A: Generally up to 20 hours a week, with an annual cap of about 1,040 hours. Check current rules before you start a job.

**Q: Can I work without speaking Italian?** A: Some jobs, such as tutoring, delivery and some university jobs, need little Italian, but basic Italian opens far more options.

**Q: Can part-time work pay my fees?** A: It helps with living costs, but it shouldn't be your plan for fees or rent. Plan funding through savings, scholarships or a loan.

**Q: Can I work full-time in the holidays?** A: The permitted hours apply across the year. Ask us how the annual cap works for your case.

**Final CTA section**

H2: **Plan your Italy budget the realistic way** Text: Talk to Italy Education Consultants in Rajouri Garden about costs, scholarships and part-time work, before you fly. Buttons: **Ask a counsellor** · **Call 087963 71248** + enquiry form

Internal links: /cost-of-studying-in-italy/, /dsu-scholarship-italy/, /education-loan-for-italy/

---

# SCHEDULE, QA AND WHAT NEVER TO DO

### 5.3 Website schedule (from the 12-week action calendar)

| Week | Dates | Website / SEO task | Owner |
| --- | --- | --- | --- |
| W1 | 23–29 Nov 2026 | C1–C5: fix www SSL or redirect, canonical, verify Search Console and GA4, GBP link with UTM | Web developer |
| W2 | 30 Nov – 6 Dec | C7: homepage H1 and hero; **publish P1 (2 Dec)** | Web developer |
| W3 | 7–13 Dec | **Publish P2 (9 Dec)**; C9–C11: same NAP and phone in footer, contact page and schema | Web developer |
| W4 | 14–20 Dec | **Publish P3 (16 Dec)**; citations on Justdial, Sulekha, Shiksha, Yellow Pages, Bing Places, Apple Business Connect, Facebook, LinkedIn with the exact same NAP; C6: UTM on bio links | SEO / marketing |
| W5 | 21–27 Dec | **Publish P4 (23 Dec) and P5 (30 Dec)** | Web developer |
| W6 | 28 Dec – 3 Jan 2027 | Search Console: confirm www/non-www resolved; submit sitemap | SEO |
| W7 | 4–10 Jan | **Publish P6 (6 Jan)**; link it from the homepage | Web developer |
| W8 | 11–17 Jan | **Publish P7 (13 Jan)**; ask partner universities and loan partners to list you and link | SEO / owner |
| W9 | 18–24 Jan | **Publish P8 (20 Jan)** | Web developer |
| W10 | 25–31 Jan | **Publish P9 (27 Jan)**; local PR press note on the arrival session | Web / marketing |
| W11 | 1–7 Feb | **Publish P10 (3 Feb)**; Search Console: expand pages ranked 8–20 | Web / SEO |
| W12 | 8–14 Feb | **Publish P11 (10 Feb)**; refresh homepage with new numbers | Web developer |
| After W12 | 15–28 Feb | **Publish P12 (17 Feb) and P13 (24 Feb)** | Web developer |

Web targets by 28 Feb 2027: top 5 web position for "italy education consultants in delhi" (now #9) and top 10 for "study in italy consultants in delhi" (not in the top 9 now), measured by Search Console average position. A 30-minute review every Monday at 10 am.

### 5.4 QA checklist before each page goes live

- [ ] URL, title tag, meta description and H1 exactly as in this brief
- [ ] 1,000+ words, passes a plagiarism check, no text copied from sister brands
- [ ] Every [VERIFY] checked against an official source; every [ADD] filled or removed
- [ ] FAQPage and BreadcrumbList schema pass Google's Rich Results Test
- [ ] Hero buttons, mid-page CTA and final form work on mobile; form submission tracked in GA4
- [ ] Phone shown as 087963 71248 only; NAP identical to Google
- [ ] Internal links added both ways; page in menu, footer and sitemap
- [ ] At least one real photo with alt text; mobile PageSpeed 80+
- [ ] Indexing requested in Search Console

### 5.5 Also from the plan: what never to do on the website

- Never add keywords to the business name (e.g. "Best Italy Education Consultants Delhi").
- Never share phone, website, Instagram or reviews with IE Study Abroad or Italy Study Consultants.
- Never copy page text from the Italy Study Consultants plan or website.
- Never use stock photos alone, or images with phone numbers or URLs inside them.
- Fix the postcode once, carefully, and don't keep changing name, address or category.

---

## PHASE PROMPTS (paste one at a time into Claude Code)

**Phase 1**
```
Read IEC_WEBSITE_BRIEF.md fully, especially section 0. Inspect this repo and summarise the stack, routing, layout files and deployment target. Then do Phase 1 (technical fixes from section 1: C1–C6, plus OWNER_ACTIONS.md for anything that must be done in hosting/Google dashboards). Build, preview, and report what changed and what is blocked.
```

**Phase 2**
```
Continue with IEC_WEBSITE_BRIEF.md Phase 2: corrections C7–C12 and everything in section 2 (homepage hero/H1, trust bar, services, guides, student stories, FAQ, office map, enquiry form; header menu 2.2; footer 2.3; contact page 2.4; LocalBusiness schema 2.5). Keep [VERIFY]/[ADD] placeholders and add them to PLACEHOLDERS_TODO.md. Build, preview on mobile, and report.
```

**Phase 3**
```
Continue with IEC_WEBSITE_BRIEF.md Phase 3: create one reusable guide-page template following section 4, then build pages P1–P5 with their exact URL, title tag, meta description, H1, full body, FAQ (with FAQPage JSON-LD), CTAs and internal links. Add them to the menu, footer and sitemap. Build, preview, and report.
```

**Phase 4**
```
Continue with IEC_WEBSITE_BRIEF.md Phase 4: build pages P6–P10 with the same template and rules. Add the homepage link to /dsu-scholarship-italy/ (Guides section). Build, preview, and report.
```

**Phase 5**
```
Continue with IEC_WEBSITE_BRIEF.md Phase 5: build P11–P13, then do an internal-link pass so every page follows the link map in section 3, run through the QA checklist in section 5.4 for every page, update sitemap.xml, and give me the final list from PLACEHOLDERS_TODO.md and OWNER_ACTIONS.md.
```
