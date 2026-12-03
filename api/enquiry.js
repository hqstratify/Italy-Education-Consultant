/**
 * ---------------------------------------------------------------------------
 * POST /api/enquiry — delivers every enquiry form on the site
 * ---------------------------------------------------------------------------
 * A Vercel serverless function. Every form on the website posts here: the
 * homepage profile check, the contact page and all eighteen location pages.
 *
 * An enquiry can go to TWO destinations, and each one is optional:
 *
 *   1. Email, via Resend.
 *   2. A Google Sheet, via an Apps Script Web App (see GOOGLE_SHEET_SETUP.md).
 *
 * OWNER SETUP — environment variables in the Vercel project. Nothing is
 * hardcoded here, and no address, key or URL is published on the website.
 *
 *   Email:
 *     RESEND_API_KEY          from https://resend.com → API Keys
 *     ENQUIRY_TO_EMAIL        who the enquiry is sent to. One address, or
 *                             SEVERAL SEPARATED BY COMMAS — every address
 *                             gets its own copy, e.g.
 *                               a@example.com,b@example.com,c@example.com
 *                             They are sent as To, so each recipient can see
 *                             the others. That is intended: these are the
 *                             team's own addresses, not customers'.
 *     ENQUIRY_FROM_EMAIL      optional; defaults to onboarding@resend.dev,
 *                             which works immediately for testing. Switch to
 *                             an address on your own verified domain before
 *                             launch, or Gmail may put messages in spam.
 *
 *   NOTE ON MORE THAN ONE RECIPIENT: until a domain is verified in Resend,
 *   Resend delivers ONLY to the address the Resend account was opened with
 *   and silently drops the rest. Sending to a team therefore requires
 *   verifying a domain in Resend first and setting ENQUIRY_FROM_EMAIL to an
 *   address on it. Nothing in this file can work around that.
 *
 *   Google Sheet:
 *     GOOGLE_SHEET_WEBHOOK_URL   the Apps Script Web App /exec URL
 *     GOOGLE_SHEET_SECRET        must match SECRET in google-sheet/Code.gs
 *
 * HOW THE TWO DESTINATIONS INTERACT — this is the important part.
 * They are attempted together and judged separately. The enquiry counts as
 * delivered if AT LEAST ONE succeeds, so a Google outage cannot stop the
 * email arriving and a Resend outage cannot stop the row being written. The
 * visitor only sees the error state when BOTH fail, or when neither is
 * configured, so nobody is ever told their message was delivered when no
 * copy of it exists anywhere. A partial failure is logged for the owner but
 * not shown to the visitor, because from their side the enquiry did arrive.
 *
 * Not on Vercel? This file is ignored and the forms show the error state,
 * which points the visitor at the phone number. See OWNER_ACTIONS.md.
 * ---------------------------------------------------------------------------
 */

const FIELD_LIMITS = {
  name: 120,
  phone: 25,
  email: 160,
  city: 80,
  subject: 160,
  destination: 60,
  qualification: 60,
  course: 80,
  intake: 40,
  location: 60,
  formId: 60,
  message: 4000,
};

const LABEL = {
  name: 'Full name',
  phone: 'Phone',
  email: 'Email',
  city: 'City',
  subject: 'Subject',
  destination: 'Preferred destination',
  qualification: 'Qualification',
  course: 'Course interest',
  intake: 'Intake',
  location: 'Page / location',
  formId: 'Form',
  message: 'Message',
};

/** Neither destination may hang the function; a lead is not worth a timeout. */
const UPSTREAM_TIMEOUT_MS = 8000;

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/**
 * ENQUIRY_TO_EMAIL as a list. One address or several separated by commas;
 * blanks and stray spaces around them are dropped, so a trailing comma or a
 * value pasted across two lines does not produce an empty recipient that
 * Resend would reject for the whole batch. Duplicates are removed so nobody
 * receives the same lead twice.
 */
