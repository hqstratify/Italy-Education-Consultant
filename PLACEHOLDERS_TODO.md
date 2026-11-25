# Placeholders and unverified content

Everything in the codebase that is a placeholder, unverified, or waiting on a
decision from the owner. Each row says where it is and what is needed.

Keep this file up to date as pages P1–P13 are built. Nothing on this list
should still be open when the site is considered finished.

Last updated: 19 November 2026 (end of Phase 5 — all phases complete)

---

## A. Blocking — must be resolved before the next phase

| # | Where | Currently | What is needed |
| --- | --- | --- | --- |
| A6 | `src/data/site.js` → `HOURS` | Mon–Sat, 10:00 AM – 7:00 PM | **[VERIFY]** Must match the Google Business Profile exactly. |
| A7 | Hosting | unknown | **[ADD]** No deploy config was in the repository. Needed to activate the right C1 redirect — see `deploy/README.md`. |
| A8 | `src/data/images.js` → `heroPrimary` | stock Italian architecture | **[ADD]** A real photo of the team at the Rajouri Garden office (brief 2.1 A). Alt text: "Italy Education Consultants team at the Rajouri Garden office, New Delhi". The stock photo was kept rather than blanked, so the hero still looks finished until the real one arrives. |
| A9 | `src/data/site.js` → `GOOGLE_RATING` | `null` | **[VERIFY]** Brief 2.1 A wants "★5.0 Google rating" in the hero eyebrow, and 2.1 B a live review widget in the trust bar. Left null because inventing a rating would be a fabricated review claim. Set it to `{ stars: '5.0', count: 37 }` and both the eyebrow and the trust-bar badge appear automatically. Refresh monthly. |
| A10 | `src/data/site.js` → `PARTNER_UNIVERSITIES` | `[]` | **[ADD]** Brief 2.1 B wants partner university logos or names — only universities you hold a real agreement or working relationship with. The strip is hidden while the array is empty. |
| A11 | `src/data/site.js` → `HOW_TO_REACH` | `null` | **[ADD]** Brief 2.4 wants a "How to reach us" line on the contact page: nearest Metro station and a landmark. The block is hidden while null. |
| A12 | `index.html` schema → `sameAs` | Instagram + Google Maps only | **[ADD]** Brief 2.5 also lists YouTube, Facebook and the `maps.google.com/?cid=` link. Add each profile URL once confirmed. |
| A13 | Homepage student reviews (brief 2.1 E) | **RESOLVED 25 Nov 2026** | Replaced with 5 real reviews read off the Google Business Profile. Brief 2.1 E also wants a photo per student and a link to `/student-stories/`; neither exists yet, so the section shows the Google reviews only. |

## A-RESOLVED. Answered by the owner on 19 November 2026

| # | Question | Answer given | Applied |
| --- | --- | --- | --- |
| A1 | Postcode 110015 or 110027? | **110015** | ✅ `ADDRESS_LINES`, `ADDRESS_ONE_LINE`, `POSTAL_CODE`, `MAP_EMBED_URL`, schema `postalCode`. The site now matches Google. **Do not change again.** |
| A2 | Which Instagram account? | **@iestudyitaly** — confirmed as this business's own | ✅ Kept. Correction C12 had assumed it belonged to another brand; the owner says it does not. See note D4. |
| A3 | Is 087963 71248 the only number? | **Yes, the only number** | ✅ The other two lines removed site-wide. `PHONE_NUMBERS` deleted; one number now comes from `PHONE_DISPLAY`/`PHONE_HREF`. |
| A4 | Which display format? | **087963 71248** | ✅ Matches Google. `tel:+918796371248` unchanged. |
| A5 | Are the four statistics provable? | **Yes, proved from records** | ✅ Kept as they are. See note D5 — keep the evidence on file. |

## B. Content placeholders already in the code

