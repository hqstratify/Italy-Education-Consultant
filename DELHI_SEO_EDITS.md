# Delhi local-SEO edits to the existing site

Every "Current" string below is copied from the live site (21 Nov 2026), so it can be found
with a project-wide search. The homepage already targets "Italy Education Consultants in
Delhi" in the `<title>` and H1, so these edits **add supporting Delhi signals** rather than
repeating the same phrase. Keyword density stays low on purpose: each target phrase appears
once or twice in total.

| Keyword | Where it is placed |
|---|---|
| Italy Education Consultants in Delhi | Title, H1 (already there), Contact H2 |
| Italy Study Consultants in Delhi | Services intro, Delhi landing page title |
| Study in Italy Consultants in Delhi | FAQ answer ("Where is your office?") |
| Italy Student Visa Consultants in Delhi | Services card (Student visa) blurb, visa FAQ |
| Study Abroad Consultants in Delhi | About paragraph (as a contrast with general agencies) |
| Italy University Admission Consultants in Delhi | Services card (University admissions) blurb |
| Italy Education Consultancy in Delhi | Why Us H2 |
| Study in Italy from Delhi | Meta description, hero subheading, final CTA |

---

## 1. `index.html` (homepage `<head>`)

**Title.** Keep the current title: `Italy Education Consultants in Delhi | Study in Italy` (52 characters). It is already correct.

**Meta description**
- Current: `Planning to study in Italy from India? Get expert guidance for Italian university admissions, scholarships, applications and student visas from Italy Education Consultants in Delhi.`
- New: `Study in Italy from Delhi with Italy education consultants in Rajouri Garden: admissions, DSU scholarships and student visa guidance. Free profile check.`  *(153 characters)*

Update `og:description` to the same text.

**Structured data (`EducationalOrganization`)**
- Change `"areaServed": "Delhi NCR"` to a list. This describes **where students come from**, not office locations:
```json
"areaServed": [
  { "@type": "City", "name": "Delhi" },
  { "@type": "City", "name": "Noida" },
  { "@type": "City", "name": "Ghaziabad" },
  { "@type": "City", "name": "Meerut" },
  { "@type": "City", "name": "Agra" },
  { "@type": "City", "name": "Kanpur" },
  { "@type": "City", "name": "Lucknow" },
  { "@type": "City", "name": "Ayodhya (Faizabad)" },
  { "@type": "City", "name": "Prayagraj" },
  { "@type": "City", "name": "Varanasi" }
]
```
- Keep the single `PostalAddress` (Rajouri Garden). **Do not** add addresses for any other city.
- In the `BreadcrumbList`, there is no need to list the city pages. Each city page outputs its own breadcrumb.

## 2. Hero (`#top`)

- Eyebrow: keep `Rajouri Garden, New Delhi`.
- H1: keep `Italy Education Consultants in Delhi`.
- Subheading
  - Current: `Study in Italy with specialists who know the process: admissions, DSU scholarships, Declaration of Value and visa.`
  - New: `Study in Italy from Delhi with specialists who know the process: admissions, DSU scholarships, Declaration of Value and visa.`

## 3. About (`#about`)

- Keep the H2 `Italy Isn’t One of Our Destinations. It’s Our Specialization.` It is good brand copy.
- Third paragraph
  - Current: `Italy Education Consultants helps Indian students understand that complete journey and navigate it with a personalized strategy built around their academic profile, budget and career goals.`
  - New: `Unlike general study abroad consultants in Delhi, Italy Education Consultants works on one country. From our office in Rajouri Garden, we help students from Delhi NCR and across India understand that complete journey and navigate it with a personalized strategy built around their academic profile, budget and career goals.`

## 4. Services (`#services`)

- H2: keep `Our services for studying in Italy`.
- Intro
  - Current: `Studying in Italy is a sequence, not a single decision. Each service below picks up where the last one ends — admission, Declaration of Value, pre-enrolment, scholarship and visa — so you always know which stage you are in and what is due next.`
  - New: `Studying in Italy is a sequence, not a single decision. As Italy study consultants in Delhi, we run each stage in order — admission, Declaration of Value, pre-enrolment, scholarship and visa — so you always know which stage you are in and what is due next.`
- Service-card blurbs (`ROUTES` in `src/data/site.js`):
  - P1 `Course shortlist, applications and offer letters from Italian public universities` → `Italy university admission consultants in Delhi: shortlist, applications and offer letters`
  - P3 `Type D visa file prepared and checked line by line` → `Type D visa file prepared and checked line by line by our Delhi team`
- Six-service list (`#process` / service array): in `Italy Student Visa Guidance`, change the body to `Prepare your documentation and visa application carefully with Italy student visa consultants in Delhi.`

## 5. Scholarships (`#scholarships`)

- Second intro paragraph
  - Current: `We help you understand the opportunities relevant to your profile, their eligibility requirements, documentation and application process.`
  - New: `Our Delhi team helps you understand the opportunities relevant to your profile, their eligibility requirements, documentation and application process — and families can bring original documents to our Rajouri Garden office for checking.`

