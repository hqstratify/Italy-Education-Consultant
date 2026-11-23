/**
 * ---------------------------------------------------------------------------
 * POST /api/enquiry — delivers every enquiry form on the site
 * ---------------------------------------------------------------------------
 * A Vercel serverless function. Emails the enquiry via Resend.
 *
 * OWNER SETUP (two environment variables in the Vercel project — nothing is
 * hardcoded here, and no address is published on the website):
 *
 *   RESEND_API_KEY    from https://resend.com → API Keys
 *   ENQUIRY_TO_EMAIL  the inbox enquiries should land in
 *
 * Optional:
 *   ENQUIRY_FROM_EMAIL  defaults to onboarding@resend.dev, which works
 *                       immediately for testing. Switch it to an address on
 *                       your own verified domain before launch, or Gmail may
 *                       put the messages in spam.
 *
 * Until both variables are set the function returns 503 and the forms show
 * their error state, which points the visitor at the phone number. That is
 * deliberate: a visitor is never told their message was delivered when it
 * was not.
 *
 * Not on Vercel? This file is ignored and the forms will show the error
 * state. See OWNER_ACTIONS.md for the alternatives (Web3Forms etc.).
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

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL || 'Italy Education Consultants <onboarding@resend.dev>';

  if (!apiKey || !to) {
    // Configuration is missing — say so honestly rather than swallowing the lead.
    return res.status(503).json({
      ok: false,
      error: 'Enquiry delivery is not configured yet.',
    });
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
  // cannot tell it was rejected.
  if (body.company) return res.status(200).json({ ok: true });

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  if (!name || !phone) {
    return res.status(400).json({ ok: false, error: 'Name and phone number are required.' });
  }
  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(body.email).trim())) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }

  // Only known fields, each length-capped, so nothing unbounded is emailed.
  const rows = Object.keys(FIELD_LIMITS)
    .filter((k) => body[k])
    .map((k) => [k, String(body[k]).slice(0, FIELD_LIMITS[k]).trim()]);

  const label = {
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

  const text = rows.map(([k, v]) => `${label[k] || k}: ${v}`).join('\n');
  const html =
    `<h2 style="font-family:system-ui,sans-serif">New enquiry</h2>` +
    `<table style="font-family:system-ui,sans-serif;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:4px 12px 4px 0;vertical-align:top;color:#555">${esc(
            label[k] || k
          )}</td><td style="padding:4px 0"><strong>${esc(v).replace(/\n/g, '<br>')}</strong></td></tr>`
      )
      .join('') +
    `</table>`;

  const where = body.location || body.formId || 'website';

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New enquiry — ${name} (${where})`,
        text,
        html,
        ...(body.email ? { reply_to: String(body.email).trim() } : {}),
      }),
    });

    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      console.error('Resend rejected the enquiry:', r.status, detail);
      return res.status(502).json({ ok: false, error: 'Could not send the enquiry.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Enquiry delivery failed:', err);
    return res.status(502).json({ ok: false, error: 'Could not send the enquiry.' });
  }
}
