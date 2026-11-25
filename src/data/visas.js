/**
 * ---------------------------------------------------------------------------
 * VISA APPROVALS
 * ---------------------------------------------------------------------------
 * The scans shown in the marquee on the homepage.
 *
 * The files in /public/images/visas/ are REDACTED copies, produced by
 * `node scripts/prepare-visa-images.mjs` from the originals in /VISA IMAGE.
 * Never point this list at an original: every one of them shows a student's
 * given name in clear text, and some show a face or a passport number.
 *
 * The captions below carry only what is printed on the sticker and is not
 * personal: the visa type, the issuing post and the issue month. No names, no
 * universities, no exact dates of birth. If you add a new image, add it to
 * the PLAN in the script first, then add a row here.
 *
 * `issuedIn` is the "RILASCIATO A / ISSUED IN" field, which is NOT always
 * New Delhi — applicants are seen by the consular post covering their region.
 * Read it off the sticker; never assume.
 *
 * Alt text follows the same rule. It describes the document, not the person.
 */

/** Issue month taken from the "IL / LE ON" field on each sticker. */
export const VISA_APPROVALS = [
  { src: '/images/visas/visa-01.jpg', issuedIn: 'New Delhi', issued: 'November 2026' },
  { src: '/images/visas/visa-02.jpg', issuedIn: 'New Delhi', issued: 'November 2026' },
  { src: '/images/visas/visa-03.jpg', issuedIn: 'New Delhi', issued: 'November 2026' },
  { src: '/images/visas/visa-04.jpg', issuedIn: 'New Delhi', issued: 'August 2026' },
  { src: '/images/visas/visa-05.jpg', issuedIn: 'New Delhi', issued: 'October 2026' },
  { src: '/images/visas/visa-06.jpg', issuedIn: 'New Delhi', issued: 'October 2026' },
  { src: '/images/visas/visa-07.jpg', issuedIn: 'New Delhi', issued: 'September 2026' },
  { src: '/images/visas/visa-08.jpg', issuedIn: 'New Delhi', issued: 'August 2026' },
  { src: '/images/visas/visa-09.jpg', issuedIn: 'New Delhi', issued: 'August 2026' },
  { src: '/images/visas/visa-10.jpg', issuedIn: 'New Delhi', issued: 'November 2026' },
  { src: '/images/visas/visa-11.jpg', issuedIn: 'New Delhi', issued: 'November 2026' },
  { src: '/images/visas/visa-12.jpg', issuedIn: 'Bangalore', issued: 'November 2026' },
].map((v, i) => ({
  ...v,
  id: `visa-${i + 1}`,
  alt: `Italian Type D student visa issued in ${v.issuedIn}, ${v.issued}. Personal details are redacted.`,
}));
