/**
 * ---------------------------------------------------------------------------
 * ITALY EDUCATION CONSULTANTS — enquiry receiver for Google Sheets
 * ---------------------------------------------------------------------------
 * Paste this into the Apps Script editor attached to the enquiry spreadsheet
 * (Extensions > Apps Script), set SECRET below, then deploy it as a Web App.
 * Full instructions: GOOGLE_SHEET_SETUP.md in the website repository.
 *
 * It is bound to the spreadsheet it lives in, so there is no spreadsheet ID
 * to copy and nothing to keep in sync if the file is renamed or moved.
 *
 * HOW ROWS ARE WRITTEN
 * The script reads row 1 of the sheet and places each value under the column
 * whose header matches its key, so the columns can be reordered or renamed
 * in FIELD_TO_HEADER without touching the website. A header the script does
 * not recognise is left alone, which means you can add your own working
 * columns (Status, Assigned to, Notes) and they will never be overwritten.
 *
 * WHY THERE IS A SECRET
 * A Web App deployed with access "Anyone" is a public URL: without a shared
 * secret, anyone who found it could write rows into your sheet. The website
 * sends the secret from the server, never from the browser, so it is not in
 * the page source.
 * ---------------------------------------------------------------------------
 */

/** Must match GOOGLE_SHEET_SECRET in the Vercel project. Change both together. */
const SECRET = 'PASTE_A_LONG_RANDOM_STRING_HERE';

/** Tab to append to. Rename here if you rename the tab in the spreadsheet. */
const SHEET_NAME = 'Enquiries';

/** Field sent by the website -> column header in row 1. */
const FIELD_TO_HEADER = {
  submittedAt: 'Timestamp',
  name: 'Full Name',
  phone: 'Phone',
  email: 'Email',
  city: 'City',
  qualification: 'Qualification',
  course: 'Preferred Course',
  intake: 'Preferred Intake',
  location: 'Enquiry From',
  formId: 'Form ID',
  pageUrl: 'Page URL',
  subject: 'Subject',
  message: 'Message',
};

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json({ ok: false, error: 'Empty request' });
    }

    const body = JSON.parse(e.postData.contents);

    if (SECRET === 'PASTE_A_LONG_RANDOM_STRING_HERE') {
      return json({ ok: false, error: 'Script not configured: SECRET is still the placeholder' });
    }
    if (body.secret !== SECRET) {
      return json({ ok: false, error: 'Unauthorized' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return json({ ok: false, error: 'No tab named ' + SHEET_NAME });
    }

    // A lock stops two submissions arriving together from landing on the
    // same row and overwriting each other.
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const lastCol = sheet.getLastColumn();
      if (lastCol < 1) return json({ ok: false, error: 'Sheet has no header row' });

      const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0]
        .map(function (h) { return String(h).trim().toLowerCase(); });

      const row = new Array(lastCol).fill('');
      Object.keys(FIELD_TO_HEADER).forEach(function (field) {
        const target = String(FIELD_TO_HEADER[field]).trim().toLowerCase();
        const i = headers.indexOf(target);
        if (i === -1) return;
        const value = body[field];
        if (value === undefined || value === null) return;
        // A leading apostrophe stops Sheets reading "+91..." as a formula or
        // mangling a phone number into a number.
        row[i] = (field === 'phone') ? "'" + String(value) : String(value);
      });

      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

/** A GET is only ever a human checking the deployment is live. */
function doGet() {
  return json({ ok: true, message: 'Enquiry receiver is deployed. Send enquiries with POST.' });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
