// Google Apps Script for the RSVP sheet.
// If you created this script from script.google.com (not from Extensions > Apps Script inside the Sheet),
// paste your Sheet ID below. It is the long text in the Sheet URL between /d/ and /edit.
var SPREADSHEET_ID = "";
var SHEET_NAME = "RSVP";

function clean(v, max) {
  v = String(v || "").slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v; // stops spreadsheet formula injection
}

function getSheet_() {
  var ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) sh.appendRow(["Submitted at", "Name", "Attending", "Guests"]);
  return sh;
}

// Open the web app URL in a browser to test: it should say "RSVP endpoint is working".
function doGet() {
  getSheet_();
  return ContentService.createTextOutput("RSVP endpoint is working");
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    var sh = getSheet_();
    var yes = d.attending === "yes";
    sh.appendRow([new Date(), clean(d.name, 80), yes ? "Yes" : "No", yes ? Math.min(20, Number(d.guests) || 1) : 0]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
