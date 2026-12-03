# Email notifications for website enquiries

Every enquiry form on the website posts to one place, `POST /api/enquiry`,
which delivers to **two independent destinations**:

1. **The Google Sheet** — see `GOOGLE_SHEET_SETUP.md`
2. **Email**, to the team — this document

Both were set up and verified working on **3 Dec 2026**. This file records how,
and the things that are not obvious.

---

## How the two destinations behave together

They are attempted at the same time and judged separately:

| Outcome | Visitor sees | Response |
|---|---|---|
| Both succeed | success | `{"ok":true}` |
| One fails | success — the enquiry *did* arrive | `{"ok":true,"degraded":["email"]}` |
| Both fail | the error state, showing the phone number | `{"ok":false}` with 502 |

A visitor is never told their message was delivered when no copy of it exists.
A partial failure is logged for the owner but not shown to them, because from
their side the enquiry genuinely did arrive.

Each destination gets 8 seconds. A slow Google cannot hold up the email, and a
slow Resend cannot hold up the row.

**`degraded` is the early warning.** A failing email is invisible from the
outside: the form submits, the visitor sees success, the row appears. Only the
API response names it. To check: Vercel → Logs, search `Enquiry delivery failed via`.

---

## Current configuration

| Thing | Value |
|---|---|
| Email provider | Resend, account `financeteam@iestudyabroad.com` |
| Verified sending domain | `italyeducationconsultants.com` |
| Region | **Tokyo (ap-northeast-1)** |
| From address | `Italy Education Consultants <enquiries@italyeducationconsultants.com>` |
| Recipients | `financeteam@`, `strategyteam@`, `delhibranch@` — all `iestudyabroad.com` |
| DNS host | GoDaddy (`ns53`/`ns54.domaincontrol.com`) |

**The region cannot be changed** without deleting and re-adding the domain,
which means redoing the DNS. Tokyo was chosen as the nearest Resend region to
recipients in India.

---

## Vercel environment variables

All five, set for **Production, Preview and Development**:

| Key | Type | Value |
|---|---|---|
| `RESEND_API_KEY` | Secret | the `re_…` key from Resend |
| `ENQUIRY_TO_EMAIL` | Config | `financeteam@iestudyabroad.com,strategyteam@iestudyabroad.com,delhibranch@iestudyabroad.com` |
| `ENQUIRY_FROM_EMAIL` | Config | `Italy Education Consultants <enquiries@italyeducationconsultants.com>` |
| `GOOGLE_SHEET_WEBHOOK_URL` | Secret | the Apps Script `/exec` URL |
| `GOOGLE_SHEET_SECRET` | Secret | must match `SECRET` in the Apps Script |

**Environment variables are only read when the function boots.** Changing one
does nothing until you redeploy: Vercel → Deployments → latest → ⋯ → Redeploy.

### The recipient list format

`ENQUIRY_TO_EMAIL` takes one address or several separated by commas. Spaces
around commas, a trailing comma and duplicates are all handled. They are sent
as `To`, so each recipient sees the others — intended, since these are the
team's own addresses.

To add or remove someone later, edit this one variable and redeploy. Nothing
else changes.

---

## Why the domain had to be verified

**Until a domain is verified, Resend delivers only to the address the Resend
account was opened with, and silently drops every other recipient.** The API
returns success. The logs look clean. Two of three people get nothing.

So sending to a team is impossible without domain verification. No amount of
code can work around it.

Verifying the domain also replaced the `onboarding@resend.dev` sender, which is
shared across all unverified Resend accounts and is far more likely to be
filtered as spam.

---

## How the domain was verified

Resend → Domains → Add Domain → `italyeducationconsultants.com` → **Auto
configure**. That uses GoDaddy's Domain Connect: you sign in to GoDaddy, approve,
and the records are written for you.

**Auto configure was chosen deliberately.** GoDaddy appends the domain to
whatever you type in the Name field, so pasting `resend._domainkey.italyeducationconsultants.com`
silently creates `resend._domainkey.italyeducationconsultants.com.italyeducationconsultants.com`,
which never verifies and gives no clue why. It is the most common reason domain
verification fails at GoDaddy. If you ever do it by hand, enter only the part
*before* the domain — `resend._domainkey`, `send`, or `@` for the root.

