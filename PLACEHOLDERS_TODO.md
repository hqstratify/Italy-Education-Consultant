# Placeholders and unverified content

Everything in the codebase that is a placeholder, unverified, or waiting on a
decision from the owner. Each row says where it is and what is needed.

Keep this file up to date as pages P1–P13 are built. Nothing on this list
should still be open when the site is considered finished.

Last updated: 19 November 2026 (end of Phase 1)

---

## A. Blocking — must be resolved before the next phase

| # | Where | Currently | What is needed |
| --- | --- | --- | --- |
| A1 | `src/data/site.js` → `ADDRESS_LINES`, `MAP_EMBED_URL`; `index.html` schema `postalCode` | `110027` | **[VERIFY postcode]** Google's listing says **110015**. Check a utility bill or rent agreement and use one value everywhere — site, schema and Google. Change it only once (correction C10). |
| A2 | `src/data/site.js` → `INSTAGRAM_URL`, `INSTAGRAM_HANDLE`; `index.html` schema `sameAs` | `@iestudyitaly` | **[VERIFY]** This handle belongs to another brand and must be removed (correction C12). Confirm this business's own handle — the plan suggests `@italyeducationconsultants`. |
| A3 | `src/data/site.js` → `PHONE_NUMBERS` | Three numbers: 82874 40841, 78387 37649, 87963 71248 | **[VERIFY]** The brief says 087963 71248 is the only public number (correction C9). Confirm whether the other two come off the site entirely. |
| A4 | `src/data/site.js` → `PHONE_DISPLAY` | `+91 87963 71248` | The brief's display format is `087963 71248`, matching Google. Confirm which format to show. The `tel:+918796371248` link is already correct. |
| A5 | `src/data/site.js` → `STATS` (shown in `TrustBar.jsx`, `Achievements.jsx`, `Hero.jsx`) | 11K+ students · 50+ universities · 10 years · 99% visa success | **[ADD proof or remove]** Correction C15: show only numbers provable from records. The "verify before publication" footnotes were removed at the owner's request, so these now read as plain fact. |
| A6 | `src/data/site.js` → `HOURS` | Mon–Sat, 10:00 AM – 7:00 PM | **[VERIFY]** Must match the Google Business Profile exactly. |
| A7 | Hosting | unknown | **[ADD]** No deploy config was in the repository. Needed to activate the right C1 redirect — see `deploy/README.md`. |

## B. Content placeholders already in the code

| # | Where | Currently | What is needed |
| --- | --- | --- | --- |
| B1 | `public/analytics.js` | `G-XXXXXXXXXX` | **[ADD]** Real GA4 Measurement ID (OWNER_ACTIONS action 4). |
| B2 | `index.html` → `og:image` | `/og-image.jpg` | **[ADD]** The file does not exist. Needs a 1200×630 social sharing image. |
| B3 | `index.html` schema → `image` | not set | **[ADD]** Real photo of the Rajouri Garden office, as `/images/office-rajouri-garden.jpg`. |
| B4 | `src/pages/ContactPage.jsx` → `submitEnquiry()` | throws | **[ADD]** No form endpoint. A valid submission currently shows the error state, which points the visitor at the phone number — deliberate, so no one is told their message was delivered when it was not. |
| B5 | `src/components/LeadForm.jsx` → `handleSubmit` | client-side only | **[ADD]** Same: the home-page profile-assessment form has no destination. |
| B6 | `src/data/site.js` → `TESTIMONIALS` | 6 placeholder names and quotes | **[VERIFY]** Not real reviews. Replace with verified Google reviews, with the students' written consent. |
| B7 | `src/data/site.js` → `GOOGLE_REVIEWS_URL` | the Maps short link | **[VERIFY]** Should point to the reviews tab of the listing. |
| B8 | `public/images/` (7 photos) | Wikimedia CC BY-SA | **[ADD]** Stock architecture photos, not the business's own. Correction rules require at least one real photo per page. Attribution is currently required and published at `/image-credits.html`; replacing them with the business's own photography removes that obligation. |
| B9 | `src/data/site.js` → `EMAIL_*` | removed on request | No public email address is published. Confirm this is still intended. |

## C. Corrections not yet started (later phases)

| # | Correction | Phase | Note |
| --- | --- | --- | --- |
| C1 | C7 — homepage H1 → "Italy Education Consultants in Delhi" | 2 | Current H1 is "Study in Italy With Specialists Who Know the Process." and moves to the subheading. |
| C2 | C9–C12 — one phone, one NAP, correct postcode, own Instagram | 2 | Blocked on A1–A4. |
| C3 | C13 — the 13 new pages P1–P13 | 3–5 | Not started. |
| C4 | C14 — brand separation check | 5 | No shared contact details were found in the code during Phase 1. A plagiarism check still needs running on the written content. |
| C5 | C15 — unprovable statistics | 2 | Blocked on A5. |

## D. Notes recorded during Phase 1

- **C13 (one-page site):** confirmed. The site currently has 5 routes — home,
  contact and 3 legal pages. The 13 content pages are Phases 3–5.
- **C14 (brand separation):** a search of the codebase found no phone number,
  email, WhatsApp link, Instagram handle or review widget belonging to
  IE Study Abroad / Immigration Experts or Italy Study Consultants, **except**
  the `@iestudyitaly` Instagram link recorded as A2. No text was copied from
  those sites — all page copy was written for this project.
- **C15 (statistics):** the four figures in A5 appear in three places — the
  hero floating cards, the trust bar under the hero, and the achievements
  section. If they cannot be proved, all three need changing together.
