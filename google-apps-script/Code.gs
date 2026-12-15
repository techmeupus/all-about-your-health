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
 *
 * HIPAA: appointment requests sent to a medical practice are protected health information.
 * Run this script and keep the sheet ONLY in a Google Workspace account whose admin has
 * accepted Google's HIPAA Business Associate Amendment (Admin console > Account >
 * Account settings > Legal and compliance). A free @gmail.com account cannot sign one.
 * After moving it, deploy a new web app there and update formEndpoint in src/content/site.ts.
 */
const SHEET_ID = "1lNQqVRtnMBlMmjqrmF-PLy0akHjje3JwqkqF6Gy0erc";
const TAB_NAME = "Appointments"; // created automatically on the first submission
// Every submission, from every form on the site, is also emailed to all of these.
// Note: the two Gmail addresses are kept at the practice's request (2026-12-16). Patient
// requests sent to them are outside any HIPAA business associate agreement.
const NOTIFY_EMAILS = [
  "frontdesk@aafal.net",
  "abrarsharief12@gmail.com",
  "arunkeezhedath123@gmail.com",
];
// New columns go at the end so rows saved before they existed stay lined up.
const HEADERS = [
  "Submitted at", "Name", "Email", "Phone", "Message", "Source", "Email status",
  "Consent given", "Consent wording version", "Consent ticked at (visitor's clock)",
];
const STATUS_COL = 7; // "Email status"

// Run this once from the Apps Script editor (select "testEmail" > Run). It asks for the
// "send email" permission and sends a test message to everyone in NOTIFY_EMAILS.
function testEmail() {
  MailApp.sendEmail({
    to: NOTIFY_EMAILS.join(","),
    subject: "Test: website form emails",
    body: "If you received this, website form emails are working.",
  });
  console.log("Sent to " + NOTIFY_EMAILS.join(", ") + ". Remaining quota: " + MailApp.getRemainingDailyQuota());
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const p = (e && e.parameter) || {};

    // Hidden field that people never see; only bots fill it in.
    if (p.hp_field) return reply({ ok: true });

    // The form can't be sent without ticking the consent box; refuse anything that skipped it.
    if (p.consent !== "yes") return reply({ ok: false, error: "Consent is required" });

    const row = [
      new Date(),
      clean(p.name, 100),
      clean(p.email, 200),
      clean(p.phone, 40),
      clean(p.message, 1000),
      clean(p.source, 40), // which form: "Contact page" or "Popup"
      "", // Email status, filled in below
      "Yes",
      clean(p.consent_version, 20),
      clean(p.consent_at, 40),
    ];
    if (!row[1] || !row[2] || !row[3]) return reply({ ok: false, error: "Missing required fields" });

    // One write at a time, so simultaneous submissions can't collide.
    lock.waitLock(10000);

    const book = SpreadsheetApp.openById(SHEET_ID);
    const sheet = book.getSheetByName(TAB_NAME) || book.insertSheet(TAB_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    } else {
      // Keeps the header row current on sheets created before a column was added.
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    }
    sheet.appendRow(row);
    const rowNumber = sheet.getLastRow();
    SpreadsheetApp.flush();

    // Email a copy to everyone in NOTIFY_EMAILS. A mail failure must not lose the request,
    // which is already saved in the sheet; the result is written to the "Email status" column.
    let status = "Sent";
    try {
      notify(row, clean(p.source, 40).replace(/^'/, ""));
    } catch (mailErr) {
      console.error(mailErr);
      status = "FAILED: " + String(mailErr && mailErr.message || mailErr).slice(0, 200);
    }
    sheet.getRange(rowNumber, STATUS_COL).setValue(status);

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
    to: NOTIFY_EMAILS.join(","),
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