| # | Where | Currently | What is needed |
| --- | --- | --- | --- |
| B1 | `public/analytics.js` | `G-XXXXXXXXXX` | **[ADD]** Real GA4 Measurement ID (OWNER_ACTIONS action 4). |
| B2 | `index.html` → `og:image` | `/og-image.jpg` | **[ADD]** The file does not exist. Needs a 1200×630 social sharing image. |
| B3 | `index.html` schema → `image` | not set | **[ADD]** Real photo of the Rajouri Garden office, as `/images/office-rajouri-garden.jpg`. |
| B4 | `src/pages/ContactPage.jsx` → `submitEnquiry()` | throws | **[ADD]** No form endpoint. A valid submission currently shows the error state, which points the visitor at the phone number — deliberate, so no one is told their message was delivered when it was not. |
| B5 | `src/components/LeadForm.jsx` → `handleSubmit` | client-side only | **[ADD]** Same: the home-page profile-assessment form has no destination. |
| B6 | `src/data/site.js` → `TESTIMONIALS` | **RESOLVED 25 Nov 2026** | The 6 placeholder names and quotes are gone. Now 5 verbatim Google reviews (5.0 from 43). Google shows a signed-out visitor only 5, so that is the ceiling without the owner exporting them from the GBP dashboard. |
| B7 | `src/data/site.js` → `GOOGLE_REVIEWS_URL` | the Maps short link | **[VERIFY]** Should point to the reviews tab of the listing. |
| B8 | `public/images/` (7 photos) | Wikimedia CC BY-SA | **[ADD]** Stock architecture photos, not the business's own. Correction rules require at least one real photo per page. Attribution is currently required and published at `/image-credits.html`; replacing them with the business's own photography removes that obligation. |
| B9 | `src/data/site.js` → `EMAIL_*` | removed on request | No public email address is published. Confirm this is still intended. |

## C. Corrections not yet started (later phases)

| # | Correction | Phase | Note |
| --- | --- | --- | --- |
| C1 | C7 — homepage H1 → "Italy Education Consultants in Delhi" | — | ✅ **Done** 19 Nov 2026. The old H1 is now the subheading. One H1 on the page. |
| C2 | C9–C11 — one phone, one NAP, correct postcode | — | ✅ **Done** 19 Nov 2026. |
| C3 | C12 — Instagram | — | ✅ **Closed** 19 Nov 2026: owner confirmed `@iestudyitaly` is theirs. |
| C4 | C13 — the 13 new pages P1–P13 | 3–5 | Not started. |
| C5 | C14 — brand separation check | 5 | No shared contact details in the code. A plagiarism check still needs running on the written content. |
| C6 | C15 — unprovable statistics | — | ✅ **Closed** 19 Nov 2026: owner confirms all four are provable from records. |
| C7 | Section 2 — homepage layout, trust bar, services grid, header menu, office section, GA4 `generate_lead` | — | ✅ **Done** 19 Nov 2026, except the items listed in table A above. |

## E. How the 13 pages get linked (Phases 3–5)

`CONTENT_PAGES` in `src/data/site.js` is the single registry for P1–P13. Each
entry has a `published` flag, currently `false` for all thirteen.

While a page is unpublished it is **not** linked from the menu, the footer or
the homepage, and is **not** in `sitemap.xml` — so the site never ships a dead
link or sends Google to a 404. The homepage service cards still describe all
six services (they are real services), but a card only becomes clickable once
its page exists.

To publish a page: build it, then set `published: true`. The header dropdown,
footer quick links, homepage service card, guide list and sitemap all pick it
up with no other edit.

## D. Notes recorded during Phase 1

- **C13 (one-page site):** confirmed. The site currently has 5 routes — home,
  contact and 3 legal pages. The 13 content pages are Phases 3–5.
- **C14 (brand separation):** a search of the codebase found no phone number,
  email, WhatsApp link, Instagram handle or review widget belonging to
  IE Study Abroad / Immigration Experts or Italy Study Consultants, **except**
  the `@iestudyitaly` Instagram link recorded as A2. No text was copied from
  those sites — all page copy was written for this project.
- **C15 (statistics):** the four figures appear in three places — the hero
  floating cards, the trust bar under the hero, and the achievements section.
  All come from `STATS` in `site.js`, so they change together.
