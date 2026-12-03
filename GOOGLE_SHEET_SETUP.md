# Sending website enquiries to a Google Sheet

Every enquiry form on the website — the homepage profile check, the contact
page and all eighteen location pages — already posts to one place:
`POST /api/enquiry`. The Google Sheet has been added **inside that function**,
so no form, no field, no validation and no part of the design changed. Add the
settings below and all twenty-odd forms start writing to the sheet at once.

The sheet is a **second** destination, not a replacement. Email delivery is
untouched, and the two cannot break each other (see "How failures behave").

> **Status: set up and verified working on 3 Dec 2026.** Steps 1–5 below are
> already done; keep them for reference, or if the sheet is ever rebuilt.
> The email half is documented separately in `ENQUIRY_EMAIL_SETUP.md`, which
> also covers how the two destinations behave together and how to test both.

You need about 15 minutes. No coding.

---

## Before you start

You need:

- Edit access to the Google Sheet you want to use.
- Access to the Vercel project for the website (Settings → Environment Variables).

Have the file `google-sheet/Code.gs` from this repository open — you will paste
it in Step 2.

---

## Step 1 — Prepare the Google Sheet

1. Open the spreadsheet you want to use (or create one).
2. Rename the tab at the bottom to exactly **`Italy_Website_Enquiries`** — underscores, no spaces, capital I, W and E.
3. In **row 1**, type these column headers, one per cell starting at A1:

   | A | B | C | D | E | F | G | H | I | J |
   |---|---|---|---|---|---|---|---|---|---|
   | Timestamp | Full Name | Phone | Email | City | Qualification | Preferred Course | Preferred Intake | Enquiry From | Page URL |

   Spelling matters, capitalisation and spacing do not. The script matches
   each value to the column with that header, so **you can reorder these
   columns freely** and rows still land in the right place.

4. Freeze row 1 (**View → Freeze → 1 row**) so the headers stay visible.

**You may add your own columns.** Anything the script does not recognise —
`Status`, `Assigned To`, `Notes`, `Follow-up date` — is left untouched on every
new row, so your working columns are safe. Add them to the right of the ten
above.

> Do not delete the **Full Name** or **Phone** columns. Those two are the
> required fields on every form, and a row without them is a useless lead.

---

## Step 2 — Create the receiver script

1. In the spreadsheet: **Extensions → Apps Script**. A new tab opens.
   (A project created at script.google.com works too — the script opens the
   spreadsheet by its id rather than relying on being attached to one.)
2. Delete whatever is in the editor.
3. Paste the entire contents of **`google-sheet/Code.gs`** from this repository.
4. Check `SPREADSHEET_ID` near the top matches the long string in your
   spreadsheet's URL, between `/d/` and `/edit`. If you ever move to a
   different spreadsheet, this is the one line to change.

   `SHEET_NAME` is the name on the **tab at the bottom** of the spreadsheet
   window, not the name of the file. They are usually different — do not
   paste the filename here.

5. Near the top, replace the placeholder secret:

   ```js
   const SECRET = 'PASTE_A_LONG_RANDOM_STRING_HERE';
   ```

   Put a long random string between the quotes — 30+ characters, letters and
   numbers. Invent one or generate it; it is a password, not something you
   need to remember. **Keep a copy, you need it again in Step 4.**

6. Click the **save** icon. Name the project anything, e.g. `Enquiry receiver`.

---

## Step 3 — Deploy it as a Web App

1. Top right: **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set:
   - **Description**: `Website enquiries`
   - **Execute as**: **Me (your@email)**
   - **Who has access**: **Anyone**
4. Click **Deploy**.
5. Google asks you to authorise it. Click **Authorize access**, pick your
   account, and on the "Google hasn't verified this app" screen click
   **Advanced → Go to Enquiry receiver (unsafe)**, then **Allow**. This warning
   is normal for a private script you wrote yourself; you are granting your own
   script permission to write to your own spreadsheet.
6. Copy the **Web app URL**. It ends in `/exec`. You need it in Step 4.

### About "Who has access: Anyone"

This has to be "Anyone", because the website's server is not signed in to your
Google account. It makes the URL public, which is why the script checks the
secret from Step 2 on every request: without the right secret it refuses to
write anything. The website sends that secret **from the server**, never from
the browser, so it never appears in the page source and visitors cannot see it.

