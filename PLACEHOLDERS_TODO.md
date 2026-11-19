# Placeholders and unverified content

Everything in the codebase that is a placeholder, unverified, or waiting on a
decision from the owner. Each row says where it is and what is needed.

Keep this file up to date as pages P1–P13 are built. Nothing on this list
should still be open when the site is considered finished.

Last updated: 19 November 2026 (end of Phase 2)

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
| A13 | Homepage student stories (brief 2.1 E) | placeholder testimonials | **[VERIFY]** Brief 2.1 E wants 3 real students with photo, name, university and city, linking to `/student-stories/` — "Only real students who agreed in writing". Still the placeholder names from B6. |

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
| B6 | `src/data/site.js` → `TESTIMONIALS` | 6 placeholder names and quotes | **[VERIFY]** Not real reviews. Replace with verified Google reviews, with the students' written consent. |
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