- **D4 (Instagram, @iestudyitaly):** the brief's correction C12 assumed this
  handle belonged to a different brand, and C14 warns against sharing an
  Instagram account with IE Study Abroad / Immigration Experts. The owner
  confirmed on 19 Nov 2026 that the account is their own, so it stays. Worth a
  second look only if the account is ever also used by another business — a
  shared social account is the kind of signal Google uses to associate two
  listings, which is what C14 is guarding against.
- **D5 (statistics evidence):** the owner confirms 11K+ students, 50+
  university connections, 10 years and 99% visa success are provable from
  records. Keep that evidence on file. These now appear as plain claims with
  no qualifier, so they should be reviewed each time they are refreshed
  (the brief schedules a refresh in week 12).

---

## F. Guide pages P1–P5 (added in Phase 3)

Every `[VERIFY]` below is a factual claim taken from the brief that must be
checked against the official source before the page is promoted — MUR /
Universitaly, the Italian Embassy or VFS, the university, or the regional DSU
body (brief section 4, rule 12). They are left visible in the page text on
purpose, so nothing unverified can slip out looking confirmed.

Update the "Last updated" date in each page's `meta` when you verify.

| Page | Claim to verify | Where |
| --- | --- | --- |
| P1 | Public tuition set by family income (ISEE) | "Why study in Italy" → per university |
| P1 | Post-study residence permit conversion rules | "Why study in Italy" → current rules |
| P1 | Application fees "free to around €100" | FAQ |
| P1 | Entry requirements / foundation year | "Bachelor's degrees" → per university |
| P1 | Application window dates (Nov–Apr) | Admission calendar → per university |
| P1 | **[ADD]** Google rating in "Why students choose us" | Shares `GOOGLE_RATING` (A9) |
| P2 | Tuition bands (€0–€2,500 / €2,500–€4,500 / €6,000–€20,000+) | Tuition table |
| P2 | Regional tax and stamp duty €150–€200 | Tuition table caption |
| P2 | Application and entrance-test fees | "Application and test fees" |
| P2 | Rent and monthly budget by city | Cost-of-living table |
| P2 | Student transport pass €20–€40 | Monthly budget list |
| P2 | **€10,179.85 per year** visa funds figure | Visa funds note — check the current circular |
| P2 | One-time costs table | All rows |
| P2 | Sample yearly budget totals | Sample budget table |
| P3 | Visa issue deadlines (30 Nov 2026 / 31 Oct 2027) | Key deadlines table |
| P3 | The whole checklist against the current VFS India list | "The checklist" |
| P3 | €10,179.85 funds rule and that cash is not accepted | Financial documents |
| P3 | Bank statement period required by your consulate | Financial documents |
| P3 | Health insurance cover of at least €30,000 | Insurance |
| P3 | Which consular jurisdiction applies | "Booking the VFS appointment" |
| P3 | Current visa processing times | "How long does the visa take?" |
| P4 | Current DoV application procedure at the embassy | DoV vs CIMEA table |
| P4 | Typical processing times for DoV and CIMEA | DoV vs CIMEA table |
| P4 | 4–8 week total timeline | "How long does it take?" |
| P5 | Which English alternatives each university accepts | Alternatives table |
| P5 | Whether consulates interview applicants on English | "What about the student visa?" |
| P5 | B2 Italian requirement and accepted certificates | "What if the course is taught in Italian?" |

### Also outstanding on these pages

- **Real photos.** Section 4 rule 8 asks for at least one real photo per page
  (office, counsellor or students). All five currently reuse the licensed
  stock architecture images from `src/data/images.js`. Same root cause as A8.
- **Plagiarism check.** Section 4 rule 1 and correction C14 require running
  each page through a plagiarism check before publishing. Not done — this
  needs an external tool (Copyscape or Siteliner).
- **P5 meta description is 169 characters**, over the 150–160 the brief asks
  for in section 4 rule 3. It is the exact text supplied in the brief, so it
  was used verbatim rather than rewritten; Google will truncate it at around
  160. Shorten it if you would rather control where it cuts.

## G. Guide pages P6–P10 (added in Phase 4)

Same rule as section F: every `[VERIFY]` is a factual claim from the brief
that must be checked against the official source before promoting the page.

