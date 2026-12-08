/**
 * ---------------------------------------------------------------------------
 * inject-static-fallback.mjs — put real content in the served HTML
 * ---------------------------------------------------------------------------
 * WHY THIS EXISTS
 *
 * Every page is a React app mounted into <div id="root"></div>. Before this
 * script, a fetch of any page returned ~8.6 KB of meta tags and ZERO
 * characters of body text. Googlebot runs JavaScript so ordinary search was
 * unaffected, but anything that does not — and that is most automated
 * fetchers — saw a blank page.
 *
 * That is the most likely reason the Google Business Profile kept clearing
 * the website field with "Your website was updated by Google": its checker is
 * not Googlebot, and a blank page fails a liveness check that a 200 response
 * passes. Every other explanation was ruled out — 200 in under a second, zero
 * redirects, valid certificate, robots.txt allowing all, identical response
 * for a Googlebot user agent.
 *
 * WHAT IT DOES
 *
 * Writes a small block of REAL page content inside #root in each page shell.
 * React's createRoot() clears the container on its first render, so a visitor
 * with JavaScript sees it only as a brief first paint — which is better than
 * the blank screen that was there before, not worse.
 *
 * Nothing here is invented. The heading is the page's own heading, the text
 * is the page's own intro or its meta description, and the address, phone and
 * hours are the single published NAP. If the page changes, re-run this.
 *
 * IDEMPOTENT: the block is delimited by markers and replaced wholesale on
 * every run, so running it twice does not nest or duplicate anything.
 *
 * THIS IS A STOPGAP. The real fix is prerendering each page at build time, so
 * the served HTML is the whole page. That also puts the JSON-LD schema in the
 * HTML instead of injecting it after load, which no social scraper can see.
 * ---------------------------------------------------------------------------
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'fs';

import { BRANCHES } from '../src/data/branches.js';

const START = '<!-- static-fallback:start -->';
const END = '<!-- static-fallback:end -->';

const NAP = 'Third Floor, B-11, Frontside, Block B, Rajouri Garden, New Delhi 110015';
const PHONE = '+91 8796371248';
const HOURS = 'Monday–Saturday, 10:00 AM – 7:00 PM';

/** Inline styles only: index.css is imported by the JS bundle, so no
 *  stylesheet exists at the moment this markup is on screen. */
const S = {
  wrap: "max-width:52rem;margin:0 auto;padding:3.5rem 1.5rem;font-family:Georgia,'Times New Roman',serif;color:#12372A",
  h1: 'margin:0 0 1.25rem;font-size:2rem;line-height:1.15;font-weight:400',
  p: "margin:0 0 1rem;font:400 16px/1.65 system-ui,-apple-system,sans-serif;color:#3a3a38",
  meta: "margin:1.75rem 0 0;font:400 15px/1.7 system-ui,-apple-system,sans-serif;color:#3a3a38",
  nav: "margin:1rem 0 0;font:400 15px/1.8 system-ui,-apple-system,sans-serif",
  a: 'color:#B9583C',
};

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const pick = (html, re) => {
  const m = html.match(re);
  return m && m[1] !== undefined ? m[1].trim() : null;
};

/** Decode the handful of entities that appear in our own titles. */
const decode = (s) =>
  String(s ?? '')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, '’')
    .replace(/&quot;/g, '"');

const LINKS = [
  ['/', 'Home'],
  ['/italy-university-admissions/', 'University admissions'],
  ['/italy-student-visa-checklist/', 'Student visa'],
  ['/dsu-scholarship-italy/', 'Scholarships'],
  ['/locations/', 'All locations'],
  ['/contact/', 'Contact'],
];

/** The heading the page actually renders, where we can know it. */
function headingFor(dir, title) {
  const branch = BRANCHES.find((b) => dir === `italy-education-consultants-${b.slug}`);
  if (branch) return `Italy Education Consultants in ${branch.city}`;
  // The homepage's real rendered h1, not the brand name on its own.
  if (dir === '.') return 'Italy Education Consultants in Delhi';
  // Otherwise the <title>, minus the brand suffix it carries for search.
  return decode(title)
    .replace(/\s*[|–-]\s*Italy Education Consultants\s*$/i, '')
    .trim();
}

/** The page's own opening text. Locations have real intro copy; everything
 *  else uses its meta description, which is page-specific and human-written. */
function bodyFor(dir, description) {
  const branch = BRANCHES.find((b) => dir === `italy-education-consultants-${b.slug}`);
  if (branch && branch.intro?.length) return branch.intro;
  return description ? [decode(description)] : [];
}

function block(dir, title, description) {
  const h1 = headingFor(dir, title);
  const paras = bodyFor(dir, description)
    .map((t) => `        <p style="${S.p}">${esc(t)}</p>`)
    .join('\n');

  return [
    START,
    `      <div style="${S.wrap}">`,
    // No brand eyebrow above the heading: every heading already begins with
    // or contains the brand name, and repeating it made the extracted text
    // read as "Italy Education Consultants Italy Education Consultants
    // Italy Education Consultants in ...", which is the kind of repetitive
    // boilerplate an automated quality check reads badly.
    `        <h1 style="${S.h1}">${esc(h1)}</h1>`,
    paras,
    `        <p style="${S.meta}">${esc(NAP)}<br>`,
    `          <a href="tel:+918796371248" style="${S.a}">${esc(PHONE)}</a> · ${esc(HOURS)}</p>`,
    `        <p style="${S.nav}">`,
    LINKS.map(([href, label]) => `          <a href="${href}" style="${S.a}">${label}</a>`).join(
      ' ·\n'
    ),
    `        </p>`,
    `      </div>`,
    `      ${END}`,
  ]
    .filter(Boolean)
    .join('\n');
}

// Every page shell: the root index.html plus one per route folder.
const shells = ['index.html'];
for (const e of readdirSync('.')) {
  if (e.startsWith('.') || e === 'node_modules' || e === 'dist') continue;
  if (statSync(e).isDirectory() && existsSync(`${e}/index.html`)) shells.push(`${e}/index.html`);
}

let changed = 0;
for (const file of shells) {
  const dir = file === 'index.html' ? '.' : file.replace(/\/index\.html$/, '');
  let html = readFileSync(file, 'utf8');
  const before = html;

  const title = pick(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const description = pick(html, /name="description"[\s\S]{0,40}?content="([\s\S]*?)"/i);
  const markup = block(dir, title, description);

  // The fallback contains nested </div>, so the container cannot be matched
  // with a regex. Rebuild it by position: from <div id="root"> to the
  // <script type="module"> that follows it, which every shell has.
  const open = html.indexOf('<div id="root">');
  const script = html.indexOf('<script type="module"', open);
  if (open === -1 || script === -1) {
    console.log(`  !! skipped (unexpected shell shape): ${file}`);
    continue;
  }
  const closeEnd = html.lastIndexOf('</div>', script) + '</div>'.length;
  if (closeEnd <= open) {
    console.log(`  !! skipped (no closing div): ${file}`);
    continue;
  }

  html =
    html.slice(0, open) +
    `<div id="root">\n${markup}\n    </div>` +
    html.slice(closeEnd);

  if (html !== before) {
    writeFileSync(file, html);
    changed++;
  }
}

console.log(`static fallback injected into ${changed} of ${shells.length} page shells`);
