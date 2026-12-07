/**
 * Google Apps Script backend for Atom Robotics and Digital Marketing
 *
 * Setup:
 * 1. Create a Google Sheet (e.g. "Atom Robotics Leads") with headers in Row 1:
 *    Timestamp | Name | Contact | Service | Message
 * 2. Open Extensions -> Apps Script, paste this code, and save.
 * 3. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL (ending in /exec) and paste it into APPS_SCRIPT_URL in index.html.
 */

const NOTIFY_EMAIL = "mounik646@gmail.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Contact", "Service", "Message"]);
    }

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.contact || "",
      data.service || "",
      data.message || ""
    ]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "[Atom Robotics & Digital] New Lead: " + (data.service || "Inquiry"),
      body:
        "New portfolio inquiry received!\n\n" +
        "Name: " + (data.name || "-") + "\n" +
        "Contact: " + (data.contact || "-") + "\n" +
        "Service: " + (data.service || "-") + "\n\n" +
        "Message:\n" + (data.message || "-")
    });

    return ContentService.createTextOutput(
      JSON.stringify({ status: "ok" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("Atom Robotics Apps Script Endpoint Ready");
}
