/**
 * ---------------------------------------------------------------------------
 * ITALY EDUCATION CONSULTANTS — enquiry receiver for Google Sheets
 * ---------------------------------------------------------------------------
 * Paste this into the Apps Script editor attached to the enquiry spreadsheet
 * (Extensions > Apps Script), set SECRET below, then deploy it as a Web App.
 * Full instructions: GOOGLE_SHEET_SETUP.md in the website repository.
 *
 * It opens the spreadsheet by ID rather than relying on being bound to one.
 * A script created at script.google.com (rather than through the sheet's own
 * Extensions > Apps Script) has no "active spreadsheet", so getActiveSpreadsheet
 * returns null there and every row fails. Addressing it by ID works in both
 * cases. The ID is the long string in the spreadsheet's own URL, between
 * /d/ and /edit — it is not a secret, and it does not grant anyone access.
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

/**
 * The spreadsheet to write into — the long id from its URL, the part between
 * /d/ and /edit. Used instead of getActiveSpreadsheet so this works whether
 * the script is bound to the sheet or standalone.
 */
const SPREADSHEET_ID = '1hMJc7yCZzcwvNrkfHJmMkqrYZLjdpdaqdeRjDfYF53s';

/**
 * The TAB to append to — the name on the little tab at the bottom of the
 * window, NOT the name of the spreadsheet file. They are different things:
 * the file here is called Italy_Website_Enquiries and the tab is Enquiries.
 * If you rename the tab, change this to match.
 */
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

    let ss;
    try {
      ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    } catch (e) {
      return json({ ok: false, error: 'Cannot open spreadsheet ' + SPREADSHEET_ID + ': ' + e });
    }

    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      // Name the tabs that do exist — the usual cause is confusing the
      // spreadsheet's filename with the name on the tab at the bottom.
      const names = ss.getSheets().map(function (s) { return s.getName(); }).join(', ');
      return json({ ok: false, error: 'No tab named ' + SHEET_NAME + '. Tabs found: ' + names });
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

/**
 * A GET is only ever a human checking the deployment is live. It also reports
 * whether the spreadsheet and tab can actually be reached, so the two most
 * common setup mistakes show up here rather than on a real enquiry. It
 * deliberately reveals nothing beyond the tab names and never the secret.
 */
function doGet() {
  const out = { ok: true, message: 'Enquiry receiver is deployed. Send enquiries with POST.' };
  out.secretSet = SECRET !== 'PASTE_A_LONG_RANDOM_STRING_HERE';
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    out.spreadsheet = ss.getName();
    out.tabs = ss.getSheets().map(function (s) { return s.getName(); });
    out.tabFound = out.tabs.indexOf(SHEET_NAME) !== -1;
  } catch (e) {
    out.ok = false;
    out.error = 'Cannot open spreadsheet ' + SPREADSHEET_ID + ': ' + e;
  }
  return json(out);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
