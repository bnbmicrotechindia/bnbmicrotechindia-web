/**
 * Google Apps Script Web App for BNB Micro Tech website lead capture.
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this file into Code.gs and save.
 * 3. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the Web App URL and add it in Vercel Project Settings -> Environment Variables:
 *      GOOGLE_SHEETS_WEBHOOK_URL = <your Web App URL>
 * 5. Redeploy the Vercel project.
 */

const SHEET_NAME = "Leads";
const HEADERS = [
  "Timestamp (IST)",
  "Name",
  "Shop / Company",
  "Phone",
  "Device & Model",
  "Service",
  "Fault Notes",
  "Channel",
  "Source URL",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }

    const istTime = Utilities.formatDate(
      data.timestamp ? new Date(data.timestamp) : new Date(),
      "Asia/Kolkata",
      "yyyy-MM-dd HH:mm:ss"
    );

    sheet.appendRow([
      istTime,
      data.name || "",
      data.shop || "",
      data.phone || "",
      data.device || "",
      data.service || "Not sure yet",
      data.fault || "",
      data.channel || "web",
      data.sourceUrl || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
