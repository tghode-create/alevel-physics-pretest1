/**
 * Google Apps Script สำหรับซิงก์รายชื่อนักเรียนและคะแนนสอบข้ามเครื่อง (Google Sheets)
 * วิธีติดตั้ง (ใช้เวลา ~1 นาที):
 * 1. เปิด Google Sheets สร้างชีตใหม่ ตั้งชื่ออะไรก็ได้
 * 2. เมนู ส่วนขยาย (Extensions) -> Apps Script
 * 3. ลบโค้ดเดิมออก แล้ววางโค้ดนี้ทั้งหมด -> กดบันทึก
 * 4. กดปุ่ม "ทำให้ใช้งานได้" (Deploy) -> "การทำให้ใช้งานได้รายการใหม่" (New deployment)
 *    - ประเภท: เว็บแอป (Web app)
 *    - ดำเนินการในฐานะ: ฉัน (Me)
 *    - ผู้ที่มีสิทธิ์เข้าถึง: ทุกคน (Anyone)
 * 5. คัดลอก Web app URL ไปวางในหน้า "โหมดครู" หรือไฟล์ data/config.js
 */

const TEACHER_KEY = "08122546";
const HEADERS = [
  "studentKey",
  "room",
  "number",
  "name",
  "completedCount",
  "practiceCorrect",
  "bestScore",
  "latestScore",
  "examCount",
  "firstLoginAt",
  "lastActiveAt"
];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName("Students");
  if (!sheet) {
    sheet = ss.getSheets()[0];
    sheet.setName("Students");
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (!data || !data.studentKey || !data.name) {
      return jsonOut_({ ok: false, error: "Invalid payload" });
    }

    const sheet = getSheet_();
    const rows = sheet.getDataRange().getValues();
    let rowIndex = -1;
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === String(data.studentKey)) {
        rowIndex = i + 1;
        break;
      }
    }

    const nowIso = new Date().toISOString();
    const rowValues = [
      String(data.studentKey),
      String(data.room || ""),
      Number(data.number) || "",
      String(data.name || ""),
      Number(data.completedCount) || 0,
      Number(data.practiceCorrect) || 0,
      data.bestScore === null || data.bestScore === undefined ? "" : Number(data.bestScore),
      data.latestScore === null || data.latestScore === undefined ? "" : Number(data.latestScore),
      Number(data.examCount) || 0,
      rowIndex > 0 && rows[rowIndex - 1][9] ? rows[rowIndex - 1][9] : (data.firstLoginAt || nowIso),
      data.lastActiveAt || nowIso
    ];

    if (rowIndex > 0) {
      sheet.getRange(rowIndex, 1, 1, HEADERS.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }

    return jsonOut_({ ok: true });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function doGet(e) {
  try {
    const key = e && e.parameter ? String(e.parameter.key || "") : "";
    if (key !== TEACHER_KEY) {
      return jsonOut_({ ok: false, error: "Unauthorized" });
    }
    const sheet = getSheet_();
    const rows = sheet.getDataRange().getValues();
    const students = [];
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      if (!r[0]) continue;
      students.push({
        studentKey: String(r[0]),
        room: String(r[1]),
        number: Number(r[2]) || 0,
        name: String(r[3]),
        completedCount: Number(r[4]) || 0,
        practiceCorrect: Number(r[5]) || 0,
        bestScore: r[6] === "" ? null : Number(r[6]),
        latestScore: r[7] === "" ? null : Number(r[7]),
        examCount: Number(r[8]) || 0,
        firstLoginAt: String(r[9] || ""),
        lastActiveAt: String(r[10] || "")
      });
    }
    return jsonOut_({ ok: true, students: students });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