function recipients() {
  return [
    ...new Set(
      String(process.env.ENQUIRY_TO_EMAIL || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    ),
  ];
}

async function deliverEmail({ rows, name, where, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = recipients();
  const from =
    process.env.ENQUIRY_FROM_EMAIL || 'Italy Education Consultants <onboarding@resend.dev>';

  const text = rows.map(([k, v]) => `${LABEL[k] || k}: ${v}`).join('\n');
  const html =
    `<h2 style="font-family:system-ui,sans-serif">New enquiry</h2>` +
    `<table style="font-family:system-ui,sans-serif;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:4px 12px 4px 0;vertical-align:top;color:#555">${esc(
            LABEL[k] || k
          )}</td><td style="padding:4px 0"><strong>${esc(v).replace(/\n/g, '<br>')}</strong></td></tr>`
      )
      .join('') +
    `</table>`;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to,
      subject: `New enquiry — ${name} (${where})`,
      text,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });

  if (!r.ok) {
    const detail = await r.text().catch(() => '');
    throw new Error(`Resend ${r.status}: ${detail.slice(0, 300)}`);
  }
}

async function deliverSheet(record) {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;

  // Apps Script answers a POST with a 302 to script.googleusercontent.com;
  // fetch follows it by default, which is what we want. It also answers 200
  // with an error in the BODY rather than an HTTP error code, so the body
  // has to be read — a 200 here does not on its own mean the row was added.
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...record, secret }),
    redirect: 'follow',
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });

  const raw = await r.text().catch(() => '');
  if (!r.ok) throw new Error(`Apps Script ${r.status}: ${raw.slice(0, 300)}`);

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    // Almost always the Google sign-in page, which means the deployment's
    // "Who has access" is not set to Anyone.
    throw new Error(
      'Apps Script did not return JSON. Check the deployment is a Web App with access "Anyone".'
    );
  }
  if (!parsed.ok) throw new Error(`Apps Script refused the row: ${parsed.error || 'unknown'}`);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const emailConfigured = Boolean(process.env.RESEND_API_KEY) && recipients().length > 0;
  const sheetConfigured = Boolean(
    process.env.GOOGLE_SHEET_WEBHOOK_URL && process.env.GOOGLE_SHEET_SECRET
  );

  if (!emailConfigured && !sheetConfigured) {
    // Nowhere to put it — say so honestly rather than swallowing the lead.
    return res.status(503).json({ ok: false, error: 'Enquiry delivery is not configured yet.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid request body' });
    }
  }
  body = body || {};

  // Honeypot: a real visitor never fills a hidden field. Return 200 so a bot
  // cannot tell it was rejected — and write nothing to the sheet.
  if (body.company) return res.status(200).json({ ok: true });

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  if (!name || !phone) {
    return res.status(400).json({ ok: false, error: 'Name and phone number are required.' });
  }
  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(body.email).trim())) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }

  // Only known fields, each length-capped, so nothing unbounded is emailed
  // or written to the spreadsheet.
  const clean = {};
  for (const k of Object.keys(FIELD_LIMITS)) {
    if (body[k]) clean[k] = String(body[k]).slice(0, FIELD_LIMITS[k]).trim();
  }
  const rows = Object.entries(clean);
  const where = clean.location || clean.formId || 'website';

  const record = {
    ...clean,
    // Written here rather than in the browser: a visitor's clock can be wrong
    // or in another timezone, and the sheet needs one consistent reading.
    submittedAt: new Date().toISOString(),
    pageUrl: String(req.headers?.referer || '').slice(0, 300),
  };

  const tasks = [];
  if (emailConfigured) {
    tasks.push(['email', deliverEmail({ rows, name, where, replyTo: clean.email })]);
  }
  if (sheetConfigured) {
    tasks.push(['sheet', deliverSheet(record)]);
  }

  const results = await Promise.allSettled(tasks.map(([, p]) => p));

  const failed = [];
  results.forEach((r, i) => {
    if (r.status === 'rejected') {
      failed.push(tasks[i][0]);
      // Names of destinations and error text only — never the enquiry itself,
      // so no visitor's details end up in the function logs.
      console.error(`Enquiry delivery failed via ${tasks[i][0]}:`, r.reason?.message || r.reason);
    }
  });

  if (failed.length === tasks.length) {
    return res.status(502).json({ ok: false, error: 'Could not send the enquiry.' });
  }

  // At least one copy exists, so the visitor is told the truth: it arrived.
  return res.status(200).json({ ok: true, ...(failed.length ? { degraded: failed } : {}) });
}
