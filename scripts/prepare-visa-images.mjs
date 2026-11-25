/**
 * ---------------------------------------------------------------------------
 * PREPARE THE VISA IMAGES FOR PUBLICATION
 * ---------------------------------------------------------------------------
 * Source: /VISA IMAGE (kept out of the build; originals are never touched).
 * Output: /public/images/visas/visa-01.jpg … visa-12.jpg
 *
 * These are real students' immigration documents, so three things happen here
 * before anything reaches the web root:
 *
 *   1. NAMES ARE COVERED. The supplied scans mask the surname on most images,
 *      but every one of them still showed a given name in clear text, and
 *      28.jpg showed the full name twice. A flat fill is used rather than a
 *      blur: blurred text can often be recovered, a filled rectangle cannot.
 *
 *   2. FACES ARE PIXELATED. Some scans arrived with a soft blur that still
 *      left the person recognisable, and a few (24, 31 and Vrinda) were barely
 *      obscured at all. Each photograph is reduced to a handful of blocks,
 *      which is not reversible.
 *
 *   3. FILENAMES ARE NEUTRALISED. Two source files were named after the
 *      student. Outputs are numbered, so no name appears in a public URL.
 *
 * Every source image is 1080x650, so the boxes below are absolute pixels in
 * that space. They are deliberately generous: over-covering costs nothing,
 * under-covering publishes someone's identity.
 *
 * Re-run with:  node scripts/prepare-visa-images.mjs
 * ---------------------------------------------------------------------------
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'VISA IMAGE';
const OUT = 'public/images/visas';

/** Output width. Cards render ~380px wide, so this is a 2x asset. */
const WIDTH = 760;

/** The soft grey the existing redaction blocks already use. */
const FILL = { r: 198, g: 196, b: 191 };

/**
 * [file, nameBoxes[], photoBox]
 * Boxes are [left, top, right, bottom] in the 1080x650 source space.
 */
const PLAN = [
  ['23.jpg', [[460, 240, 800, 288]], [98, 132, 358, 448]],
  ['24.jpg', [[408, 220, 742, 268]], [80, 126, 304, 442]],
  ['25.jpg', [[422, 253, 728, 302]], [95, 136, 318, 440]],
  ['26.jpg', [[412, 244, 744, 292]], [86, 130, 314, 430]],
  ['27.jpg', [[426, 243, 774, 292]], [116, 136, 354, 424]],
  // 28: surname AND given name both unmasked, running the full width.
  ['28.jpg', [[420, 231, 1004, 278]], [90, 130, 324, 434]],
  ['29.jpg', [[422, 252, 768, 302]], [80, 155, 330, 458]],
  // 30: the whole sticker sits lower in the frame than the others.
  ['30.jpg', [[436, 317, 830, 368]], [70, 220, 294, 534]],
  ['31.jpg', [[462, 250, 905, 300]], [130, 136, 380, 434]],
  // Lakshita: plus the passport booklet number printed vertically in red.
  ['Lakshita visa.jpg.jpeg', [[430, 242, 846, 296], [328, 134, 366, 404]], [110, 160, 344, 420]],
  ['Vrinda.jpg.jpeg', [[396, 237, 776, 290]], [56, 140, 280, 430]],
  // WhatsApp scan: issued in BANGALORE, not New Delhi. The supplied mask
  // covered the surname but left the given name fully legible to the right of
  // it, so the whole "surname, name" line is covered in one box. The box stops
  // clear of the "RILASCIATO A / BANGALORE" line above, which is not personal.
  ['WhatsApp Image 2026-11-25 at 2.25.59 PM.jpeg', [[420, 237, 990, 282]], [52, 125, 322, 426]],
];

fs.mkdirSync(OUT, { recursive: true });

let n = 0;
for (const [file, nameBoxes, photoBox] of PLAN) {
  const src = path.join(SRC, file);
  if (!fs.existsSync(src)) throw new Error(`Missing source image: ${src}`);

  const base = sharp(src);
  const { width, height } = await base.metadata();
  if (width !== 1080 || height !== 650) {
    throw new Error(`${file} is ${width}x${height}; the boxes assume 1080x650.`);
  }

  const composites = [];

  // --- Face: reduce to blocks, then scale back up. Not recoverable. ---
  // Two separate pipelines: sharp keeps only the last resize() in a chain, so
  // downscale-then-upscale in one pass would silently do nothing at all.
  const [pl, pt, pr, pb] = photoBox;
  const pw = pr - pl;
  const ph = pb - pt;
  const tiny = await sharp(src)
    .extract({ left: pl, top: pt, width: pw, height: ph })
    .resize(10, Math.max(1, Math.round((10 * ph) / pw)), { kernel: 'nearest', fit: 'fill' })
    .png()
    .toBuffer();
  const pixels = await sharp(tiny)
    .resize(pw, ph, { kernel: 'nearest', fit: 'fill' })
    .png()
    .toBuffer();
  composites.push({ input: pixels, left: pl, top: pt });

  // --- Names and document numbers: flat fill. ---
  for (const [l, t, r, b] of nameBoxes) {
    const box = await sharp({
      create: { width: r - l, height: b - t, channels: 3, background: FILL },
    })
      .png()
      .toBuffer();
    composites.push({ input: box, left: l, top: t });
  }

  n += 1;
  const out = path.join(OUT, `visa-${String(n).padStart(2, '0')}.jpg`);

  // Redact at full resolution FIRST, then resize in a second pipeline.
  // sharp applies resize before composite within a single pipeline whatever
  // order you call them in, which would place these 1080-space boxes onto an
  // already-shrunk image — covering the wrong part of the document.
  const redacted = await sharp(src).composite(composites).png().toBuffer();

  await sharp(redacted).resize(WIDTH).jpeg({ quality: 72, mozjpeg: true }).toFile(out);

  console.log(`${file.padEnd(24)} -> ${out}  ${Math.round(fs.statSync(out).size / 1024)}KB`);
}

console.log(`\n${n} images written to ${OUT}/`);
