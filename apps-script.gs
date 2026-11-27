// Google Apps Script: paste into Extensions > Apps Script in your Google Sheet.
// Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
var SHEET_NAME = "RSVP";

function clean(v, max) {
  v = String(v || "").slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v; // stop spreadsheet formula injection
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(["Submitted at", "Name", "Attending", "Guests"]);
    var yes = d.attending === "yes";
    sh.appendRow([new Date(), clean(d.name, 80), yes ? "Yes" : "No", yes ? Math.min(20, Number(d.guests) || 1) : 0]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
