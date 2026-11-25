/**
 * ---------------------------------------------------------------------------
 * PREPARE THE BRAND LOGO
 * ---------------------------------------------------------------------------
 * Source: /brand/logo-source.jpg — the lockup from the Google Business Profile.
 *
 * The source is a JPEG on a flat white background, which cannot be dropped
 * straight into the site: the header sits over photography and the footer is
 * dark forest green, so a white rectangle would be visible on both. This
 * script keys the white out to real transparency and writes the pieces the
 * site actually uses.
 *
 * WHY THE SERVICES STRIP IS CROPPED OFF
 * The source carries a second line reading
 * "IMMIGRATION | STUDY ABROAD | PTE | IELTS | FOREX". This website is an
 * Italy-only education consultancy: it offers none of those services on any
 * page, and an earlier content pass removed exactly this kind of claim. The
 * line is also illegible below about 300px wide, which is every place a logo
 * appears. Only the emblem and the name are used.
 *
 * DE-MATTING
 * A plain threshold leaves a white halo around antialiased edges, which shows
 * up badly on the dark footer. Each edge pixel is un-matted instead: knowing
 * it is `a` parts ink over `1-a` parts white, the original ink colour is
 * recovered as (c - (1-a)*255) / a. Without this the mark looks like it has
 * been cut out with scissors.
 *
 * Re-run with:  node scripts/prepare-logo.mjs
 * ---------------------------------------------------------------------------
 */
import sharp from 'sharp';
import fs from 'node:fs';

const SRC = 'brand/logo-source.jpg';
const OUT = 'public/images';

/** Ink bands measured off the source (720x720), as [left, top, right, bottom]. */
const EMBLEM = [26, 124, 696, 404];
/** Emblem + "ITALY EDUCATION CONSULTANTS". Stops above the services strip. */
const LOCKUP = [14, 124, 716, 462];

/** Below this distance from white a pixel is background; above it, solid ink. */
const CLEAR = 18;
const SOLID = 46;

if (!fs.existsSync(SRC)) throw new Error(`Missing source logo: ${SRC}`);

/** Key white to transparent and un-matte the edges. */
async function keyWhite(box) {
  const [l, t, r, b] = box;
  const { data, info } = await sharp(SRC)
    .extract({ left: l, top: t, width: r - l, height: b - t })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  for (let i = 0; i < data.length; i += channels) {
    const r0 = data[i];
    const g0 = data[i + 1];
    const b0 = data[i + 2];
    // Distance from white, taken on the darkest channel so a saturated but
    // light colour (the cyan in the wings) still counts as ink.
    const d = 255 - Math.min(r0, g0, b0);

    let a;
    if (d <= CLEAR) a = 0;
    else if (d >= SOLID) a = 1;
    else a = (d - CLEAR) / (SOLID - CLEAR);

    data[i + 3] = Math.round(a * 255);
    if (a > 0 && a < 1) {
      // Recover the ink colour from the white-matted pixel.
      data[i] = Math.max(0, Math.min(255, Math.round((r0 - (1 - a) * 255) / a)));
      data[i + 1] = Math.max(0, Math.min(255, Math.round((g0 - (1 - a) * 255) / a)));
      data[i + 2] = Math.max(0, Math.min(255, Math.round((b0 - (1 - a) * 255) / a)));
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png();
}

fs.mkdirSync(OUT, { recursive: true });

/** The full lockup, for anywhere with room for the name as artwork. */
await (await keyWhite(LOCKUP))
  .resize({ width: 900 })
  .png({ palette: true, quality: 92, compressionLevel: 9 })
  .toFile(`${OUT}/logo-iec.png`);

/** The emblem on its own. This is what the header and footer use, beside the
 *  site's own typography, so the name stays live text at every size and
 *  recolours itself for the dark footer. */
await (await keyWhite(EMBLEM))
  .resize({ width: 320 })
  .png({ palette: true, quality: 92, compressionLevel: 9 })
  .toFile(`${OUT}/logo-iec-mark.png`);

/** Favicons. Padded to a square so the wings are not cropped at 16px. */
for (const size of [32, 180, 512]) {
  const inner = Math.round(size * 0.92);
  await (await keyWhite(EMBLEM))
    .resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: Math.ceil((size - inner) / 2),
      bottom: Math.floor((size - inner) / 2),
      left: Math.ceil((size - inner) / 2),
      right: Math.floor((size - inner) / 2),
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .toFile(`${OUT}/favicon-${size}.png`);
}

for (const f of ['logo-iec.png', 'logo-iec-mark.png', 'favicon-32.png', 'favicon-180.png', 'favicon-512.png']) {
  console.log(`${f.padEnd(22)} ${Math.round(fs.statSync(`${OUT}/${f}`).size / 1024)}KB`);
}
