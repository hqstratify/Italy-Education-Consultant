# Owner actions — things that cannot be done from the website code

These are the Phase 1 items that live in your **hosting panel** or a **Google
dashboard**. The code side of each one is already done; what is listed here is
the part only you (or whoever holds the logins) can complete.

Work through them in order. Actions 1 and 2 are urgent: until they are done,
some people who find you on Google land on a security warning.

Last updated: 19 November 2026

---

## 1. Fix the www certificate / redirect — **URGENT** (correction C1)

**Problem:** `www.italyeducationconsultants.com` shows a certificate error.
Google lists the www address, so some visitors see a browser security warning
instead of your site and leave immediately.

**Decision already made in the code:** non-www
(`https://italyeducationconsultants.com`) is the single official version. Every
canonical tag, the sitemap and all schema now point there.

**What you need to do — both steps, in this order:**

1. **Issue a certificate that covers both names.** In cPanel this is
   *SSL/TLS Status* → tick both `italyeducationconsultants.com` and
   `www.italyeducationconsultants.com` → **Run AutoSSL**. On other hosts, look
   for "SSL", "HTTPS" or "Certificates" and reissue including the www name.
   *Both names must be on the certificate even though www will only redirect —
   the browser checks the certificate before the redirect can run.*
2. **Turn on the redirect.** If you are on cPanel or any Apache host, this is
   already in the code: the file `public/.htaccess` ships with the build and
   lands in your web root automatically. For Vercel, Netlify, Cloudflare or
   nginx, follow `deploy/README.md` — one file to copy, or one rule to add.

**Done when** all four of these open the site with no warning and end on
`https://italyeducationconsultants.com`:

- `http://italyeducationconsultants.com`
- `https://italyeducationconsultants.com`
- `http://www.italyeducationconsultants.com`
- `https://www.italyeducationconsultants.com`

**⚠️ Tell the developer which host the site is on.** The repository contained
no deployment configuration, so the correct redirect file could not be
activated with certainty. The Apache version is live by default because it is
harmless on other hosts, but if you are on Vercel/Netlify/Cloudflare it does
nothing and one of the files in `deploy/` must be copied into place.

---

## 2. Google Search Console (correction C4)

1. Go to <https://search.google.com/search-console> and sign in with the
   business Google account (the same one that owns the Business Profile).
2. Click **Add property** → choose **Domain** (the left-hand option, not URL
   prefix). Enter `italyeducationconsultants.com`.
   *A Domain property covers www, non-www, http and https together, which is
   exactly what you want while the www problem is being fixed.*
3. Google shows a **TXT record**. Add it in your domain registrar's DNS panel
   (GoDaddy, BigRock, Hostinger, Cloudflare — wherever the domain is managed),
   then click **Verify**. DNS changes can take 15 minutes to a few hours.
4. Once verified, open **Sitemaps** in the left menu and submit:
   `sitemap.xml`
   The status must read **Success**. If it says "Couldn't fetch", wait for the
   new site version to be deployed first.

> A verification meta tag is already in the code on every page
> (`google-site-verification`), which verifies the **URL-prefix** property. The
> DNS method above is still recommended because it covers www and non-www in
> one property, as the plan requires.

**Done when** the property shows data and the sitemap status is "Success".

---

## 3. Confirm www/non-www in Search Console (week 6: 28 Dec – 3 Jan)

Once the redirect from action 1 has been live for a few weeks:

1. Search Console → **Pages** (under Indexing).
2. Check that indexed URLs are the non-www ones, and that any www URLs are
   reported as "Page with redirect" — that is the correct, healthy result.
3. If www URLs are still indexed after about a month, tell the developer.

---

## 4. Install Google Analytics 4 (correction C4)

The tracking code is already on every page. It is switched off until you add
your ID, so nothing is being collected right now.

1. Go to <https://analytics.google.com> → **Admin** → **Create** → **Property**.
   Name it `Italy Education Consultants`, set the time zone to **(GMT+05:30)
   India** and the currency to **Indian Rupee**.