> **Test it now:** paste the `/exec` URL into a browser. You should see
> `{"ok":true,"message":"Enquiry receiver is deployed..."}`. If you get a
> Google sign-in page instead, "Who has access" is not set to Anyone — redeploy.

---

## Step 4 — Connect it to the website

In **Vercel → your project → Settings → Environment Variables**, add two
variables for **Production, Preview and Development**:

| Name | Value |
|---|---|
| `GOOGLE_SHEET_WEBHOOK_URL` | the `/exec` URL from Step 3 |
| `GOOGLE_SHEET_SECRET` | the exact string you set as `SECRET` in Step 2 |

The secret must match **character for character**. A trailing space pasted into
Vercel is the single most common cause of rows not appearing.

Then **redeploy the site**. Environment variables are read when the function
starts, so an existing deployment will not pick them up: Vercel → Deployments →
latest → **⋯ → Redeploy**.

---

## Step 5 — Test it

1. Open the live site and submit the homepage form with real-looking test data
   — put `TEST` in the Full Name so you can find and delete it afterwards.
2. You should see the form's success message.
3. Check the spreadsheet. A new row should appear within a few seconds.

Check the row carefully:

- **Timestamp** is filled, and is the time of submission in UTC.
- **Phone** shows the full number including any `+`.
- **Enquiry From** says where it came from, e.g. `Homepage` or `Mumbai location page`.
- **Page URL** is the page they submitted from.
- Any columns you added yourself are empty, not overwritten.

Then test one location page form too, so you can confirm **Enquiry From**
changes. Delete the test rows when you are done.

### If the form shows its error message

That means **nothing** was delivered — not the sheet and not the email. Check
Vercel → your project → **Logs**, submit again, and read the error:

| Log message | What it means |
|---|---|
| `Enquiry delivery is not configured yet` (503) | Neither destination is set. Variables missing, or the site was not redeployed after adding them. |
| `Apps Script refused the row: Unauthorized` | The secret in Vercel does not match `SECRET` in the script. Check for a trailing space. |
| `Apps Script refused the row: No tab named Italy_Website_Enquiries` | The tab is not named exactly `Italy_Website_Enquiries`. |
| `Apps Script did not return JSON...` | The deployment is not set to **Anyone**. Redeploy with that access level. |
| `Apps Script refused the row: SECRET is still the placeholder` | Step 2.4 was skipped. |

### If the form succeeds but no row appears

Then the email worked and the sheet did not — which is the system behaving as
designed, not a bug. The lead is safe in your inbox. Open Vercel → Logs and
look for `Enquiry delivery failed via sheet:`; the reason is in the same table
above.

---

## How failures behave

The two destinations are attempted at the same time and judged separately:

- **Both succeed** → visitor sees success. Normal.
- **One fails** → visitor still sees success, because the enquiry genuinely did
  arrive — just by one route instead of two. The failure is written to the
  Vercel logs for you.
- **Both fail** → the visitor sees the error state, which shows your phone
  number. They are never told a message was delivered when no copy of it exists.

Each destination is given 8 seconds. A slow or down Google will not hold up the
email, and vice versa.

---

## After you change the script

If you ever edit `Code.gs`, you must **Deploy → Manage deployments → edit
(pencil) → Version: New version → Deploy**. Saving alone does not update the
live Web App. The `/exec` URL stays the same, so nothing needs changing in
Vercel.

---

## Why this method

The site is a static multi-page build with one serverless function. Three
options were considered:

| Method | Verdict |
|---|---|
| **Apps Script Web App, called from the server** | **Chosen.** No new service, no monthly cost, no third-party processor, no Google Cloud project, no service-account key file. One function already receives every form, so the change is contained and no form component was touched. The secret stays server-side. |
| Google Sheets API with a service account | Same result, but needs a Cloud project, a JSON key pasted into Vercel, and an extra dependency in the bundle. More to set up, more to leak, no benefit here. |
| Posting from the browser to Apps Script | Rejected. It would put the endpoint in the page source for anyone to spam, needs CORS handling, and bypasses the existing honeypot and server-side validation. |

---

## A note on personal data

The sheet will hold names, phone numbers and email addresses of real people.
Treat it the way you treat the enquiry inbox: share it only with staff who need
it, do not make it public or "anyone with the link can edit", and delete test
rows. The website's privacy policy already covers collecting these details to
respond to an enquiry — if you later use the sheet for bulk marketing, that is
a different purpose and the policy needs updating first.