| Page | Claim to verify | Where |
| --- | --- | --- |
| P6 | What DSU covers, per region | "What does the DSU scholarship cover?" |
| P6 | Regional body names (ER.GO, EDISU, DiSCo and the rest) | Regional bodies table |
| P6 | ISEE limits around €25,000–€27,000 | Economic requirements — current bando |
| P6 | ISPE limits around €50,000–€60,000 | Economic requirements — current bando |
| P6 | The exact document list | "Documents from India" — each bando differs |
| P7 | Lender terms for all three loan types | Loan types table |
| P7 | Interest-subsidy schemes for eligible income groups | Loan types table |
| P7 | €10,179.85 visa funds figure | "How much funding do you need?" |
| P7 | Format of loan documents your consulate accepts | "Loan and the Italy student visa" |
| P7 | Section 80E deduction, 8-year limit | "Repayment and tax benefit" — confirm with a tax adviser |
| P7 | Margin money, moratorium interest, fees, prepayment, forex | "Comparing two loan offers" — per lender |
| P7 | **[ADD]** Loan partner names | "How Italy Education Consultants helps" — only once agreements exist |
| P8 | Class 12 access to university / foundation-year cases | Eligibility — per university and current MUR circular |
| P8 | Application window dates for 2027 | Timeline table |
| P8 | **[ADD]** 6–10 real course examples with links | Fields table caption |
| P9 | Post-study permit conversion rules | "Why a master's in Italy?" |
| P9 | GRE/GMAT requirements | Eligibility — per course |
| P9 | University merit scholarships and fee waivers | "Costs and scholarships" — per university |
| P9 | Application round dates and scholarship priority | Timeline table |
| P9 | Whether credit shortfalls can be admitted "with debt" | "How credit mapping actually works" |
| P9 | **[ADD]** Real course examples with links | Fields table caption |
| P10 | Private universities using their own procedure | "Who needs Universitaly pre-enrolment?" |
| P10 | 2027/28 Universitaly deadlines per university | "Deadlines" |
| P10 | Visa issue deadlines (30 Nov 2026 / 31 Oct 2027) | "Deadlines" |

### Still outstanding on P6–P10

Same two items as P1–P5: **no real photos** (all reuse the licensed stock
architecture images) and **no plagiarism check** — both need action outside
the codebase.

## H. Guide pages P11–P13 (added in Phase 5)

### P11 Student Stories — BUILT BUT NOT PUBLISHED ⚠️

This is the one page that cannot be finished from code. The brief is explicit:
*"This page is built from real students only… Never invent a story, quote,
name or photo."* No consented stories have been supplied, so:

- `STUDENT_STORIES` in `src/data/site.js` is an **empty array**.
- P11 is `published: false`, so it is not in the menu, the footer or
  `sitemap.xml`, and its shell carries `noindex, follow`.
- The page is reachable at `/student-stories/` for review, and renders a
  short honest note instead of stories.
- At 544 words it does **not** meet the 1,000-word rule — the brief expects
  that to be met by six real stories of 120–150 words each.

**To publish it:** add six or more entries to `STUDENT_STORIES`, set
`published: true` on P11 in `CONTENT_PAGES`, and change `robots` in
`student-stories/index.html` to `index, follow`. Everything else — menu,
footer, sitemap, the homepage Student Stories link — follows automatically.

**Consent checklist before adding each story** (from the brief): a signed
photo and quote release, the student has approved the final text, no passport
or visa document images, no exact home addresses.

| # | What is needed | Where |
| --- | --- | --- |
| H1 | 6+ real student stories with written consent | `STUDENT_STORIES` |
| H2 | **[ADD]** 2–3 video testimonials from the Week 8 drive | `STUDENT_VIDEOS` |
| H3 | **[ADD]** Verified figures: students guided, universities attended, DSU scholarships won | `STORY_STATS` |
| H4 | **[ADD]** Google reviews widget for this listing only | P11 "What students say on Google" |
| H5 | **[VERIFY]** List of universities our students attend | P11 FAQ answer |

No `Review` or `AggregateRating` schema was added anywhere, per the brief.

### P12 Medicine / P13 Part-time work — published

