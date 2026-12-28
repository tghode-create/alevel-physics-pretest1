/* ==========================================================================
   Site Configuration — Student Check-In & Cross-Device Cloud Sync
   ========================================================================== */

window.APP_CONFIG = {
  // วาง URL ของ Google Apps Script Web App ที่นี่ เพื่อให้ข้อมูลนักเรียนจากทุกเครื่องซิงก์เข้าหากันอัตโนมัติ
  // ตัวอย่าง: "https://script.google.com/macros/s/AKfycb.../exec"
  syncUrl: "",

  // โค้ดตรวจสอบรหัสครู (FNV-1a 32-bit hash ของรหัสเข้าดูครู)
  teacherCodeHash: "a584535d"
};
