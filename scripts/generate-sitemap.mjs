/**
 * Generates public/sitemap.xml from the ROUTES list in src/data/site.js.
 *
 * Runs automatically on `npm run build` (see the "prebuild" script), so the
 * sitemap can never fall out of step with the pages that actually exist.
 * Writing into public/ means the dev server serves it too, and the file is
 * committed so it can be reviewed in a diff.
 *
 * To add a page: add it to ROUTES in src/data/site.js. Nothing else.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ROUTES, SITE_ORIGIN } from '../src/data/site.js';

const outFile = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'sitemap.xml');

// Date only — Google ignores the time component and it keeps diffs quiet.
const lastmod = new Date().toISOString().slice(0, 10);

const urls = ROUTES.map(
  ({ path, priority }) =>
    `  <url>\n` +
    `    <loc>${SITE_ORIGIN}${path}</loc>\n` +
    `    <lastmod>${lastmod}</lastmod>\n` +
    `    <priority>${priority}</priority>\n` +
    `  </url>`
).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!--
  GENERATED FILE — do not edit by hand.
  Source: src/data/site.js (ROUTES)   Generator: scripts/generate-sitemap.mjs
-->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

writeFileSync(outFile, xml, 'utf8');
console.log(`sitemap.xml — ${ROUTES.length} URLs on ${SITE_ORIGIN}`);