## 6. Why Choose Us (`#why-us`)

- H2
  - Current: `Specialist Guidance Makes a Difference.`
  - New: `Why Students Choose Our Italy Education Consultancy in Delhi`
- Replace the 9th card (`Support Beyond Admission`) with a new 9th card. Fold "support beyond admission" into the End-to-End card text, and keep the grid at 3×3:
  - `{ icon: "MapPin", title: "A Delhi Office You Can Visit", body: "Meet your counsellor in Rajouri Garden, or consult online from anywhere in India." }`
  - Change the End-to-End Support body to: `From your first shortlist to pre-departure and arrival in Italy.`

## 7. Student Success Stories (`#stories`)

- Keep the H2. **Do not** add cities to testimonial names or "meta" lines unless each student really is from that city and has agreed to it. Invented location details in reviews are misleading and risk a Google penalty.
- Optional line under the H2: `Students from Delhi and across India share how their Italy plans came together.`
- When the Student Stories page (P11) is published, add a real city to each story **only where it is true**.

## 8. FAQs (`#faq`) — in `src/data/site.js`, FAQ array

- Rewrite `Where is your office?`
  - Q: `Where is your Italy education consultancy in Delhi?`
  - A: `Italy Education Consultants is at Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi 110015, near Rajouri Garden metro station. As study in Italy consultants in Delhi, we are open Monday to Saturday, 10:00 AM to 7:00 PM. Call +91 8796371248 to book a free profile check, or just walk in with your marksheets.`
- Add two FAQs **before** `How do I start?`:
  - Q: `Do you guide students from outside Delhi?`
    A: `Yes. Our only office is in Rajouri Garden, New Delhi, and we guide students from across India online — including Noida, Ghaziabad, Meerut, Agra, Kanpur, Lucknow, Faizabad, Prayagraj and Varanasi. Students can visit the Delhi office at any stage.`
  - Q: `Where do Delhi students apply for the Italy student visa?`
    A: `Students resident in Delhi apply at the visa application centre that serves the Embassy of Italy in New Delhi. As Italy student visa consultants in Delhi, we review your complete file before the appointment.`

## 9. Contact (`#contact` section and `/contact/` page)

- Homepage contact H2
  - Current: `Visit our Rajouri Garden office`
  - New: `Visit Italy Education Consultants in Delhi`
- Add one line under the address: `Nearest metro: Rajouri Garden (Blue and Pink lines).`
- `/contact/` page `<title>`
  - Current: `Contact Us | Italy Education Consultants`
  - New: `Contact Italy Education Consultants, Rajouri Garden, Delhi`
- `/contact/` page meta description: `Visit or call Italy Education Consultants in Rajouri Garden, New Delhi — Monday to Saturday, 10 AM to 7 PM. Book a free study-in-Italy profile check.`

## 10. Final CTA and footer

- Final CTA text
  - Current: `Before choosing a university, understand what’s possible for your profile. Start with personalized guidance from a team focused on Italy.`
  - New: `Before choosing a university, understand what’s possible for your profile. Start your study in Italy plan from Delhi — at our Rajouri Garden office or online.`
- Footer blurb
  - Current: `Specialist guidance for Indian students planning to pursue higher education in Italy.`
  - New: `Italy education consultants in Delhi, guiding Indian students to universities in Italy.`
- Add a footer column **"Students we guide from"** that links to the 10 city pages (see `src/components/AreasWeServe.jsx`).
- Remove `group: "Locations"` routes from the footer "Services" column. That column currently lists **every** published route, so without this change the 10 city links would appear under Services.

## 11. Homepage "Areas we serve" block

Add `<AreasWeServe />` at the end of the Contact section, or directly above it. This gives the city pages a crawlable link from the homepage, which carries the most link equity on the site.

## 12. Image alt text

The current alt texts describe Italian university buildings accurately. **Don't add "Delhi" to them**, because a photo of Bologna is not in Delhi, and alt text stuffed with keywords hurts accessibility and can be treated as spam. Instead:
- Add a **real photo of the Rajouri Garden office** (exterior signage or the counselling room) to the Contact section. Use the alt text `Italy Education Consultants office in Rajouri Garden, New Delhi`. This is the most useful Delhi image signal you can add, and it can also go on the Google Business Profile.
- The map iframe title already reads `Map showing Italy Education Consultants, Rajouri Garden, New Delhi`. Keep it.
- If you add a team photo, use the alt text `Italy study consultants at our Delhi office reviewing a student’s application`.

## 13. Fix before you launch the city pages: live `[VERIFY]` markers

The published guide pages currently show **about 60 `[VERIFY …]` placeholders** to visitors, for example "Benefits vary by region [VERIFY per region]" on the DSU guide. Count per page: admissions 5, cost 8, visa checklist 7, Declaration of Value 4, without IELTS 3, DSU 5, education loan 6, after 12th 2, Master's 5, Universitaly 3, medicine 6, part-time work 6. The city pages link heavily to these guides, so verify and remove the markers first. Visible placeholders weaken trust for both students and Google's quality evaluation.