| Page | Claim to verify | Where |
| --- | --- | --- |
| P12 | English-taught medicine university list | "The degree" — **[ADD]** current list |
| P12 | Whether IMAT remains the route for 2027/28 | "The IMAT and the 2025 reform" |
| P12 | 2027 IMAT dates and whether a test centre in India is offered | "How the IMAT works" |
| P12 | Private university medicine admissions and fees | "Private universities" |
| P12 | Current NMC foreign medical graduate rules | "Eligibility for Indian students" |
| P12 | 2027 IMAT decree timeline | Timeline table |
| P12 | Availability of related backup degrees | "Is medicine in Italy right for you?" |
| P13 | 20 hours a week / 1,040 hour annual cap | "How many hours can students work?" |
| P13 | University job calls (collaborazioni studentesche) | Jobs table |
| P13 | €7–€10 an hour market rate | "How much can you earn?" |
| P13 | Taxable income threshold | "Taxes and contracts" |
| P13 | Whether work income affects DSU eligibility | "Rules that protect your permit" — per region |
| P13 | Post-study permit conversion rules | "After graduation" |

---

# FINAL SUMMARY — what is left across the whole site

## Blocking before launch

| # | Item | Why it blocks |
| --- | --- | --- |
| 1 | **Fix the www certificate, then the redirect** | Google currently sends visitors to a security warning. Code side is done; see OWNER_ACTIONS action 1. Needs the host name from you. |
| 2 | **Connect the enquiry forms** | Both the homepage form and the contact form validate correctly but send nowhere. With WhatsApp and email removed, no written enquiry can reach you. |
| 3 | **Verify the facts marked [VERIFY]** | ~60 claims across the 12 published guides, catalogued in sections F, G and H. The money and deadline figures matter most. |
| 4 | **Run a plagiarism check** | Brief rule 1 and correction C14. Needs Copyscape or Siteliner. |

## Should be done before launch

| # | Item |
| --- | --- |
| 5 | Real photographs — the office, counsellors, students. All 13 pages currently reuse licensed CC BY-SA stock architecture, which also forces the `/image-credits.html` attribution link in the footer. |
| 6 | Confirm opening hours against the Google Business Profile (`HOURS`). |
| 7 | Google rating (`GOOGLE_RATING`) — unlocks the hero eyebrow, trust-bar badge and P11 stats together. |
| 8 | `og-image.jpg` (1200×630) — referenced but does not exist. |
| 9 | Partner universities (`PARTNER_UNIVERSITIES`) — only real agreements. |
| 10 | "How to reach us" metro + landmark line (`HOW_TO_REACH`). |
| 11 | Replace the placeholder testimonials on the homepage (`TESTIMONIALS`). |
| 12 | Extra `sameAs` profiles — YouTube, Facebook, Google `?cid=`. |
| 13 | Loan partner names on P7, and real course examples on P8/P9. |

## Known deviations from the brief

| Item | Status |
| --- | --- |
| P5 meta description is 169 characters (brief asks 150–160) | The brief's own supplied text, used verbatim. Trim if you want to control where Google cuts it. |
| P11 under 1,000 words and unpublished | Correct per the brief — it cannot be filled without real students. |
| Homepage keeps a single H1 and the brief's title tag | As required by C7/C8. |

---

## I. Imagery update (19 November 2026)

Each guide page now has its own photograph, assigned in `GUIDE_IMAGES` in
`src/data/images.js` and keyed by page id. Three new photographs were added
(Palazzo Poggi in Bologna, La Sapienza in Rome, a palazzo in Siena), taking
the set to **10 photographs across 13 guide pages**.

**Three pages still share an image with another page** — P11 with P4,
P12 with P9, P13 with P10. Wikimedia rate-limited further downloads during
the build (HTTP 429), so three more could not be fetched. Two ways to close
this:

1. Supply the business's own photographs. This is what brief rule 8 requires
   anyway, and it also removes the CC BY-SA attribution obligation and the
   `/image-credits.html` footer link entirely.
2. Ask the developer to retry the downloads later, when the rate limit has
   cleared. Only three files and three lines in `GUIDE_IMAGES` are involved.

All ten photographs are optimised (1.7 MB total) and credited in
`public/images/CREDITS.md` and on `/image-credits.html`.
