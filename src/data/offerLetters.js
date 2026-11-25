/**
 * ---------------------------------------------------------------------------
 * UNIVERSITY OFFER LETTERS
 * ---------------------------------------------------------------------------
 * The admission graphics shown in the marquee on the homepage.
 *
 * The files in /public/images/offers/ are REDACTED copies, produced by
 * `node scripts/prepare-offer-letters.mjs` from the originals in
 * /Student Offer Letters. Never point this list at an original: between them
 * the originals leak a surname, a birthplace, an email address and part of a
 * date of birth.
 *
 * NO NAMES IN THIS FILE, ON PURPOSE. The students' first names are printed on
 * the graphics themselves, which is the business's own design, but nothing
 * here puts a name into HTML, alt text, a caption or a filename where a search
 * engine could index it against the university and course.
 *
 * `course` and `university` are read off the letter itself, not off the red
 * caption the designer added, which disagrees with the letter on offer 05.
 *
 * Ten offers, fewer than ten students: several students hold more than one.
 * Nothing on the site may present this count as a number of students.
 *
 * ORDER IS DELIBERATE, AND IT IS A CIRCLE, NOT A LINE. The row loops, so slot
 * 10 sits next to slot 1 on screen; anything spaced out only from start to
 * end would still collide once per cycle. Three things are spread at once:
 *
 *   UNIVERSITY  Palermo is the only university appearing twice. Its two
 *               offers sit at slots 2 and 7, which is exactly half a turn
 *               apart: the furthest any pair can be in a ten-card loop, so
 *               one is always well off screen when the other is in view.
 *   STUDENT     Four offers belong to one student and three to another. No
 *               two neighbours share a student, the first and last included.
 *   LEVEL       Bachelor's and Master's alternate most of the way round, so
 *               the row does not read as a block of one then a block of the
 *               other.
 *
 * Keep all three in mind before reordering, and remember the wrap-around.
 * Bologna leads because it is the name a visitor is most likely to know.
 */
export const OFFER_LETTERS = [
  { src: '/images/offers/offer-06.jpg', university: 'Università di Bologna', course: "Master's in Molecular and Computational Biology" },
  { src: '/images/offers/offer-02.jpg', university: 'Università degli Studi di Palermo', course: "Bachelor's in Industrial and Information Engineering" },
  { src: '/images/offers/offer-04.jpg', university: 'University of Naples Federico II', course: "Master's in Medical Biotechnology" },
  { src: '/images/offers/offer-08.jpg', university: 'Università Politecnica delle Marche', course: "Bachelor's in Digital Economics and Business" },
  { src: '/images/offers/offer-07.jpg', university: 'Università degli Studi di Teramo', course: "Master's in Reproductive Biotechnologies" },
  { src: '/images/offers/offer-10.jpg', university: 'Università degli Studi di Messina', course: "Bachelor's in Political Science" },
  { src: '/images/offers/offer-03.jpg', university: 'Università degli Studi di Palermo', course: "Bachelor's in Industrial and Information Engineering" },
  { src: '/images/offers/offer-05.jpg', university: "Università degli Studi dell'Insubria", course: "Master's in Biomedical Sciences" },
  { src: '/images/offers/offer-09.jpg', university: 'Università di Cassino e del Lazio Meridionale', course: "Bachelor's in Economics and Business" },
  { src: '/images/offers/offer-01.jpg', university: 'Università di Catania', course: "Master's in Data Science" },
].map((o, i) => ({
  ...o,
  id: `offer-${i + 1}`,
  // The readable copy, fetched only when a letter is opened.
  full: o.src.replace(/\.jpg$/, '-full.jpg'),
  alt: `Admission offer from ${o.university} for the ${o.course}.`,
}));