2. Create a **Web** data stream for `https://italyeducationconsultants.com`.
3. Copy the **Measurement ID**. It looks like `G-ABC1234567`.
4. Open the file `public/analytics.js` and replace the placeholder on this line:

   ```js
   var GA4_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // <-- OWNER: replace this line only
   ```

   Change only the text between the quotes. Save, rebuild and redeploy.
   *(If editing files is easier on the server, the same file is at
   `/analytics.js` in the uploaded site and can be edited there directly.)*
5. Open the live site, then check GA4 → **Reports** → **Realtime**. You should
   see yourself as one active user within about 30 seconds.

**Done when** Realtime shows traffic.

> Lead tracking (`generate_lead`) gets wired to the enquiry form in Phase 2.

---

## 5. Google Business Profile website link (correction C5)

Your Business Profile currently links to the site without tracking, and may use
the broken www address.

1. Go to <https://business.google.com> and open the Italy Education Consultants
   listing.
2. **Edit profile** → **Contact** → **Website**.
3. Replace the address with exactly this:

   ```
   https://italyeducationconsultants.com/?utm_source=gbp&utm_medium=organic&utm_campaign=profile
   ```

4. Save. It may take a few hours to show.

**Done when** GA4 → Reports → Acquisition → Traffic acquisition shows a source
called `gbp` after some profile clicks.

---

## 6. Add tracking to your social bio links (correction C6)

Use a different link in each bio so GA4 can tell you which platform actually
sends students. Copy these exactly:

| Where | Link to put in the bio |
| --- | --- |
| Instagram | `https://italyeducationconsultants.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| Facebook | `https://italyeducationconsultants.com/?utm_source=facebook&utm_medium=social&utm_campaign=bio` |
| YouTube | `https://italyeducationconsultants.com/?utm_source=youtube&utm_medium=social&utm_campaign=bio` |
| LinkedIn | `https://italyeducationconsultants.com/?utm_source=linkedin&utm_medium=social&utm_campaign=bio` |
| WhatsApp status / broadcast | `https://italyeducationconsultants.com/?utm_source=whatsapp&utm_medium=social&utm_campaign=bio` |

Rules: always lowercase, never add a UTM link to a link *inside your own site*,
and keep `utm_campaign=bio` for bios so profile traffic stays separate from
campaigns.

**Done when** each platform appears as its own source in GA4.

---

## 7. Decisions needed from you before Phase 2

Phase 2 changes the homepage, footer, contact page and schema. These answers are
needed first — the full list is in `PLACEHOLDERS_TODO.md`.

| # | Question | Why it matters |
| --- | --- | --- |
| 1 | **What is the correct postcode — 110015 or 110027?** Check a utility bill or the rent agreement. | Google says 110015, the website says 110027. They must match exactly, and it must only be changed **once**. |
| 2 | **Which Instagram account belongs to this business?** | The footer currently links to `@iestudyitaly`, which is a different brand and must be removed. |
| 3 | **Confirm the single public phone number: 087963 71248.** The site currently shows three. | Google shows one number. The other two must be removed or justified. |
| 4 | **Can you prove the figures 11K+ students, 50+ universities, 10 years and 99% visa success from records?** | Unprovable numbers must come off the site (correction C15). |
| 5 | **Exact opening hours, as shown on Google.** | They must match the Business Profile word for word. |
| 6 | **Which host is the website on?** | See action 1. |
| 7 | **A real photo of the team at the Rajouri Garden office.** | The plan requires a real photo, not stock, in the homepage hero. |

---

## Quick reference

| Item | Value |
| --- | --- |
| Canonical site address | `https://italyeducationconsultants.com` (no www) |
| Public phone | 087963 71248 → `tel:+918796371248` |
| Sitemap | `https://italyeducationconsultants.com/sitemap.xml` |
| GA4 ID location | `public/analytics.js` |
| Search Console verification | meta tag in every page `<head>`, plus DNS TXT for the Domain property |
