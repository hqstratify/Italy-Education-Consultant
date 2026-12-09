/**
 * ---------------------------------------------------------------------------
 * prerender.mjs — render every page to real HTML at build time
 * ---------------------------------------------------------------------------
 * Runs after `vite build`, over the files in dist/. For each page it renders
 * the same React tree the browser would render and writes the result into
 * <div id="root">, so the served HTML is the whole page rather than an empty
 * container.
 *
 * WHY
 * Before this, a fetch of any page returned meta tags and nothing else: zero
 * body text, no <h1>, and the JSON-LD schema absent because React injects it
 * after mount. Googlebot runs JavaScript so search was unaffected, but no
 * social scraper does, and neither — on the evidence — does whatever Google
 * Business Profile uses to check a website.
 *
 * WHAT IT DOES NOT DO
 * This is prerendering, not hydration. The browser still boots React and
 * createRoot() replaces the container wholesale, exactly as before. Nothing
 * about the runtime behaviour changes, so there is no markup-mismatch class
 * of bug to worry about; the cost is that the page renders twice, which it
 * already did with the static fallback.
 *
 * SAFETY
 * A page that throws is left exactly as the build produced it — which still
 * carries the static fallback from inject-static-fallback.mjs — and the
 * failure is reported rather than swallowed. A broken page is never shipped
 * blank, and the build fails if EVERY page throws, which would mean the SSR
 * bundle itself is broken.
 * ---------------------------------------------------------------------------
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { renderToString } from 'react-dom/server';

const { PAGES } = await import('../.prerender/prerender-entry.js');

const names = Object.keys(PAGES);
let done = 0;
const failed = [];
let totalText = 0;

for (const shell of names) {
  const file = `dist/${shell}`;
  if (!existsSync(file)) {
    failed.push([shell, 'not in dist']);
    continue;
  }

  let markup;
  try {
    markup = renderToString(PAGES[shell]());
  } catch (err) {
    failed.push([shell, err.message]);
    continue;
  }

  const html = readFileSync(file, 'utf8');

  // The rendered markup contains nested </div>, so the container cannot be
  // matched with a regex. Locate it by position: from <div id="root"> to the
  // last </div> before </body>. Anchoring on </body> rather than on the
  // module script, because Vite hoists that script into <head> in the built
  // output — it is only below #root in the source shells.
  const open = html.indexOf('<div id="root">');
  const bodyEnd = html.indexOf('</body>', open);
  if (open === -1 || bodyEnd === -1) {
    failed.push([shell, 'unexpected shell shape']);
    continue;
  }
  const closeEnd = html.lastIndexOf('</div>', bodyEnd) + '</div>'.length;
  if (closeEnd <= open) {
    failed.push([shell, 'no closing div']);
    continue;
  }

  writeFileSync(
    file,
    html.slice(0, open) + `<div id="root">${markup}</div>` + html.slice(closeEnd)
  );

  totalText += markup.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
  done++;
}

console.log(
  `prerendered ${done}/${names.length} pages · ` +
    `${Math.round(totalText / Math.max(done, 1))} chars of text per page on average`
);

for (const [shell, why] of failed) console.log(`  !! ${shell}: ${why}`);

if (done === 0) {
  console.error('prerender: every page failed — not shipping a build with no content');
  process.exit(1);
}
