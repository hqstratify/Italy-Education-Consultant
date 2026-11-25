/**
 * ---------------------------------------------------------------------------
 * PREPARE THE STUDENT OFFER LETTERS FOR PUBLICATION
 * ---------------------------------------------------------------------------
 * Source: /Student Offer Letters (kept out of the build; originals untouched).
 * Output: /public/images/offers/offer-01.jpg … offer-10.jpg
 *
 * These are the business's own "Congratulations" graphics, so the student's
 * first name in the headline is deliberate and stays. What the designer did
 * NOT intend is the personal data that survives inside the screenshotted
 * letter underneath. Most of it was masked by hand before the graphic was
 * made, but the masking is inconsistent, and four leaks are covered here:
 *
 *   3.jpg   The headline is the first name only ("VRINDA"), but the letter
 *           body greets her by full name. 2.jpg shows the intended treatment
 *           ("Dear SAMEER XXX"), so the surname is masked to match. This one
 *           matters twice over: the same student appears in the visa marquee
 *           with her name redacted, and publishing it here would undo that.
 *   7.jpg   Place of birth in clear text. Date of birth and passport number
 *           were masked; birthplace was missed, and it is the same class of
 *           data.
 *   9.jpg   The student's personal Gmail address. The middle was smudged but
 *           the prefix and domain are legible, which is enough to guess.
 *  10.jpg   A single digit of the date of birth sits outside the mask.
 *
 * Boxes are [left, top, right, bottom] in the 1080x1350 source space and are
 * deliberately generous. Flat fill, not blur: blurred text can be recovered.
 *
 * NOT redacted, on purpose: full names that the headline already shows, and
 * named university staff, who are public academic contacts.
 *
 * Re-run with:  node scripts/prepare-offer-letters.mjs
 * ---------------------------------------------------------------------------
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'Student Offer Letters';
const OUT = 'public/images/offers';

/**
 * Two sizes per letter. The card is ~320px wide, so 760 is a 2x asset for the
 * row. The lightbox is where the letter is actually read, and 760 leaves the
 * body text soft, so it gets the full 1080 of the source. The large file is
 * only requested when someone opens a letter.
 */
const WIDTH = 760;
const WIDTH_FULL = 1080;

/** The light grey the graphics' own redaction blocks already use. */
const FILL = { r: 224, g: 223, b: 221 };

/** file -> boxes to cover. Files with no entry are published as supplied. */
const REDACTIONS = {
  '3.jpg': [[296, 686, 402, 720]], // "Dear VRINDA BHATEJA," -> surname only
  '7.jpg': [[290, 613, 552, 632]], // Place of birth
  '9.jpg': [[284, 473, 415, 492]], // To: <student gmail address>
  '10.jpg': [[838, 454, 862, 471]], // stray date-of-birth digit
};

/** Published in this order. */
const ORDER = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg'];

fs.mkdirSync(OUT, { recursive: true });

let n = 0;
for (const file of ORDER) {
  const src = path.join(SRC, file);
  if (!fs.existsSync(src)) throw new Error(`Missing source image: ${src}`);

  const { width, height } = await sharp(src).metadata();
  if (width !== 1080 || height !== 1350) {
    throw new Error(`${file} is ${width}x${height}; the boxes assume 1080x1350.`);
  }

  const composites = [];
  for (const [l, t, r, b] of REDACTIONS[file] ?? []) {
    const box = await sharp({
      create: { width: r - l, height: b - t, channels: 3, background: FILL },
    })
      .png()
      .toBuffer();
    composites.push({ input: box, left: l, top: t });
  }

  n += 1;
  const out = path.join(OUT, `offer-${String(n).padStart(2, '0')}.jpg`);

  // Redact at full resolution FIRST, then resize in a second pipeline: sharp
  // applies resize before composite within one pipeline whatever order the
  // calls are made in, which would land these 1080-space boxes on a shrunken
  // image and cover the wrong part of the letter.
  const redacted = composites.length
    ? await sharp(src).composite(composites).png().toBuffer()
    : await sharp(src).png().toBuffer();

  await sharp(redacted).resize(WIDTH).jpeg({ quality: 78, mozjpeg: true }).toFile(out);

  // Higher quality on the readable copy: JPEG artefacts around 8px type are
  // exactly what makes a scanned letter hard to read.
  const outFull = out.replace(/\.jpg$/, '-full.jpg');
  await sharp(redacted).resize(WIDTH_FULL).jpeg({ quality: 86, mozjpeg: true }).toFile(outFull);

  const marks = (REDACTIONS[file] ?? []).length;
  const kb = (f) => Math.round(fs.statSync(f).size / 1024);
  console.log(
    `${file.padEnd(8)} -> ${path.basename(out)} ${kb(out)}KB + ${path.basename(outFull)} ${kb(outFull)}KB${marks ? `  (${marks} redaction${marks > 1 ? 's' : ''})` : ''}`
  );
}

console.log(`\n${n} images written to ${OUT}/`);
