/**
 * ---------------------------------------------------------------------------
 * CONTACT PRIMITIVES
 * ---------------------------------------------------------------------------
 * The lowest-level data module: phone, hours and the Maps listing. It imports
 * nothing, which is the point.
 *
 * `branches.js` needs these values and `site.js` needs `branches.js`, so if
 * these lived in site.js the two would import each other. An ES module cycle
 * like that does not fail loudly — it throws a temporal-dead-zone
 * ReferenceError on whichever `const` is read first, which is a miserable bug
 * to track down. Keeping the shared primitives here makes the graph one-way:
 *
 *     contact.js  →  branches.js  →  site.js  →  components
 *
 * site.js re-exports everything below, so existing
 * `import { PHONE_DISPLAY } from '../data/site'` lines keep working.
 * ---------------------------------------------------------------------------
 */

/**
 * THE PUBLIC PHONE NUMBER — one number, everywhere (correction C9).
 *
 * Owner-confirmed 19 Nov 2026: this is the only public number. The two older
 * lines (82874 40841, 78387 37649) were removed from the site.
 *
 * Every phone link, Call button and schema field is built from these three
 * constants. Never hard-code a number anywhere else.
 */
export const PHONE_DISPLAY = '+91 8796371248';
export const PHONE_DIGITS = '918796371248';
export const PHONE_HREF = `tel:+${PHONE_DIGITS}`;

/** Live Google Business Profile / Maps listing. */
export const GOOGLE_BUSINESS_URL = 'https://maps.app.goo.gl/w7wQryRTsKEsRbgY6';

/** TO CONFIRM — business hours. Must match the Google Business Profile. */
export const HOURS = {
  days: 'Monday–Saturday',
  time: '10:00 AM – 7:00 PM',
};