### Records that were created, as confirmed at the authoritative nameservers

| Name | Type | Purpose |
|---|---|---|
| `resend._domainkey` | TXT | DKIM public key |
| `send` | TXT | SPF — `v=spf1 ip4:52.3.252.119 ip4:44.222.39.36 ip4:199.249.231.0/24 ~all` |
| `send` | MX | `10 feedback.forge.rmta.net` — bounce handling |

SPF is on the `send` subdomain, not the root, so this does not interfere with
any other mail service on the domain, now or later.

**A DMARC record already existed**, created by GoDaddy:
`v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net`.
It uses relaxed alignment, so mail signed as `italyeducationconsultants.com`
and sent from `@italyeducationconsultants.com` passes. Had it been `p=reject`
with strict alignment, this setup would have needed changing.

Verify the records yourself at any time without touching Resend:

```bash
curl -s "https://dns.google/resolve?name=resend._domainkey.italyeducationconsultants.com&type=TXT"
curl -s "https://dns.google/resolve?name=send.italyeducationconsultants.com&type=TXT"
```

---

## Rotating the API key — order matters

**This broke the integration once on 3 Dec.** Old keys were tidied up after
setup, and the one Vercel was using went with them. Email failed silently;
only `degraded:["email"]` revealed it.

Vercel stores the key as a Secret, so **you cannot read it back to see which
key is in use.** There is no way to tell by looking.

Always rotate in this order:

1. Resend → API Keys → **Create API Key** → Sending access
2. **Copy it immediately** — Resend shows a key once and never again
3. Vercel → edit `RESEND_API_KEY` → paste → Save
4. **Redeploy**
5. Test (below) and confirm a real email arrives
6. *Only then* delete the old key

---

## Testing

A live test without filling in a form:

```bash
curl -s "https://italyeducationconsultants.com/api/enquiry/" \
  -H "Content-Type: application/json" \
  --data '{"name":"TEST","phone":"+91 9000000000","city":"Delhi","location":"Manual test"}'
```

| Response | Meaning |
|---|---|
| `{"ok":true}` | both destinations succeeded |
| `{"ok":true,"degraded":["email"]}` | sheet fine, email failed |
| `{"ok":true,"degraded":["sheet"]}` | email fine, sheet failed |
| `{"ok":false,"error":"Enquiry delivery is not configured yet."}` | no variables, or not redeployed after setting them |
| `{"ok":false,"error":"Name and phone number are required."}` | configured and working — this is the correct reply to an empty payload |

Then confirm the row in the sheet and the email in all three inboxes. **Resend
accepting a send is not delivery** — only the inbox proves it.

Delete test rows from the sheet afterwards.

### Diagnosing an email failure

Vercel → Logs, submit again, look for `Enquiry delivery failed via email:`

| Code | Cause |
|---|---|
| `Resend 401` | API key invalid or deleted — see rotation above |
| `Resend 403` | Sender not permitted; domain unverified or `ENQUIRY_FROM_EMAIL` is on a different domain |
| `Resend 422` | Malformed from or to address — check for a stray space or comma |

Resend → **Emails** in its own dashboard shows every send attempt. If nothing
is listed there at all, the API call was rejected before sending, which points
at the key.

---

## Things that are easy to get wrong

**`enquiries@italyeducationconsultants.com` is not a real mailbox.** A verified
domain lets Resend send as any address on it. Replies to a lead go to the
student, because the code sets `reply_to` to their address when they supply one
— and the email field on the form is optional, so a reply to a lead without one
would bounce. Set up forwarding for `enquiries@` at GoDaddy if that matters.

**An error response does not mean nothing happened.** During setup, three POSTs
to the Apps Script returned HTTP errors and were read as failures. Each had
already written its row — only fetching the *response* failed. If you see a
delivery failure, check the sheet before assuming the lead was lost.

**The sheet's timestamp is UTC, not IST.** Written server-side on purpose: a
visitor's device clock can be wrong or in another timezone. For IST at a
glance, add your own column with `=A2+TIME(5,30,0)`. The script never touches
columns it does not recognise.

**The Apps Script runs as `financeteam@iestudyabroad.com`.** If that account
ever loses edit access to the spreadsheet, rows stop being written. When
tightening the sheet's sharing, that address must be added by name.
