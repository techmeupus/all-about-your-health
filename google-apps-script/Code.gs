/**
 * Receives website form submissions and appends them to the Google Sheet.
 *
 * Setup (once, by someone with edit access to the sheet):
 *   1. Open the sheet, then Extensions > Apps Script.
 *   2. Replace the contents of Code.gs with this file and save.
 *   3. Deploy > New deployment > type "Web app".
 *        Execute as:     Me
 *        Who has access: Anyone
 *   4. Authorize when asked, then copy the web app URL (it ends in /exec).
 *   5. Paste that URL into `formEndpoint` in src/content/site.ts.
 *
 * Emailing needs one extra permission: after pasting this version, run `doPost` once from
 * the editor (or re-deploy) and approve the "send email" authorization prompt.
 *
 * After editing this script, use Deploy > Manage deployments > Edit >
 * "New version" so the URL stays the same.
 *
 * The sheet holds patient details: keep its sharing set to "Restricted".
 * The website does not need link sharing to be able to add rows.
 */
const SHEET_ID = "1lNQqVRtnMBlMmjqrmF-PLy0akHjje3JwqkqF6Gy0erc";
const TAB_NAME = "Appointments"; // created automatically on the first submission
const NOTIFY_EMAIL = "frontdesk@aafal.net"; // every submission is also emailed here
const HEADERS = ["Submitted at", "Name", "Email", "Phone", "Message"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const p = (e && e.parameter) || {};

    // Hidden field that people never see; only bots fill it in.
    if (p.hp_field) return reply({ ok: true });

    const row = [
      new Date(),
      clean(p.name, 100),
      clean(p.email, 200),
      clean(p.phone, 40),
      clean(p.message, 3000),
    ];
    if (!row[1] || !row[2] || !row[3]) return reply({ ok: false, error: "Missing required fields" });

    // One write at a time, so simultaneous submissions can't collide.
    lock.waitLock(10000);

    const book = SpreadsheetApp.openById(SHEET_ID);
    const sheet = book.getSheetByName(TAB_NAME) || book.insertSheet(TAB_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow(row);
    SpreadsheetApp.flush();

    // Email a copy to the front desk. A mail failure must not lose the request,
    // which is already saved in the sheet.
    try {
      notify(row, clean(p.source, 40).replace(/^'/, ""));
    } catch (mailErr) {
      console.error(mailErr);
    }

    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "Could not save the request" });
  } finally {
    lock.releaseLock();
  }
}

function notify(row, source) {
  const unq = (v) => String(v).replace(/^'/, "");
  const [, name, email, phone, message] = row;
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: unq(email), // replying goes straight to the patient
    subject: "Website appointment request: " + unq(name),
    body: [
      "New request from the website" + (source ? " (" + source + ")" : "") + ":",
      "",
      "Name:    " + unq(name),
      "Email:   " + unq(email),
      "Phone:   " + unq(phone),
      "",
      "Message:",
      unq(message) || "(none)",
    ].join("\n"),
  });
}

// Trims, caps the length, and stops input from being run as a spreadsheet formula
// (the leading apostrophe makes Sheets store it as plain text and is not displayed).
function clean(value, max) {
  const text = String(value || "").trim().slice(0, max);
  return text ? "'" + text : "";
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
