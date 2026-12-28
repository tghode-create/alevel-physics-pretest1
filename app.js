/* ==========================================================================
   A-Level Physics Online Learning Platform — Application Engine
   ========================================================================== */

(function () {
  "use strict";

  const COURSE = window.COURSE_DATA;
  const DIAGRAMS = window.DIAGRAMS || {};
  const APP_CONFIG = window.APP_CONFIG || { syncUrl: "", teacherCodeHash: "a584535d" };
  const STORAGE_KEY = "physics_parm_pretest1_state_v1";
  const REGISTRY_KEY = "alevel_physics_pretest1_registry_v1";
  const SYNC_URL_KEY = "alevel_physics_pretest1_sync_url_v1";
  const TEACHER_SESSION_KEY = "alevel_physics_teacher_unlocked_v1";

  function fnv1aHash(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  }

  function getSyncUrl() {
    try {
      const override = localStorage.getItem(SYNC_URL_KEY);
      if (override && override.trim()) return override.trim();
    } catch {
      // Ignore
    }
    return (APP_CONFIG.syncUrl || "").trim();
  }

  function normalizeRoom(raw) {
    const cleaned = String(raw || "")
      .trim()
      .replace(/^ม\.?\s*6\s*\/?\s*/i, "");
    return cleaned ? `ม.6/${cleaned}` : "";
  }

  function extractRoomSuffix(roomStr) {
    return String(roomStr || "")
      .trim()
      .replace(/^ม\.?\s*6\s*\/?\s*/i, "");
  }

  function makeStudentKey(room, number, name) {
    return `${normalizeRoom(room)}#${String(number || "").trim()}#${String(name || "").trim().toLowerCase()}`;
  }

  // -------------------- Google Drive Media URL Helpers --------------------
  const driveVideoEmbed = (id) => `https://drive.google.com/file/d/${id}/preview`;
  const driveViewUrl = (id) => `https://drive.google.com/file/d/${id}/view`;
  const driveDownloadUrl = (id) => `https://drive.google.com/uc?export=download&id=${id}`;
  const driveImgPrimary = (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w2000`;
  const driveImgFallback = (id) => `https://lh3.googleusercontent.com/d/${id}=w2000`;

  // -------------------- Persistent State --------------------
  const defaultState = () => ({
    checkedIn: false,
    studentName: "",
    studentRoom: "",     // e.g. "ม.6/1"
    studentNumber: "",   // e.g. "12"
    firstLoginAt: "",
    lastActiveAt: "",
    completed: {},       // { [qNum]: true }
    bookmarks: {},       // { [qNum]: true }
    practiceAnswers: {}, // { [qNum]: { value, checked, isCorrect } }
    notes: {},           // { [qNum]: "text" }
    lastQuestion: 1,
    examHistory: []      // [{ date, score, part1, part2, timeSpentSec, answers }]
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = { ...defaultState(), ...JSON.parse(raw) };
      // If legacy state had default "นักเรียน" without room/number, require check-in
      if (!parsed.studentRoom || !parsed.studentNumber || !parsed.studentName || parsed.studentName === "นักเรียน") {
        parsed.checkedIn = false;
      }
      return parsed;
    } catch {
      return defaultState();
    }
  }

  function loadLocalRegistry() {
    try {
      const raw = localStorage.getItem(REGISTRY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalRegistry(list) {
    try {
      localStorage.setItem(REGISTRY_KEY, JSON.stringify(list));
    } catch {
      // Ignore
    }
  }

  let state = loadState();
  let syncTimer = null;

  function buildStudentRecord() {
    const completedCount = Object.values(state.completed).filter(Boolean).length;
    const practiceCorrect = Object.values(state.practiceAnswers).filter((a) => a && a.isCorrect).length;
    const bestScore = state.examHistory.length
      ? Math.max(...state.examHistory.map((h) => h.score))
      : null;
    const latestScore = state.examHistory.length ? state.examHistory[0].score : null;
    const nowIso = new Date().toISOString();
    return {
      studentKey: makeStudentKey(state.studentRoom, state.studentNumber, state.studentName),
      name: state.studentName,
      room: state.studentRoom,
      number: Number(state.studentNumber) || 0,
      completedCount,
      practiceCorrect,
      bestScore,
      latestScore,
      examCount: state.examHistory.length,
      firstLoginAt: state.firstLoginAt || nowIso,
      lastActiveAt: nowIso
    };
  }

  function upsertLocalRegistry(record) {
    const list = loadLocalRegistry();
    const idx = list.findIndex((item) => item.studentKey === record.studentKey);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...record, firstLoginAt: list[idx].firstLoginAt || record.firstLoginAt };
    } else {
      list.push(record);
    }
    saveLocalRegistry(list);
  }

  function pushRecordToCloud(record) {
    const url = getSyncUrl();
    if (!url) return;
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(record)
    }).catch(() => {
      // Silent retry next interaction; local record always safe
    });
  }

  function saveState(options = {}) {
    if (state.checkedIn) {
      state.lastActiveAt = new Date().toISOString();
      if (!state.firstLoginAt) state.firstLoginAt = state.lastActiveAt;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
    if (state.checkedIn && state.studentName && state.studentRoom && state.studentNumber) {
      const rec = buildStudentRecord();
      upsertLocalRegistry(rec);
      if (options.immediateSync) {
        pushRecordToCloud(rec);
      } else {
        clearTimeout(syncTimer);
        syncTimer = setTimeout(() => pushRecordToCloud(buildStudentRecord()), 1200);
      }
    }
  }

  // -------------------- Runtime UI State --------------------
  const ui = {
    view: "dashboard", // dashboard | lesson | exam | pdf
    currentQ: state.lastQuestion || 1,
    dashboardFilter: "all", // all | uncompleted | completed | bookmarked | part1 | part2
    topicFilter: null,
    searchQuery: "",
    sidebarFilter: "all", // all | todo | bookmarked
    solutionTab: "video", // video | sheet | split
    sheetRenderMode: "iframe", // iframe (most reliable on Google Drive) | image
    cinemaMode: false,
    solutionRevealed: {}, // { [qNum]: true }

    // Exam Simulation runtime
    examPhase: "intro", // intro | active | report
    examCurrentQ: 1,
    examAnswers: {}, // { [qNum]: choiceInt | numericString }
    examFlags: {},   // { [qNum]: true }
    examRemainingSec: COURSE.durationMinutes * 60,
    examPaused: false,
    examTimerId: null,
    lastReport: null,

    // Lightbox zoom
    zoomPercent: 100,

    // Teacher Dashboard runtime
    teacherUnlocked: sessionStorage.getItem(TEACHER_SESSION_KEY) === "1",
    teacherPasscodeSession: sessionStorage.getItem(TEACHER_SESSION_KEY + "_code") || "",
    teacherRoomFilter: "all",
    teacherSearch: "",
    teacherSort: "room_number", // room_number | recent | score | completed
    teacherLoading: false,
    teacherCloudRecords: null,
    teacherCloudError: ""
  };

  // -------------------- Math Rendering Helper --------------------
  function renderMath(rootEl) {
    if (!rootEl || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(rootEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } catch {
      // Graceful fallback
    }
  }

  // -------------------- Toast Helper --------------------
  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s";
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  // -------------------- Grading Logic --------------------
  function checkQuestionAnswer(q, rawValue) {
    if (rawValue === undefined || rawValue === null || String(rawValue).trim() === "") {
      return false;
    }
    if (q.type === "mcq") {
      return Number(rawValue) === Number(q.correctAnswer);
    }
    const cleaned = String(rawValue).trim().replace(/,/g, "");
    const num = Number(cleaned);
    if (Number.isNaN(num)) return false;
    const tol = q.tolerance ?? 0.01;
    return (q.acceptedAnswers || [Number(q.correctAnswer)]).some(
      (target) => Math.abs(num - target) <= tol
    );
  }

  function formatTime(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    return (div.textContent || "")
      .replace(/\$\$?/g, "")
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\times/g, "×")
      .replace(/\\longrightarrow|\\rightarrow/g, "→")
      .replace(/\\alpha/g, "α")
      .replace(/\\theta/g, "θ")
      .replace(/\\varepsilon/g, "ε")
      .replace(/\\pi/g, "π")
      .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
      .replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, "($1/$2)")
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1/$2)")
      .replace(/\\,/g, " ")
      .replace(/\\ /g, " ")
      .replace(/[{}]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getQuestion(num) {
    return COURSE.questions.find((q) => q.number === Number(num)) || COURSE.questions[0];
  }

  // -------------------- Constants Table HTML --------------------
  function buildConstantsHtml() {
    const rows = COURSE.constants
      .map(
        (c) => `
        <div class="const-row">
          <span>${c.name}</span>
          <strong>${c.value}</strong>
        </div>`
      )
      .join("");

    return `
      <div class="constants-grid">${rows}</div>
      <div style="overflow-x:auto">
        <table class="trig-table">
          <thead>
            <tr>
              <th>$\\theta$</th>
              <th>$0^\\circ$</th><th>$30^\\circ$</th><th>$37^\\circ$</th><th>$45^\\circ$</th><th>$53^\\circ$</th><th>$60^\\circ$</th><th>$90^\\circ$</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>$\\sin\\theta$</th>
              <td>$0$</td><td>$\\frac{1}{2}$</td><td>$\\frac{3}{5}$</td><td>$\\frac{\\sqrt{2}}{2}$</td><td>$\\frac{4}{5}$</td><td>$\\frac{\\sqrt{3}}{2}$</td><td>$1$</td>
            </tr>
            <tr>
              <th>$\\cos\\theta$</th>
              <td>$1$</td><td>$\\frac{\\sqrt{3}}{2}$</td><td>$\\frac{4}{5}$</td><td>$\\frac{\\sqrt{2}}{2}$</td><td>$\\frac{3}{5}$</td><td>$\\frac{1}{2}$</td><td>$0$</td>
            </tr>
            <tr>
              <th>$\\tan\\theta$</th>
              <td>$0$</td><td>$\\frac{1}{\\sqrt{3}}$</td><td>$\\frac{3}{4}$</td><td>$1$</td><td>$\\frac{4}{3}$</td><td>$\\sqrt{3}$</td><td>ไม่นิยาม</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="const-row" style="justify-content:center;flex-wrap:wrap;gap:18px">
        <span>ให้ใช้ $\\sqrt{2} = 1.4$ , $\\sqrt{3} = 1.7$</span>
        <span>$\\log 2 = 0.3$ , $\\log 3 = 0.477$ , $\\log 5 = 0.7$ , $\\ln 2 = 0.693$</span>
      </div>
    `;
  }

  // -------------------- Navigation Sync --------------------
  function setView(viewName, opts = {}) {
    if (ui.view === "exam" && viewName !== "exam" && ui.examPhase === "active") {
      stopExamTimer();
      ui.examPaused = true;
    }
    ui.view = viewName;
    if (opts.question) {
      ui.currentQ = Number(opts.question);
      state.lastQuestion = ui.currentQ;
      saveState();
    }
    if (opts.solutionTab) {
      ui.solutionTab = opts.solutionTab;
    }

    document.querySelectorAll(".nav-tab, .mobile-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function updateStudentBadge() {
    const avatarEl = document.getElementById("studentAvatar");
    const nameEl = document.getElementById("studentNameLabel");
    if (state.checkedIn && state.studentName) {
      const shortName = state.studentName.trim();
      if (avatarEl) avatarEl.textContent = shortName.charAt(0).toUpperCase();
      if (nameEl) {
        nameEl.textContent = `${shortName} • ${state.studentRoom} เลขที่ ${state.studentNumber}`;
      }
    } else {
      if (avatarEl) avatarEl.textContent = "น";
      if (nameEl) nameEl.textContent = "ลงชื่อเข้าเรียน";
    }
  }

  function syncLoginGateVisibility() {
    const gate = document.getElementById("studentLoginGate");
    if (!gate) return;
    // Allow teacher mode without student check-in
    const shouldLock = !state.checkedIn && ui.view !== "teacher";
    gate.hidden = !shouldLock;
    if (shouldLock) {
      const nEl = document.getElementById("checkinName");
      const rEl = document.getElementById("checkinRoom");
      const numEl = document.getElementById("checkinNumber");
      if (nEl && !nEl.value && state.studentName && state.studentName !== "นักเรียน") nEl.value = state.studentName;
      if (rEl && !rEl.value && state.studentRoom) rEl.value = extractRoomSuffix(state.studentRoom);
      if (numEl && !numEl.value && state.studentNumber) numEl.value = state.studentNumber;
    }
  }

  // ==========================================================================
  // VIEW 1: DASHBOARD
  // ==========================================================================
  function renderDashboard(root) {
    const total = COURSE.questions.length;
    const completedCount = Object.values(state.completed).filter(Boolean).length;
    const pct = Math.round((completedCount / total) * 100);
    const correctPracticeCount = Object.values(state.practiceAnswers).filter((a) => a && a.isCorrect).length;
    const bookmarkCount = Object.values(state.bookmarks).filter(Boolean).length;
    const bestExam = state.examHistory.length
      ? Math.max(...state.examHistory.map((h) => h.score))
      : null;

    const ringRadius = 31;
    const ringCirc = 2 * Math.PI * ringRadius;
    const ringOffset = ringCirc * (1 - pct / 100);

    // Next uncompleted question for "Continue Learning"
    const nextTodo =
      COURSE.questions.find((q) => !state.completed[q.number])?.number || state.lastQuestion || 1;

    // Topic breakdown
    const topicCardsHtml = COURSE.topics
      .map((t) => {
        const qs = COURSE.questions.filter((q) => q.topic === t.id);
        const done = qs.filter((q) => state.completed[q.number]).length;
        const tPct = qs.length ? Math.round((done / qs.length) * 100) : 0;
        const isActive = ui.topicFilter === t.id;
        return `
          <button class="topic-card ${isActive ? "active-filter" : ""}" data-topic-filter="${t.id}">
            <div class="topic-card-top">
              <span class="topic-icon">${t.icon}</span>
              <span class="topic-count">${done}/${qs.length} ข้อ</span>
            </div>
            <h3>${t.id}</h3>
            <div class="progress-bar-track">
              <div class="progress-bar-fill" style="width:${tPct}%"></div>
            </div>
          </button>
        `;
      })
      .join("");

    // Filtered questions
    const qLower = ui.searchQuery.trim().toLowerCase();
    const filtered = COURSE.questions.filter((q) => {
      if (ui.topicFilter && q.topic !== ui.topicFilter) return false;
      if (ui.dashboardFilter === "completed" && !state.completed[q.number]) return false;
      if (ui.dashboardFilter === "uncompleted" && state.completed[q.number]) return false;
      if (ui.dashboardFilter === "bookmarked" && !state.bookmarks[q.number]) return false;
      if (ui.dashboardFilter === "part1" && q.part !== 1) return false;
      if (ui.dashboardFilter === "part2" && q.part !== 2) return false;
      if (qLower) {
        const hay = `ข้อ ${q.number} ${q.topic} ${q.subtopic} ${stripHtml(q.promptHtml)}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    const part1List = filtered.filter((q) => q.part === 1);
    const part2List = filtered.filter((q) => q.part === 2);

    const renderLessonCard = (q) => {
      const done = !!state.completed[q.number];
      const bookmarked = !!state.bookmarks[q.number];
      const ans = state.practiceAnswers[q.number];
      const hasNote = !!(state.notes[q.number] && state.notes[q.number].trim());
      const snippet = stripHtml(q.promptHtml).slice(0, 110);
      return `
        <button class="lesson-card ${done ? "is-done" : ""}" data-open-lesson="${q.number}">
          <div class="lesson-card-head">
            <span class="q-num-badge">ข้อที่ ${q.number}</span>
            <div class="lesson-card-status">
              ${ans?.checked ? (ans.isCorrect ? '<span class="badge badge-green">✓ ตอบถูก</span>' : '<span class="badge badge-red">✗ ทบทวน</span>') : ""}
              ${bookmarked ? '<span title="คั่นหน้าไว้">🔖</span>' : ""}
              ${hasNote ? '<span title="มีโน้ตส่วนตัว">📝</span>' : ""}
              ${done ? '<span title="เรียนจบแล้ว">✅</span>' : ""}
            </div>
          </div>
          <div class="lesson-card-title">${q.subtopic}</div>
          <div class="lesson-card-snippet">${snippet}...</div>
          <div class="lesson-card-foot">
            <span>${q.topic}</span>
            <span>🎬 วิดีโอ + ✍️ วิธีทำ • ${q.points} คะแนน</span>
          </div>
        </button>
      `;
    };

    root.innerHTML = `
      <section class="hero-banner">
        <div style="position:relative;z-index:1">
          <div class="hero-kicker">✨ ห้องเรียนออนไลน์ • สตรีมตรงจาก Google Drive</div>
          <h1 class="hero-title">สวัสดี ${escapeHtml(state.studentName || "นักเรียน")}${state.studentRoom ? ` <span style="font-size:0.65em;font-weight:500;opacity:0.9">(${escapeHtml(state.studentRoom)} เลขที่ ${escapeHtml(state.studentNumber)})</span>` : ""} 👋<br/>${COURSE.title}</h1>
          <p class="hero-desc">${COURSE.subtitle}</p>
          <div class="hero-cta-row">
            <button class="btn-amber btn-lg" id="continueStudyBtn">
              ▶ ${completedCount === 0 ? "เริ่มเรียนข้อที่ 1" : `เรียนต่อ ข้อที่ ${nextTodo}`}
            </button>
            <button class="btn-light btn-lg" id="startExamFromDashBtn">⏱️ จำลองสอบจับเวลา 90 นาที</button>
            <a class="btn-light btn-lg" href="${driveDownloadUrl(COURSE.pdfDriveId)}" target="_blank" rel="noopener">⬇ ดาวน์โหลดข้อสอบ PDF</a>
          </div>
        </div>

        <div class="hero-stats-card">
          <div class="progress-ring-row">
            <div class="progress-ring-wrap">
              <svg width="76" height="76" viewBox="0 0 76 76">
                <circle cx="38" cy="38" r="${ringRadius}" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="6.5"/>
                <circle cx="38" cy="38" r="${ringRadius}" fill="none" stroke="#fde68a" stroke-width="6.5" stroke-linecap="round"
                  stroke-dasharray="${ringCirc.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}"/>
              </svg>
              <div class="progress-ring-pct">${pct}%</div>
            </div>
            <div>
              <div style="font-size:0.84rem;opacity:0.85">ความคืบหน้าการเรียน</div>
              <div style="font-family:var(--font-display);font-size:1.3rem;font-weight:700">${completedCount} / ${total} ข้อ</div>
              <div style="font-size:0.8rem;opacity:0.82">ครบ 30 วิดีโอเฉลย + 30 ภาพวิธีทำ</div>
            </div>
          </div>

          <div class="mini-stats-grid">
            <div class="mini-stat">
              <strong>${correctPracticeCount}</strong>
              <span>ฝึกตอบถูก</span>
            </div>
            <div class="mini-stat">
              <strong>${bookmarkCount}</strong>
              <span>ข้อที่คั่นหน้า</span>
            </div>
            <div class="mini-stat">
              <strong>${bestExam !== null ? bestExam : "—"}</strong>
              <span>คะแนนสอบสูงสุด</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2>ความก้าวหน้ารายกลุ่มสาระ (คลิกเพื่อกรองบทเรียน)</h2>
            <p>โครงสร้างข้อสอบอ้างอิงตาม Blueprint A-Level ฟิสิกส์ ครบ 5 กลุ่มสาระ</p>
          </div>
          ${ui.topicFilter ? `<button class="btn-ghost btn-sm" id="clearTopicFilterBtn">✕ แสดงทุกบทเรียน</button>` : ""}
        </div>
        <div class="topic-grid">${topicCardsHtml}</div>
      </section>

      <section>
        <div class="filter-bar">
          <div class="filter-pills">
            ${[
              ["all", `ทั้งหมด (${total})`],
              ["uncompleted", `ยังไม่เรียน (${total - completedCount})`],
              ["completed", `เรียนจบแล้ว (${completedCount})`],
              ["bookmarked", `คั่นหน้า (${bookmarkCount})`],
              ["part1", "ตอนที่ 1: ปรนัย (1-25)"],
              ["part2", "ตอนที่ 2: ระบายตัวเลข (26-30)"]
            ]
              .map(
                ([key, label]) =>
                  `<button class="filter-pill ${ui.dashboardFilter === key ? "active" : ""}" data-dash-filter="${key}">${label}</button>`
              )
              .join("")}
          </div>
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input type="search" id="dashboardSearchInput" placeholder="ค้นหาข้อสอบ บทเรียน หรือคำสำคัญ..." value="${escapeAttr(ui.searchQuery)}" />
          </div>
        </div>

        ${
          filtered.length === 0
            ? `<div class="card" style="padding:36px;text-align:center;color:var(--ink-muted)">ไม่พบข้อสอบที่ตรงกับเงื่อนไขที่เลือก</div>`
            : `
              ${
                part1List.length
                  ? `
                    <div class="part-heading">
                      <h3>ตอนที่ 1: แบบปรนัย 5 ตัวเลือก (ข้อ 1–25)</h3>
                      <span>ข้อละ 3 คะแนน • รวม 75 คะแนน</span>
                    </div>
                    <div class="lesson-cards-grid">${part1List.map(renderLessonCard).join("")}</div>
                  `
                  : ""
              }
              ${
                part2List.length
                  ? `
                    <div class="part-heading" style="border-left-color:var(--amber)">
                      <h3 style="color:var(--amber-dark)">ตอนที่ 2: แบบระบายตัวเลขที่เป็นคำตอบ (ข้อ 26–30)</h3>
                      <span>ข้อละ 5 คะแนน • รวม 25 คะแนน</span>
                    </div>
                    <div class="lesson-cards-grid">${part2List.map(renderLessonCard).join("")}</div>
                  `
                  : ""
              }
            `
        }
      </section>
    `;

    // Bind events
    root.querySelector("#continueStudyBtn")?.addEventListener("click", () => setView("lesson", { question: nextTodo }));
    root.querySelector("#startExamFromDashBtn")?.addEventListener("click", () => setView("exam"));
    root.querySelector("#clearTopicFilterBtn")?.addEventListener("click", () => {
      ui.topicFilter = null;
      render();
    });
    root.querySelectorAll("[data-topic-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = btn.dataset.topicFilter;
        ui.topicFilter = ui.topicFilter === t ? null : t;
        render();
      });
    });
    root.querySelectorAll("[data-dash-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.dashboardFilter = btn.dataset.dashFilter;
        render();
      });
    });
    const searchEl = root.querySelector("#dashboardSearchInput");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        ui.searchQuery = e.target.value;
        render();
        const fresh = document.getElementById("dashboardSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      });
    }
    root.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => setView("lesson", { question: Number(btn.dataset.openLesson) }));
    });
  }

  // ==========================================================================
  // VIEW 2: LESSON STUDIO (ห้องเรียนทีละข้อ)
  // ==========================================================================
  function renderLessonStudio(root) {
    const q = getQuestion(ui.currentQ);
    const isDone = !!state.completed[q.number];
    const isBookmarked = !!state.bookmarks[q.number];
    const savedAns = state.practiceAnswers[q.number] || { value: "", checked: false, isCorrect: false };
    const isRevealed = savedAns.checked || !!ui.solutionRevealed[q.number];
    const noteText = state.notes[q.number] || "";

    const completedCount = Object.values(state.completed).filter(Boolean).length;

    // Sidebar items
    const sidebarItems = COURSE.questions
      .filter((item) => {
        if (ui.sidebarFilter === "todo") return !state.completed[item.number];
        if (ui.sidebarFilter === "bookmarked") return !!state.bookmarks[item.number];
        return true;
      })
      .map((item) => {
        const active = item.number === q.number;
        const done = !!state.completed[item.number];
        const bm = !!state.bookmarks[item.number];
        return `
          <button class="sidebar-item ${active ? "active" : ""} ${done ? "done" : ""}" data-select-q="${item.number}">
            <span class="sidebar-num">${done ? "✓" : item.number}</span>
            <span class="sidebar-meta">
              <strong>ข้อ ${item.number} • ${item.subtopic}</strong>
              <small>${item.topic} (${item.points} คะแนน)</small>
            </span>
            ${bm ? '<span title="คั่นหน้า">🔖</span>' : ""}
          </button>
        `;
      })
      .join("");

    // Choices or Numeric input HTML
    let answerWidgetHtml = "";
    if (q.type === "mcq") {
      answerWidgetHtml = `
        <div class="choices-grid">
          ${q.choices
            .map((choiceText, idx) => {
              const choiceNum = idx + 1;
              const isSelected = Number(savedAns.value) === choiceNum;
              let statusClass = "";
              if (isRevealed) {
                if (choiceNum === q.correctAnswer) statusClass = "is-correct";
                else if (isSelected && choiceNum !== q.correctAnswer) statusClass = "is-wrong";
              } else if (isSelected) {
                statusClass = "selected";
              }
              return `
                <button class="choice-btn ${statusClass}" data-choice-pick="${choiceNum}">
                  <span class="choice-num">${choiceNum}</span>
                  <span>${choiceText}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    } else {
      answerWidgetHtml = `
        <div class="numeric-answer-row">
          <input type="text" inputmode="decimal" class="numeric-input" id="practiceNumericInput"
            placeholder="พิมพ์คำตอบตัวเลข..." value="${escapeAttr(savedAns.value ?? "")}" />
          <span class="unit-label">${q.unit || ""}</span>
        </div>
      `;
    }

    // Feedback banner
    let feedbackHtml = "";
    if (savedAns.checked) {
      if (savedAns.isCorrect) {
        feedbackHtml = `
          <div class="feedback-banner correct">
            <span>🎉</span>
            <div><strong>ยอดเยี่ยม! ตอบถูกต้อง</strong> — คำตอบคือ <strong>${q.type === "mcq" ? `ข้อ ${q.correctAnswer}` : `${q.correctAnswer} ${q.unit || ""}`}</strong> สามารถดูวิดีโอเฉลยด้านล่างเพื่อเก็บเทคนิคเพิ่มเติมได้เลย</div>
          </div>
        `;
      } else {
        feedbackHtml = `
          <div class="feedback-banner wrong">
            <span>💡</span>
            <div><strong>ยังไม่ถูกครับ ลองดูวิธีคิดกัน!</strong> — เฉลยที่ถูกต้องคือ <strong>${q.type === "mcq" ? `ข้อ ${q.correctAnswer}` : `${q.correctAnswer} ${q.unit || ""}`}</strong> กดเปิดวิดีโอเฉลยหรือภาพวิธีทำด้านล่างเพื่อทบทวนได้เลย</div>
          </div>
        `;
      }
    } else if (ui.solutionRevealed[q.number]) {
      feedbackHtml = `
        <div class="feedback-banner info">
          <span>📌</span>
          <div><strong>เฉลยคำตอบ:</strong> ${q.type === "mcq" ? `ข้อ ${q.correctAnswer}` : `${q.correctAnswer} ${q.unit || ""}`}</div>
        </div>
      `;
    }

    // Video Block
    const videoBlockHtml = `
      <div>
        <div class="video-shell">
          <iframe
            src="${driveVideoEmbed(q.videoDriveId)}"
            title="วิดีโอเฉลย ชุดที่ 1 ข้อ ${q.number}"
            allow="autoplay; fullscreen"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
        <div class="media-toolbar">
          <span>🎬 ไฟล์ Google Drive: <strong>ชุดที่ 1 ข้อ ${q.number}.mp4</strong></span>
          <a class="btn-ghost btn-sm" href="${driveViewUrl(q.videoDriveId)}" target="_blank" rel="noopener">เปิดวิดีโอใน Google Drive ↗</a>
        </div>
      </div>
    `;

    // Written Solution Sheet Block
    const sheetBlockHtml = `
      <div>
        <div class="solution-sheet-box">
          ${
            ui.sheetRenderMode === "image"
              ? `<img
                  id="solutionSheetImg"
                  class="solution-sheet-img"
                  src="${driveImgPrimary(q.solutionDriveId)}"
                  data-fallback="${driveImgFallback(q.solutionDriveId)}"
                  alt="ภาพวิธีทำละเอียด ชุดที่ 1 ข้อ ${q.number}"
                  title="คลิกเพื่อขยายภาพวิธีทำเต็มจอ"
                />`
              : `<iframe
                  class="solution-sheet-iframe"
                  src="${driveVideoEmbed(q.solutionDriveId)}"
                  title="ภาพวิธีทำ ชุดที่ 1 ข้อ ${q.number}"
                  loading="lazy"
                ></iframe>`
          }
        </div>
        <div class="media-toolbar">
          <span>✍️ ลายมือวิธีทำละเอียด (คลิกที่ภาพเพื่อซูม)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn-ghost btn-sm" id="openLightboxBtn">🔍 ขยายเต็มจอ</button>
            <button class="btn-ghost btn-sm" id="toggleSheetModeBtn">
              ${ui.sheetRenderMode === "image" ? "สลับเป็น Drive Preview" : "สลับเป็นภาพโดยตรง"}
            </button>
            <a class="btn-ghost btn-sm" href="${driveViewUrl(q.solutionDriveId)}" target="_blank" rel="noopener">เปิดใน Drive ↗</a>
          </div>
        </div>
      </div>
    `;

    const formulaBoxHtml = `
      <div class="formula-box">
        <h4>📐 สูตรและแนวคิดสำคัญ (สรุปย่อสำหรับทบทวน)</h4>
        <div class="formula-pills">
          ${q.keyFormulas.map((f) => `<span class="formula-chip">${f}</span>`).join("")}
        </div>
        <div class="quick-explain-text">${q.quickExplanation}</div>
      </div>
    `;

    let solutionContentHtml = "";
    if (ui.solutionTab === "video") {
      solutionContentHtml = `${videoBlockHtml}${formulaBoxHtml}`;
    } else if (ui.solutionTab === "sheet") {
      solutionContentHtml = `${sheetBlockHtml}${formulaBoxHtml}`;
    } else {
      solutionContentHtml = `<div class="split-grid">${videoBlockHtml}${sheetBlockHtml}</div>${formulaBoxHtml}`;
    }

    root.innerHTML = `
      <div class="studio-layout ${ui.cinemaMode ? "cinema-mode" : ""}">
        <!-- Left Curriculum Sidebar -->
        <aside class="curriculum-sidebar">
          <div class="sidebar-header">
            <div class="sidebar-header-top">
              <h3>สารบัญบทเรียน (30 ข้อ)</h3>
              <span class="badge badge-teal">${completedCount}/30</span>
            </div>
            <div class="progress-bar-track">
              <div class="progress-bar-fill" style="width:${Math.round((completedCount / 30) * 100)}%"></div>
            </div>
            <div class="sidebar-filter-row">
              <button class="sidebar-mini-tab ${ui.sidebarFilter === "all" ? "active" : ""}" data-sb-filter="all">ทั้งหมด</button>
              <button class="sidebar-mini-tab ${ui.sidebarFilter === "todo" ? "active" : ""}" data-sb-filter="todo">ยังไม่จบ</button>
              <button class="sidebar-mini-tab ${ui.sidebarFilter === "bookmarked" ? "active" : ""}" data-sb-filter="bookmarked">🔖 คั่นหน้า</button>
            </div>
          </div>
          <div class="sidebar-list">
            ${sidebarItems || '<div style="padding:18px;text-align:center;font-size:0.86rem;color:var(--ink-muted)">ไม่มีข้อสอบในหมวดนี้</div>'}
          </div>
        </aside>

        <!-- Main Study Stage -->
        <div class="lesson-stage">
          <div class="card lesson-topbar">
            <div class="lesson-badges">
              <span class="badge badge-teal">ตอนที่ ${q.part} • ${q.type === "mcq" ? "ปรนัย" : "ระบายตัวเลข"}</span>
              <span class="badge badge-amber">${q.points} คะแนน</span>
              <span class="badge badge-neutral">${q.topic} › ${q.subtopic}</span>
              <span class="badge badge-neutral">ระดับ: ${q.difficulty}</span>
            </div>
            <div class="lesson-controls">
              <button class="btn-ghost btn-sm" id="toggleCinemaBtn" title="ซ่อน/แสดงแถบสารบัญ">
                ${ui.cinemaMode ? "☰ แสดงสารบัญ" : "⛶ โหมดเต็มจอ"}
              </button>
              <button class="btn-ghost btn-sm" id="toggleBookmarkBtn">
                ${isBookmarked ? "🔖 คั่นหน้าแล้ว" : "📑 คั่นหน้าไว้ทบทวน"}
              </button>
              <button class="${isDone ? "btn-completed" : "btn-primary"} btn-sm" id="toggleDoneBtn">
                ${isDone ? "✅ เรียนจบข้อนี้แล้ว" : "✓ ทำเครื่องหมายว่าเรียนจบ"}
              </button>
            </div>
          </div>

          <!-- Problem & Interactive Try Card -->
          <article class="card problem-card">
            <div class="problem-title-row">
              <h1>ข้อที่ ${q.number} — ${q.subtopic}</h1>
              <button class="btn-ghost btn-sm" id="openConstInlineBtn">📐 ดูค่าคงตัว</button>
            </div>

            <div class="problem-body">${q.promptHtml}</div>

            ${q.hasDiagram && DIAGRAMS[q.number] ? `<div class="problem-diagram-wrap">${DIAGRAMS[q.number]}</div>` : ""}

            <div class="try-section">
              <div class="try-header">
                <h3>✍️ ลองทำโจทย์และตรวจคำตอบก่อนดูเฉลย</h3>
                ${savedAns.checked ? `<button class="btn-ghost btn-sm" id="retryPracticeBtn">ทำใหม่อีกครั้ง</button>` : ""}
              </div>

              ${answerWidgetHtml}

              <div class="answer-action-row">
                <button class="btn-primary" id="checkAnswerBtn">ตรวจคำตอบ</button>
                <button class="btn-secondary" id="revealAnswerBtn">
                  ${isRevealed ? "ซ่อนเฉลยคำตอบ" : "เปิดดูเฉลยทันที"}
                </button>
              </div>

              ${feedbackHtml}
            </div>
          </article>

          <!-- Video & Written Solution Studio -->
          <section class="card solution-card">
            <div class="solution-tabs-bar">
              <div class="solution-tabs">
                <button class="solution-tab ${ui.solutionTab === "video" ? "active" : ""}" data-sol-tab="video">🎬 วิดีโอเฉลย</button>
                <button class="solution-tab ${ui.solutionTab === "sheet" ? "active" : ""}" data-sol-tab="sheet">✍️ ภาพวิธีทำละเอียด</button>
                <button class="solution-tab ${ui.solutionTab === "split" ? "active" : ""}" data-sol-tab="split">🪟 ดูวิดีโอ + วิธีทำคู่กัน</button>
              </div>
              <span style="font-size:0.82rem;color:var(--ink-muted)">แหล่งสื่อ: Google Drive</span>
            </div>
            <div class="solution-body">${solutionContentHtml}</div>
          </section>

          <!-- Personal Notes -->
          <section class="card notes-card">
            <div class="notes-header">
              <h3>📝 สมุดโน้ตส่วนตัว — ข้อที่ ${q.number}</h3>
              <span class="notes-saved-tag" id="noteSavedTag">${noteText ? "บันทึกแล้ว" : "บันทึกอัตโนมัติ"}</span>
            </div>
            <textarea class="notes-textarea" id="lessonNoteInput"
              placeholder="จดจุดที่มักพลาด สูตรลัด หรือคำถามไว้ทบทวนก่อนวันสอบจริง...">${escapeHtml(noteText)}</textarea>
          </section>

          <!-- Prev / Next Footer -->
          <div class="lesson-nav-footer">
            <button class="btn-secondary" id="prevLessonBtn" ${q.number <= 1 ? "disabled" : ""}>
              ← ข้อก่อนหน้า ${q.number > 1 ? `(ข้อ ${q.number - 1})` : ""}
            </button>
            <span style="font-size:0.88rem;color:var(--ink-muted);font-weight:600">ข้อ ${q.number} จาก 30</span>
            <button class="btn-primary" id="nextLessonBtn" ${q.number >= 30 ? "disabled" : ""}>
              ${q.number < 30 ? `ข้อถัดไป (ข้อ ${q.number + 1}) →` : "ครบทั้ง 30 ข้อแล้ว 🎉"}
            </button>
          </div>
        </div>
      </div>
    `;

    // Bind Lesson Studio events
    root.querySelectorAll("[data-select-q]").forEach((btn) => {
      btn.addEventListener("click", () => setView("lesson", { question: Number(btn.dataset.selectQ) }));
    });
    root.querySelectorAll("[data-sb-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.sidebarFilter = btn.dataset.sbFilter;
        render();
      });
    });
    root.querySelector("#toggleCinemaBtn")?.addEventListener("click", () => {
      ui.cinemaMode = !ui.cinemaMode;
      render();
    });
    root.querySelector("#toggleBookmarkBtn")?.addEventListener("click", () => {
      state.bookmarks[q.number] = !state.bookmarks[q.number];
      saveState();
      showToast(state.bookmarks[q.number] ? `🔖 คั่นหน้าข้อที่ ${q.number} แล้ว` : `นำคั่นหน้าข้อที่ ${q.number} ออกแล้ว`);
      render();
    });
    root.querySelector("#toggleDoneBtn")?.addEventListener("click", () => {
      state.completed[q.number] = !state.completed[q.number];
      saveState();
      showToast(state.completed[q.number] ? `✅ บันทึกว่าเรียนจบข้อที่ ${q.number} แล้ว` : `ยกเลิกสถานะเรียนจบข้อที่ ${q.number}`);
      render();
    });
    root.querySelector("#openConstInlineBtn")?.addEventListener("click", openConstantsModal);

    // Choice picking
    root.querySelectorAll("[data-choice-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.choicePick);
        state.practiceAnswers[q.number] = {
          value: picked,
          checked: false,
          isCorrect: false
        };
        saveState();
        render();
      });
    });

    // Numeric input live save
    const numInput = root.querySelector("#practiceNumericInput");
    if (numInput) {
      numInput.addEventListener("input", (e) => {
        state.practiceAnswers[q.number] = {
          value: e.target.value,
          checked: false,
          isCorrect: false
        };
        saveState();
      });
      numInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") root.querySelector("#checkAnswerBtn")?.click();
      });
    }

    root.querySelector("#checkAnswerBtn")?.addEventListener("click", () => {
      const cur = state.practiceAnswers[q.number];
      if (!cur || cur.value === "" || cur.value === undefined) {
        showToast("กรุณาเลือกหรือพิมพ์คำตอบก่อนกดตรวจคำตอบครับ");
        return;
      }
      const ok = checkQuestionAnswer(q, cur.value);
      state.practiceAnswers[q.number] = { value: cur.value, checked: true, isCorrect: ok };
      saveState();
      render();
    });

    root.querySelector("#revealAnswerBtn")?.addEventListener("click", () => {
      ui.solutionRevealed[q.number] = !isRevealed;
      if (!ui.solutionRevealed[q.number] && state.practiceAnswers[q.number]) {
        state.practiceAnswers[q.number].checked = false;
        saveState();
      }
      render();
    });

    root.querySelector("#retryPracticeBtn")?.addEventListener("click", () => {
      delete state.practiceAnswers[q.number];
      ui.solutionRevealed[q.number] = false;
      saveState();
      render();
    });

    // Solution tabs
    root.querySelectorAll("[data-sol-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.solutionTab = btn.dataset.solTab;
        render();
      });
    });

    // Image fallback & Lightbox
    const sheetImg = root.querySelector("#solutionSheetImg");
    if (sheetImg) {
      sheetImg.addEventListener("error", () => {
        if (!sheetImg.dataset.triedFallback) {
          sheetImg.dataset.triedFallback = "1";
          sheetImg.src = sheetImg.dataset.fallback;
        } else {
          // Automatically fall back to Google Drive preview iframe if image hotlink blocked
          ui.sheetRenderMode = "iframe";
          render();
        }
      });
      sheetImg.addEventListener("click", () => openLightbox(q));
    }

    root.querySelector("#openLightboxBtn")?.addEventListener("click", () => openLightbox(q));
    root.querySelector("#toggleSheetModeBtn")?.addEventListener("click", () => {
      ui.sheetRenderMode = ui.sheetRenderMode === "image" ? "iframe" : "image";
      render();
    });

    // Notes auto-save
    const noteEl = root.querySelector("#lessonNoteInput");
    const noteTag = root.querySelector("#noteSavedTag");
    if (noteEl) {
      noteEl.addEventListener("input", (e) => {
        state.notes[q.number] = e.target.value;
        saveState();
        if (noteTag) noteTag.textContent = "บันทึกแล้ว ✓";
      });
    }

    // Prev / Next
    root.querySelector("#prevLessonBtn")?.addEventListener("click", () => {
      if (q.number > 1) setView("lesson", { question: q.number - 1 });
    });
    root.querySelector("#nextLessonBtn")?.addEventListener("click", () => {
      if (q.number < 30) setView("lesson", { question: q.number + 1 });
    });

    // Scroll active sidebar item smoothly into view
    const activeSb = root.querySelector(".sidebar-item.active");
    if (activeSb) activeSb.scrollIntoView({ block: "nearest" });

    renderMath(root);
  }

  // ==========================================================================
  // VIEW 3: EXAM SIMULATION MODE (จำลองสอบ 90 นาที)
  // ==========================================================================
  function startExamTimer() {
    stopExamTimer();
    ui.examPaused = false;
    ui.examTimerId = setInterval(() => {
      if (ui.examPaused || ui.examPhase !== "active") return;
      ui.examRemainingSec -= 1;
      const timerEl = document.getElementById("examTimerValue");
      const timerBox = document.getElementById("examTimerBox");
      if (timerEl) timerEl.textContent = formatTime(ui.examRemainingSec);
      if (timerBox) timerBox.classList.toggle("urgent", ui.examRemainingSec <= 600);
      if (ui.examRemainingSec <= 0) {
        stopExamTimer();
        showToast("⏰ หมดเวลาสอบแล้ว ระบบกำลังตรวจคะแนนให้อัตโนมัติ");
        finishExam();
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (ui.examTimerId) {
      clearInterval(ui.examTimerId);
      ui.examTimerId = null;
    }
  }

  function finishExam() {
    stopExamTimer();
    const totalTime = COURSE.durationMinutes * 60;
    const spent = Math.max(1, totalTime - ui.examRemainingSec);

    let part1Score = 0;
    let part2Score = 0;
    let correctCount = 0;
    const topicStats = {};
    COURSE.topics.forEach((t) => {
      topicStats[t.id] = { correct: 0, total: 0, score: 0, maxScore: 0 };
    });

    const details = COURSE.questions.map((q) => {
      const userVal = ui.examAnswers[q.number];
      const ok = checkQuestionAnswer(q, userVal);
      if (ok) {
        correctCount += 1;
        if (q.part === 1) part1Score += q.points;
        else part2Score += q.points;
      }
      topicStats[q.topic].total += 1;
      topicStats[q.topic].maxScore += q.points;
      if (ok) {
        topicStats[q.topic].correct += 1;
        topicStats[q.topic].score += q.points;
      }
      return { q, userVal, ok };
    });

    const totalScore = part1Score + part2Score;
    const report = {
      date: new Date().toISOString(),
      score: totalScore,
      part1: part1Score,
      part2: part2Score,
      correctCount,
      timeSpentSec: spent,
      topicStats,
      details
    };

    ui.lastReport = report;
    ui.examPhase = "report";

    state.examHistory.unshift({
      date: report.date,
      score: totalScore,
      part1: part1Score,
      part2: part2Score,
      timeSpentSec: spent
    });
    if (state.examHistory.length > 10) state.examHistory.length = 10;
    saveState({ immediateSync: true });
    render();
  }

  function renderExamView(root) {
    if (ui.examPhase === "intro") {
      const hasInProgress = Object.keys(ui.examAnswers).length > 0 && ui.examRemainingSec < COURSE.durationMinutes * 60;
      const historyHtml = state.examHistory.length
        ? `
          <div style="margin-top:26px;text-align:left">
            <h3 style="font-size:1rem;margin-bottom:10px">📊 ประวัติการจำลองสอบของคุณ</h3>
            <div class="review-table-wrap">
              <table class="review-table">
                <thead>
                  <tr><th>ครั้งที่</th><th>วันที่</th><th>คะแนนรวม</th><th>ตอนที่ 1 / 75</th><th>ตอนที่ 2 / 25</th><th>เวลาที่ใช้</th></tr>
                </thead>
                <tbody>
                  ${state.examHistory
                    .map(
                      (h, idx) => `
                    <tr>
                      <td>${state.examHistory.length - idx}</td>
                      <td>${new Date(h.date).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" })}</td>
                      <td><strong>${h.score} / 100</strong></td>
                      <td>${h.part1}</td>
                      <td>${h.part2}</td>
                      <td>${formatTime(h.timeSpentSec)} นาที</td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        `
        : "";

      root.innerHTML = `
        <section class="card exam-intro-card">
          <div class="exam-intro-icon">⏱️</div>
          <h1>จำลองสอบ A-Level ฟิสิกส์ (Pretest ชุดที่ 1)</h1>
          <p style="color:var(--ink-secondary);margin-top:8px">
            ฝึกทำข้อสอบเสมือนจริงแบบจับเวลา พร้อมกระดาษคำตอบออนไลน์ ตารางค่าคงตัว และรายงานวิเคราะห์คะแนนรายบทเรียนทันทีเมื่อส่งข้อสอบ
          </p>

          <div class="exam-spec-grid">
            <div class="exam-spec-box">
              <strong>30 ข้อ</strong>
              <span>ปรนัย 25 ข้อ + เติมคำ 5 ข้อ</span>
            </div>
            <div class="exam-spec-box">
              <strong>100 คะแนน</strong>
              <span>ตอนที่ 1 (75) + ตอนที่ 2 (25)</span>
            </div>
            <div class="exam-spec-box">
              <strong>90 นาที</strong>
              <span>จับเวลาจริง (พักชั่วคราวได้)</span>
            </div>
          </div>

          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
            <button class="btn-primary btn-lg" id="beginNewExamBtn">🚀 เริ่มทำข้อสอบใหม่</button>
            ${hasInProgress ? `<button class="btn-amber btn-lg" id="resumeExamBtn">▶ ทำต่อจากเดิม (เหลือ ${formatTime(ui.examRemainingSec)})</button>` : ""}
          </div>

          ${historyHtml}
        </section>
      `;

      root.querySelector("#beginNewExamBtn")?.addEventListener("click", () => {
        ui.examAnswers = {};
        ui.examFlags = {};
        ui.examCurrentQ = 1;
        ui.examRemainingSec = COURSE.durationMinutes * 60;
        ui.examPhase = "active";
        startExamTimer();
        render();
      });
      root.querySelector("#resumeExamBtn")?.addEventListener("click", () => {
        ui.examPhase = "active";
        startExamTimer();
        render();
      });
      return;
    }

    if (ui.examPhase === "active") {
      const q = getQuestion(ui.examCurrentQ);
      const answeredCount = COURSE.questions.filter((item) => {
        const v = ui.examAnswers[item.number];
        return v !== undefined && v !== null && String(v).trim() !== "";
      }).length;
      const isFlagged = !!ui.examFlags[q.number];
      const curVal = ui.examAnswers[q.number];

      const inputHtml =
        q.type === "mcq"
          ? `<div class="choices-grid">
              ${q.choices
                .map(
                  (c, idx) => `
                  <button class="choice-btn ${Number(curVal) === idx + 1 ? "selected" : ""}" data-exam-choice="${idx + 1}">
                    <span class="choice-num">${idx + 1}</span>
                    <span>${c}</span>
                  </button>`
                )
                .join("")}
            </div>`
          : `<div class="numeric-answer-row">
              <input type="text" inputmode="decimal" class="numeric-input" id="examNumericInput"
                placeholder="กรอกตัวเลขคำตอบ..." value="${escapeAttr(curVal ?? "")}" />
              <span class="unit-label">${q.unit || ""}</span>
            </div>`;

      const omrButtons = COURSE.questions
        .map((item) => {
          const val = ui.examAnswers[item.number];
          const answered = val !== undefined && val !== null && String(val).trim() !== "";
          const flagged = !!ui.examFlags[item.number];
          const current = item.number === q.number;
          return `<button class="omr-btn ${answered ? "answered" : ""} ${flagged ? "flagged" : ""} ${current ? "current" : ""}" data-omr-jump="${item.number}">${item.number}</button>`;
        })
        .join("");

      root.innerHTML = `
        <div class="exam-sticky-bar">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <div class="timer-display ${ui.examRemainingSec <= 600 ? "urgent" : ""}" id="examTimerBox">
              <span>⏱️</span>
              <span id="examTimerValue">${formatTime(ui.examRemainingSec)}</span>
            </div>
            <button class="btn-ghost btn-sm" id="pauseExamBtn">${ui.examPaused ? "▶ เดินเวลาต่อ" : "⏸ พักเวลา"}</button>
            <button class="btn-ghost btn-sm" id="examConstBtn">📐 ค่าคงตัว & ตรีโกณฯ</button>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="badge badge-teal">ตอบแล้ว ${answeredCount} / 30 ข้อ</span>
            <button class="btn-amber" id="submitExamBtn">ส่งข้อสอบและตรวจคะแนน</button>
          </div>
        </div>

        <div class="exam-layout">
          <article class="card problem-card">
            <div class="problem-title-row">
              <h1>ข้อที่ ${q.number} <span style="font-size:0.9rem;color:var(--ink-muted);font-weight:500">(ตอนที่ ${q.part} • ${q.points} คะแนน)</span></h1>
              <button class="btn-ghost btn-sm" id="flagExamQBtn">${isFlagged ? "🚩 ติดธงไว้ทบทวน" : "🏳️ ติดธงข้อนี้"}</button>
            </div>

            <div class="problem-body">${q.promptHtml}</div>
            ${q.hasDiagram && DIAGRAMS[q.number] ? `<div class="problem-diagram-wrap">${DIAGRAMS[q.number]}</div>` : ""}

            <div class="try-section">${inputHtml}</div>

            <div class="lesson-nav-footer" style="margin-top:22px;padding-top:16px;border-top:1px solid var(--border)">
              <button class="btn-secondary" id="examPrevBtn" ${q.number <= 1 ? "disabled" : ""}>← ข้อก่อนหน้า</button>
              <button class="btn-ghost btn-sm" id="examClearChoiceBtn">ล้างคำตอบข้อนี้</button>
              <button class="btn-primary" id="examNextBtn" ${q.number >= 30 ? "disabled" : ""}>ข้อถัดไป →</button>
            </div>
          </article>

          <aside class="card omr-panel">
            <h3 style="font-size:1rem">กระดาษคำตอบ (ข้อ 1–30)</h3>
            <div class="omr-grid">${omrButtons}</div>
            <div class="omr-legend">
              <span>🟩 ตอบแล้ว</span>
              <span>⬜ ยังไม่ตอบ</span>
              <span>🟠 ติดธงทบทวน</span>
            </div>
            <button class="btn-amber" style="width:100%" id="submitExamSideBtn">ส่งกระดาษคำตอบ</button>
          </aside>
        </div>
      `;

      // Bind active exam events
      root.querySelector("#pauseExamBtn")?.addEventListener("click", () => {
        ui.examPaused = !ui.examPaused;
        render();
      });
      root.querySelector("#examConstBtn")?.addEventListener("click", openConstantsModal);
      root.querySelector("#flagExamQBtn")?.addEventListener("click", () => {
        ui.examFlags[q.number] = !ui.examFlags[q.number];
        render();
      });
      root.querySelectorAll("[data-exam-choice]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.examAnswers[q.number] = Number(btn.dataset.examChoice);
          render();
        });
      });
      const examNum = root.querySelector("#examNumericInput");
      if (examNum) {
        examNum.addEventListener("input", (e) => {
          ui.examAnswers[q.number] = e.target.value;
        });
      }
      root.querySelector("#examClearChoiceBtn")?.addEventListener("click", () => {
        delete ui.examAnswers[q.number];
        render();
      });
      root.querySelector("#examPrevBtn")?.addEventListener("click", () => {
        if (q.number > 1) {
          ui.examCurrentQ = q.number - 1;
          render();
        }
      });
      root.querySelector("#examNextBtn")?.addEventListener("click", () => {
        if (q.number < 30) {
          ui.examCurrentQ = q.number + 1;
          render();
        }
      });
      root.querySelectorAll("[data-omr-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.examCurrentQ = Number(btn.dataset.omrJump);
          render();
        });
      });

      const handleSubmit = () => {
        const unanswered = 30 - answeredCount;
        const confirmMsg =
          unanswered > 0
            ? `คุณยังไม่ได้ตอบอีก ${unanswered} ข้อ ต้องการส่งข้อสอบและตรวจคะแนนตอนนี้หรือไม่?`
            : "ตอบครบทั้ง 30 ข้อแล้ว ยืนยันส่งกระดาษคำตอบเพื่อดูคะแนนหรือไม่?";
        if (window.confirm(confirmMsg)) {
          finishExam();
        }
      };
      root.querySelector("#submitExamBtn")?.addEventListener("click", handleSubmit);
      root.querySelector("#submitExamSideBtn")?.addEventListener("click", handleSubmit);

      renderMath(root);
      return;
    }

    // Exam Report Phase
    const rep = ui.lastReport;
    if (!rep) {
      ui.examPhase = "intro";
      render();
      return;
    }

    const topicCards = COURSE.topics
      .map((t) => {
        const st = rep.topicStats[t.id];
        const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
        return `
          <div class="card" style="padding:16px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong>${t.icon} ${t.id}</strong>
              <span class="badge ${pct >= 70 ? "badge-green" : pct >= 40 ? "badge-amber" : "badge-red"}">${pct}%</span>
            </div>
            <div style="font-size:0.86rem;color:var(--ink-secondary);margin-bottom:8px">
              ถูก ${st.correct}/${st.total} ข้อ (${st.score}/${st.maxScore} คะแนน)
            </div>
            <div class="progress-bar-track">
              <div class="progress-bar-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const rowsHtml = rep.details
      .map(({ q, userVal, ok }) => {
        const displayUser =
          userVal === undefined || userVal === null || String(userVal).trim() === ""
            ? "<span style='color:var(--ink-muted)'>ไม่ได้ตอบ</span>"
            : q.type === "mcq"
            ? `ข้อ ${userVal}`
            : escapeHtml(String(userVal));
        const displayCorrect = q.type === "mcq" ? `ข้อ ${q.correctAnswer}` : `${q.correctAnswer} ${q.unit || ""}`;
        return `
          <tr>
            <td><strong>ข้อ ${q.number}</strong></td>
            <td>${q.topic} › ${q.subtopic}</td>
            <td>${displayUser}</td>
            <td><strong>${displayCorrect}</strong></td>
            <td>
              ${ok ? `<span class="badge badge-green">✓ ถูก (+${q.points})</span>` : `<span class="badge badge-red">✗ ผิด (0)</span>`}
            </td>
            <td>
              <button class="btn-secondary btn-sm" data-review-lesson="${q.number}">🎬 ดูวิดีโอเฉลย</button>
            </td>
          </tr>
        `;
      })
      .join("");

    root.innerHTML = `
      <section class="card report-hero">
        <div class="score-circle">
          <strong>${rep.score}</strong>
          <span>จาก 100 คะแนน</span>
        </div>
        <div>
          <span class="badge badge-teal" style="margin-bottom:8px">ผลการจำลองสอบ A-Level Pretest ชุดที่ 1</span>
          <h1 style="margin-bottom:8px">
            ${rep.score >= 80 ? "ยอดเยี่ยมมาก! พร้อมลุยสนามจริง 🏆" : rep.score >= 60 ? "ทำได้ดีเลยครับ เก็บข้อที่พลาดอีกนิดก็ปังแล้ว 💪" : "จุดเริ่มต้นที่ดีครับ มาดูวิดีโอเฉลยข้อที่พลาดกันทีละข้อ 📚"}
          </h1>
          <p style="margin:0 0 14px;color:var(--ink-secondary)">
            ตอบถูกทั้งหมด <strong>${rep.correctCount} / 30 ข้อ</strong> • ตอนที่ 1 ได้ <strong>${rep.part1}/75</strong> • ตอนที่ 2 ได้ <strong>${rep.part2}/25</strong> • ใช้เวลา <strong>${formatTime(rep.timeSpentSec)} นาที</strong>
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn-primary" id="retakeExamBtn">🔄 ทำแบบทดสอบใหม่อีกครั้ง</button>
            <button class="btn-secondary" id="backToDashBtn">🏠 กลับหน้าภาพรวม</button>
          </div>
        </div>
      </section>

      <h2 style="font-size:1.15rem;margin-bottom:12px">📈 วิเคราะห์จุดแข็ง–จุดอ่อนรายกลุ่มสาระ</h2>
      <div class="report-topic-list">${topicCards}</div>

      <section class="card" style="padding:20px">
        <h2 style="font-size:1.15rem;margin-bottom:14px">📋 ตรวจคำตอบรายข้อ (กดดูวิดีโอเฉลยได้ทันที)</h2>
        <div class="review-table-wrap">
          <table class="review-table">
            <thead>
              <tr><th>ข้อ</th><th>หัวข้อ</th><th>คำตอบของคุณ</th><th>เฉลย</th><th>ผลตรวจ</th><th>ทบทวน</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </section>
    `;

    root.querySelector("#retakeExamBtn")?.addEventListener("click", () => {
      ui.examPhase = "intro";
      render();
    });
    root.querySelector("#backToDashBtn")?.addEventListener("click", () => setView("dashboard"));
    root.querySelectorAll("[data-review-lesson]").forEach((btn) => {
      btn.addEventListener("click", () =>
        setView("lesson", { question: Number(btn.dataset.reviewLesson), solutionTab: "video" })
      );
    });
  }

  // ==========================================================================
  // VIEW 4: PDF EXAM SHEET
  // ==========================================================================
  function renderPdfView(root) {
    root.innerHTML = `
      <section class="card pdf-viewer-card" style="margin-bottom:20px">
        <div class="section-header" style="margin-bottom:16px">
          <div>
            <h1>📄 เอกสารข้อสอบตัวเต็ม: A-Level Pretest 1.pdf</h1>
            <p>เปิดอ่านออนไลน์ได้ทันที หรือดาวน์โหลดไปพิมพ์/เขียนบน iPad (GoodNotes / Notability)</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <a class="btn-primary" href="${driveDownloadUrl(COURSE.pdfDriveId)}" target="_blank" rel="noopener">⬇ ดาวน์โหลด PDF</a>
            <a class="btn-secondary" href="${driveViewUrl(COURSE.pdfDriveId)}" target="_blank" rel="noopener">เปิดใน Google Drive ↗</a>
            <a class="btn-ghost" href="https://drive.google.com/drive/folders/${COURSE.driveFolderId}" target="_blank" rel="noopener">📁 เปิดโฟลเดอร์ชุดที่ 1</a>
          </div>
        </div>
        <iframe class="pdf-frame" src="${driveVideoEmbed(COURSE.pdfDriveId)}" title="เอกสารข้อสอบ A-Level Pretest 1"></iframe>
      </section>

      <section class="card" style="padding:22px">
        <h2 style="font-size:1.15rem;margin-bottom:14px">📐 ตารางค่าคงตัวและค่าตรีโกณมิติ (อ้างอิงหน้า 1)</h2>
        ${buildConstantsHtml()}
      </section>
    `;
    renderMath(root);
  }

  // ==========================================================================
  // VIEW 5: TEACHER DASHBOARD (รหัสเข้าดูครูผู้สอน)
  // ==========================================================================
  function getMergedTeacherStudents() {
    const map = new Map();
    loadLocalRegistry().forEach((rec) => {
      if (rec && rec.studentKey) map.set(rec.studentKey, { ...rec, source: "เครื่องนี้" });
    });
    if (Array.isArray(ui.teacherCloudRecords)) {
      ui.teacherCloudRecords.forEach((rec) => {
        if (!rec || !rec.studentKey) return;
        const prev = map.get(rec.studentKey);
        if (!prev || String(rec.lastActiveAt || "") >= String(prev.lastActiveAt || "")) {
          map.set(rec.studentKey, { ...rec, source: "ออนไลน์ (Sheets)" });
        }
      });
    }
    return Array.from(map.values());
  }

  async function fetchCloudStudents() {
    const url = getSyncUrl();
    if (!url) {
      ui.teacherCloudRecords = null;
      ui.teacherCloudError = "";
      return;
    }
    ui.teacherLoading = true;
    ui.teacherCloudError = "";
    render();
    try {
      const sep = url.includes("?") ? "&" : "?";
      const res = await fetch(`${url}${sep}key=${encodeURIComponent(ui.teacherPasscodeSession || "08122546")}`);
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.students)) {
        ui.teacherCloudRecords = data.students;
      } else {
        ui.teacherCloudError = data?.error || "ไม่สามารถอ่านข้อมูลจาก Google Sheets ได้";
      }
    } catch {
      ui.teacherCloudError = "เชื่อมต่อ Google Apps Script ไม่สำเร็จ (ตรวจสอบว่า Deploy เป็น Web app แบบ Anyone แล้ว)";
    } finally {
      ui.teacherLoading = false;
      render();
    }
  }

  function exportStudentsCsv(rows) {
    const header = ["ห้อง", "เลขที่", "ชื่อ-นามสกุล", "เรียนจบ(ข้อ/30)", "ฝึกตอบถูก", "คะแนนสอบสูงสุด(/100)", "คะแนนสอบล่าสุด", "จำนวนครั้งที่สอบ", "เข้าเรียนครั้งแรก", "ใช้งานล่าสุด"];
    const csvLines = [header.join(",")];
    const fmtDate = (iso) => (iso ? new Date(iso).toLocaleString("th-TH", { dateStyle: "short", timeStyle: "short" }) : "-");
    const escCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;

    rows.forEach((s) => {
      csvLines.push(
        [
          escCsv(s.room),
          escCsv(s.number),
          escCsv(s.name),
          escCsv(s.completedCount ?? 0),
          escCsv(s.practiceCorrect ?? 0),
          escCsv(s.bestScore !== null && s.bestScore !== undefined ? s.bestScore : "-"),
          escCsv(s.latestScore !== null && s.latestScore !== undefined ? s.latestScore : "-"),
          escCsv(s.examCount ?? 0),
          escCsv(fmtDate(s.firstLoginAt)),
          escCsv(fmtDate(s.lastActiveAt))
        ].join(",")
      );
    });

    const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `student-report-pretest1-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("📥 ดาวน์โหลดไฟล์รายชื่อและคะแนน (.csv) เรียบร้อย");
  }

  function renderTeacherView(root) {
    if (!ui.teacherUnlocked) {
      openTeacherAuthModal();
      setView("dashboard");
      return;
    }

    const allStudents = getMergedTeacherStudents();
    const rooms = Array.from(new Set(allStudents.map((s) => s.room).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b, "th", { numeric: true })
    );

    const searchLower = ui.teacherSearch.trim().toLowerCase();
    let filtered = allStudents.filter((s) => {
      if (ui.teacherRoomFilter !== "all" && s.room !== ui.teacherRoomFilter) return false;
      if (searchLower) {
        const hay = `${s.name} ${s.room} ${s.number}`.toLowerCase();
        if (!hay.includes(searchLower)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (ui.teacherSort === "recent") return String(b.lastActiveAt || "").localeCompare(String(a.lastActiveAt || ""));
      if (ui.teacherSort === "score") return (b.bestScore ?? -1) - (a.bestScore ?? -1);
      if (ui.teacherSort === "completed") return (b.completedCount ?? 0) - (a.completedCount ?? 0);
      const rCmp = String(a.room || "").localeCompare(String(b.room || ""), "th", { numeric: true });
      if (rCmp !== 0) return rCmp;
      return (Number(a.number) || 0) - (Number(b.number) || 0);
    });

    const totalStudents = allStudents.length;
    const avgCompleted = totalStudents
      ? (allStudents.reduce((sum, s) => sum + (Number(s.completedCount) || 0), 0) / totalStudents).toFixed(1)
      : "0.0";
    const scoredStudents = allStudents.filter((s) => s.bestScore !== null && s.bestScore !== undefined);
    const avgScore = scoredStudents.length
      ? (scoredStudents.reduce((sum, s) => sum + Number(s.bestScore), 0) / scoredStudents.length).toFixed(1)
      : "—";

    const currentSyncUrl = getSyncUrl();
    const fmtDate = (iso) =>
      iso ? new Date(iso).toLocaleString("th-TH", { dateStyle: "short", timeStyle: "short" }) : "—";

    const rowsHtml = filtered.length
      ? filtered
          .map((s) => {
            const pct = Math.round(((Number(s.completedCount) || 0) / 30) * 100);
            return `
              <tr>
                <td><span class="badge badge-teal">${escapeHtml(s.room || "-")}</span></td>
                <td><strong>${escapeHtml(s.number || "-")}</strong></td>
                <td><strong>${escapeHtml(s.name || "-")}</strong></td>
                <td>
                  <div style="display:flex;align-items:center;gap:8px;min-width:130px">
                    <div class="progress-bar-track" style="flex:1"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
                    <span style="font-size:0.84rem;font-weight:600">${s.completedCount || 0}/30</span>
                  </div>
                </td>
                <td>${s.practiceCorrect || 0} ข้อ</td>
                <td>${s.bestScore !== null && s.bestScore !== undefined ? `<span class="badge ${s.bestScore >= 60 ? "badge-green" : "badge-amber"}">${s.bestScore}/100</span>` : "<span style='color:var(--ink-muted)'>ยังไม่สอบ</span>"}</td>
                <td>${s.examCount || 0} ครั้ง</td>
                <td style="font-size:0.84rem;color:var(--ink-secondary)">${fmtDate(s.lastActiveAt)}</td>
              </tr>
            `;
          })
          .join("")
      : `<tr><td colspan="8" style="text-align:center;padding:28px;color:var(--ink-muted)">ยังไม่มีข้อมูลนักเรียนที่ตรงกับเงื่อนไข</td></tr>`;

    root.innerHTML = `
      <section class="teacher-hero">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.16);color:#fde68a;margin-bottom:8px">
            ${currentSyncUrl ? "🟢 เชื่อมต่อ Google Sheets ซิงก์ข้ามเครื่องแล้ว" : "🟡 โหมดบันทึกข้อมูลในเครื่องนี้ (ตั้งค่า Google Sheets ด้านล่างเพื่อรวมทุกเครื่อง)"}
          </span>
          <h1>👨‍🏫 ระบบติดตามการเข้าเรียน — สำหรับครูผู้สอน</h1>
          <p>ตรวจสอบรายชื่อนักเรียน ห้อง ม.6/... เลขที่ ความคืบหน้าการดูวิดีโอเฉลย และคะแนนจำลองสอบ</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-light btn-sm" id="teacherRefreshBtn">${ui.teacherLoading ? "⏳ กำลังโหลด..." : "🔄 รีเฟรชข้อมูล"}</button>
          <button class="btn-amber btn-sm" id="teacherExportCsvBtn">📥 ส่งออก Excel (.csv)</button>
          <button class="btn-light btn-sm" id="teacherExitBtn">🔒 ออกจากโหมดครู</button>
        </div>
      </section>

      <section class="teacher-kpi-grid">
        <div class="teacher-kpi-card">
          <span>นักเรียนที่เข้าใช้งานทั้งหมด</span>
          <strong>${totalStudents} คน</strong>
        </div>
        <div class="teacher-kpi-card">
          <span>จำนวนห้องเรียนที่เข้าใช้งาน</span>
          <strong>${rooms.length} ห้อง</strong>
        </div>
        <div class="teacher-kpi-card">
          <span>ความคืบหน้าการเรียนเฉลี่ย</span>
          <strong>${avgCompleted} / 30 ข้อ</strong>
        </div>
        <div class="teacher-kpi-card">
          <span>คะแนนจำลองสอบเฉลี่ย</span>
          <strong>${avgScore}${avgScore !== "—" ? " / 100" : ""}</strong>
        </div>
      </section>

      ${ui.teacherCloudError ? `<div class="feedback-banner wrong" style="margin-bottom:16px"><span>⚠️</span><div>${escapeHtml(ui.teacherCloudError)}</div></div>` : ""}

      <section class="card" style="padding:20px">
        <div class="teacher-toolbar">
          <div class="teacher-filters">
            <select id="teacherRoomSelect" class="select-input">
              <option value="all" ${ui.teacherRoomFilter === "all" ? "selected" : ""}>ทุกห้องเรียน (${totalStudents} คน)</option>
              ${rooms
                .map((r) => {
                  const cnt = allStudents.filter((s) => s.room === r).length;
                  return `<option value="${escapeAttr(r)}" ${ui.teacherRoomFilter === r ? "selected" : ""}>${escapeHtml(r)} (${cnt} คน)</option>`;
                })
                .join("")}
            </select>

            <select id="teacherSortSelect" class="select-input">
              <option value="room_number" ${ui.teacherSort === "room_number" ? "selected" : ""}>เรียงตาม ห้อง / เลขที่</option>
              <option value="recent" ${ui.teacherSort === "recent" ? "selected" : ""}>เรียงตาม เวลาเข้าล่าสุด</option>
              <option value="score" ${ui.teacherSort === "score" ? "selected" : ""}>เรียงตาม คะแนนสูงสุด</option>
              <option value="completed" ${ui.teacherSort === "completed" ? "selected" : ""}>เรียงตาม จำนวนข้อที่เรียนจบ</option>
            </select>
          </div>

          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input type="search" id="teacherSearchInput" placeholder="ค้นหาชื่อ ห้อง หรือเลขที่..." value="${escapeAttr(ui.teacherSearch)}" />
          </div>
        </div>

        <div class="review-table-wrap">
          <table class="review-table">
            <thead>
              <tr>
                <th>ห้อง</th>
                <th>เลขที่</th>
                <th>ชื่อ–นามสกุล</th>
                <th>เรียนจบแล้ว</th>
                <th>ฝึกตอบถูก</th>
                <th>คะแนนสอบสูงสุด</th>
                <th>สอบแล้ว</th>
                <th>เข้าใช้งานล่าสุด</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </section>

      <section class="card sync-setup-card">
        <h3>☁️ ตั้งค่ารวมรายชื่อนักเรียนจากทุกมือถือ/iPad อัตโนมัติ (Google Sheets)</h3>
        <p style="margin:0;font-size:0.88rem;color:var(--ink-secondary)">
          เนื่องจากเว็บอยู่บน GitHub Pages หากต้องการให้รายชื่อและคะแนนจากเครื่องของนักเรียนทุกคนมารวมกันที่หน้านี้แบบเรียลไทม์ ให้นำไฟล์ <code>google-apps-script/Code.gs</code> ไป Deploy บน Google Sheets แล้ววาง Web App URL ด้านล่าง (หรือนำ URL ไปใส่ในไฟล์ <code>data/config.js</code> เพื่อให้ทุกเครื่องส่งข้อมูลอัตโนมัติ)
        </p>
        <div class="sync-url-row">
          <input type="url" id="teacherSyncUrlInput" class="text-input" placeholder="https://script.google.com/macros/s/....../exec" value="${escapeAttr(currentSyncUrl)}" />
          <button class="btn-primary btn-sm" id="saveSyncUrlBtn">บันทึกและดึงข้อมูล</button>
          ${currentSyncUrl ? `<button class="btn-ghost btn-sm" id="clearSyncUrlBtn">ล้างลิงก์</button>` : ""}
        </div>
        <details class="code-details">
          <summary>📋 ดูขั้นตอนและคัดลอกโค้ด Google Apps Script (ใช้เวลา 1 นาที)</summary>
          <p style="font-size:0.84rem;color:var(--ink-secondary);margin:8px 0 4px">
            1. เปิด Google Sheets สร้างชีตใหม่ → เมนู <strong>ส่วนขยาย (Extensions) › Apps Script</strong><br/>
            2. วางโค้ดจากไฟล์ <code>google-apps-script/Code.gs</code> ในโปรเจกต์ → กด <strong>ทำให้ใช้งานได้ (Deploy) › เว็บแอป (Web app)</strong> โดยตั้ง <em>ผู้ที่มีสิทธิ์เข้าถึง = ทุกคน (Anyone)</em><br/>
            3. คัดลอก <strong>Web app URL</strong> มาใส่ในช่องด้านบน หรือแจ้งผู้ดูแลเพื่อใส่ลงใน <code>data/config.js</code>
          </p>
        </details>
      </section>
    `;

    root.querySelector("#teacherRefreshBtn")?.addEventListener("click", () => {
      if (getSyncUrl()) fetchCloudStudents();
      else {
        showToast("อัปเดตข้อมูลล่าสุดจากเครื่องนี้แล้ว");
        render();
      }
    });
    root.querySelector("#teacherExportCsvBtn")?.addEventListener("click", () => exportStudentsCsv(filtered));
    root.querySelector("#teacherExitBtn")?.addEventListener("click", () => {
      ui.teacherUnlocked = false;
      sessionStorage.removeItem(TEACHER_SESSION_KEY);
      sessionStorage.removeItem(TEACHER_SESSION_KEY + "_code");
      setView("dashboard");
      showToast("ออกจากโหมดครูแล้ว");
    });
    root.querySelector("#teacherRoomSelect")?.addEventListener("change", (e) => {
      ui.teacherRoomFilter = e.target.value;
      render();
    });
    root.querySelector("#teacherSortSelect")?.addEventListener("change", (e) => {
      ui.teacherSort = e.target.value;
      render();
    });
    const tSearch = root.querySelector("#teacherSearchInput");
    if (tSearch) {
      tSearch.addEventListener("input", (e) => {
        ui.teacherSearch = e.target.value;
        render();
        const fresh = document.getElementById("teacherSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      });
    }
    root.querySelector("#saveSyncUrlBtn")?.addEventListener("click", () => {
      const val = document.getElementById("teacherSyncUrlInput")?.value.trim() || "";
      if (val && !val.startsWith("https://")) {
        showToast("กรุณากรอก URL ที่ขึ้นต้นด้วย https://");
        return;
      }
      localStorage.setItem(SYNC_URL_KEY, val);
      showToast(val ? "บันทึก URL เชื่อมต่อแล้ว กำลังดึงข้อมูล..." : "ล้าง URL แล้ว");
      if (val) fetchCloudStudents();
      else render();
    });
    root.querySelector("#clearSyncUrlBtn")?.addEventListener("click", () => {
      localStorage.removeItem(SYNC_URL_KEY);
      ui.teacherCloudRecords = null;
      ui.teacherCloudError = "";
      showToast("ยกเลิกการเชื่อมต่อ Cloud Sync ในเครื่องนี้แล้ว");
      render();
    });
  }

  function openTeacherAuthModal() {
    if (ui.teacherUnlocked) {
      setView("teacher");
      if (getSyncUrl()) fetchCloudStudents();
      return;
    }
    const modal = document.getElementById("teacherAuthModal");
    const input = document.getElementById("teacherPasscodeInput");
    const errEl = document.getElementById("teacherAuthError");
    if (!modal) return;
    if (input) input.value = "";
    if (errEl) errEl.hidden = true;
    modal.hidden = false;
    setTimeout(() => input?.focus(), 60);
  }

  // ==========================================================================
  // MODALS (Constants, Lightbox, Student Profile)
  // ==========================================================================
  function openConstantsModal() {
    const modal = document.getElementById("constantsModal");
    const body = document.getElementById("constantsModalBody");
    if (!modal || !body) return;
    body.innerHTML = buildConstantsHtml();
    modal.hidden = false;
    renderMath(body);
  }

  function openLightbox(q) {
    const modal = document.getElementById("lightboxModal");
    const img = document.getElementById("lightboxImg");
    const title = document.getElementById("lightboxTitle");
    const link = document.getElementById("lightboxDriveLink");
    if (!modal || !img) return;

    ui.zoomPercent = 100;
    img.style.width = "100%";
    img.src = driveImgPrimary(q.solutionDriveId);
    img.onerror = () => {
      img.onerror = null;
      img.src = driveImgFallback(q.solutionDriveId);
    };
    if (title) title.textContent = `วิธีทำละเอียด — ชุดที่ 1 ข้อ ${q.number} (${q.subtopic})`;
    if (link) link.href = driveViewUrl(q.solutionDriveId);
    document.getElementById("zoomLevelLabel").textContent = "100%";
    modal.hidden = false;
  }

  function updateLightboxZoom(delta) {
    ui.zoomPercent = Math.max(60, Math.min(260, ui.zoomPercent + delta));
    const img = document.getElementById("lightboxImg");
    const label = document.getElementById("zoomLevelLabel");
    if (img) img.style.width = `${ui.zoomPercent}%`;
    if (label) label.textContent = `${ui.zoomPercent}%`;
  }

  function openProfileModal() {
    const modal = document.getElementById("profileModal");
    const input = document.getElementById("studentNameInput");
    const roomInput = document.getElementById("studentRoomInput");
    const numInput = document.getElementById("studentNumberInput");
    const summary = document.getElementById("profileSummary");
    if (!modal) return;
    if (input) input.value = state.studentName || "";
    if (roomInput) roomInput.value = extractRoomSuffix(state.studentRoom);
    if (numInput) numInput.value = state.studentNumber || "";
    const done = Object.values(state.completed).filter(Boolean).length;
    const notesCount = Object.values(state.notes).filter((v) => v && v.trim()).length;
    const bmCount = Object.values(state.bookmarks).filter(Boolean).length;
    if (summary) {
      summary.innerHTML = `
        <div>👤 นักเรียน: <strong>${escapeHtml(state.studentName || "-")}</strong> (${escapeHtml(state.studentRoom || "-")} เลขที่ ${escapeHtml(state.studentNumber || "-")})</div>
        <div>✅ เรียนจบแล้ว: <strong>${done} / 30 ข้อ</strong></div>
        <div>🔖 คั่นหน้าไว้ทบทวน: <strong>${bmCount} ข้อ</strong></div>
        <div>📝 โน้ตส่วนตัวที่จดไว้: <strong>${notesCount} ข้อ</strong></div>
        <div>⏱️ ประวัติจำลองสอบ: <strong>${state.examHistory.length} ครั้ง</strong></div>
      `;
    }
    modal.hidden = false;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  // -------------------- Escape Helpers --------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  // -------------------- Master Render --------------------
  function render() {
    const root = document.getElementById("appMain");
    if (!root) return;
    updateStudentBadge();
    syncLoginGateVisibility();

    if (ui.view === "teacher") renderTeacherView(root);
    else if (ui.view === "dashboard") renderDashboard(root);
    else if (ui.view === "lesson") renderLessonStudio(root);
    else if (ui.view === "exam") renderExamView(root);
    else if (ui.view === "pdf") renderPdfView(root);
  }

  // -------------------- Global Bootstrapping --------------------
  document.addEventListener("DOMContentLoaded", () => {
    // Top & Mobile Navigation
    document.querySelectorAll(".nav-tab, .mobile-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.dataset.view));
    });
    document.getElementById("brandHomeBtn")?.addEventListener("click", () => setView("dashboard"));
    document.getElementById("openConstantsBtn")?.addEventListener("click", openConstantsModal);
    document.getElementById("openTeacherBtn")?.addEventListener("click", openTeacherAuthModal);
    document.getElementById("loginGateTeacherBtn")?.addEventListener("click", openTeacherAuthModal);
    document.getElementById("studentProfileBtn")?.addEventListener("click", () => {
      if (!state.checkedIn) {
        syncLoginGateVisibility();
      } else {
        openProfileModal();
      }
    });

    // Student Check-In Form submit
    document.getElementById("studentCheckinForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("checkinName")?.value.trim() || "";
      const roomRaw = document.getElementById("checkinRoom")?.value.trim() || "";
      const numRaw = document.getElementById("checkinNumber")?.value.trim() || "";
      const errEl = document.getElementById("checkinError");

      if (!name || !roomRaw || !numRaw) {
        if (errEl) {
          errEl.textContent = "กรุณากรอก ชื่อ–นามสกุล ห้องเรียน ม.6/... และเลขที่ ให้ครบถ้วน";
          errEl.hidden = false;
        }
        return;
      }

      const room = normalizeRoom(roomRaw);
      const newKey = makeStudentKey(room, numRaw, name);
      const prevKey =
        state.studentName && state.studentRoom && state.studentNumber
          ? makeStudentKey(state.studentRoom, state.studentNumber, state.studentName)
          : "";

      // If switching to a different student on the same device, start clean progress for the new student
      if (prevKey && prevKey !== newKey) {
        state = defaultState();
      }

      state.checkedIn = true;
      state.studentName = name;
      state.studentRoom = room;
      state.studentNumber = String(Number(numRaw) || numRaw);
      if (!state.firstLoginAt) state.firstLoginAt = new Date().toISOString();
      if (errEl) errEl.hidden = true;

      saveState({ immediateSync: true });
      showToast(`ยินดีต้อนรับ ${name} (${room} เลขที่ ${state.studentNumber})`);
      render();
    });

    // Teacher Passcode Form submit
    document.getElementById("teacherAuthForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = document.getElementById("teacherPasscodeInput")?.value.trim() || "";
      const errEl = document.getElementById("teacherAuthError");
      if (fnv1aHash(code) === APP_CONFIG.teacherCodeHash) {
        ui.teacherUnlocked = true;
        ui.teacherPasscodeSession = code;
        sessionStorage.setItem(TEACHER_SESSION_KEY, "1");
        sessionStorage.setItem(TEACHER_SESSION_KEY + "_code", code);
        if (errEl) errEl.hidden = true;
        closeModal("teacherAuthModal");
        setView("teacher");
        if (getSyncUrl()) fetchCloudStudents();
        showToast("👨‍🏫 เข้าสู่โหมดครูผู้สอนเรียบร้อย");
      } else {
        if (errEl) errEl.hidden = false;
      }
    });

    // Close modal handlers
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    // Lightbox zoom controls
    document.getElementById("zoomInBtn")?.addEventListener("click", () => updateLightboxZoom(25));
    document.getElementById("zoomOutBtn")?.addEventListener("click", () => updateLightboxZoom(-25));
    document.getElementById("zoomResetBtn")?.addEventListener("click", () => {
      ui.zoomPercent = 100;
      updateLightboxZoom(0);
    });

    // Profile save / switch / export / import / reset
    document.getElementById("saveStudentNameBtn")?.addEventListener("click", () => {
      const val = document.getElementById("studentNameInput")?.value.trim() || "";
      const roomRaw = document.getElementById("studentRoomInput")?.value.trim() || "";
      const numRaw = document.getElementById("studentNumberInput")?.value.trim() || "";
      if (!val || !roomRaw || !numRaw) {
        showToast("กรุณากรอก ชื่อ ห้อง และเลขที่ ให้ครบถ้วน");
        return;
      }
      state.studentName = val;
      state.studentRoom = normalizeRoom(roomRaw);
      state.studentNumber = String(Number(numRaw) || numRaw);
      state.checkedIn = true;
      saveState({ immediateSync: true });
      updateStudentBadge();
      closeModal("profileModal");
      showToast(`บันทึกข้อมูล ${val} (${state.studentRoom} เลขที่ ${state.studentNumber}) แล้ว`);
      render();
    });

    document.getElementById("switchStudentBtn")?.addEventListener("click", () => {
      state.checkedIn = false;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore
      }
      closeModal("profileModal");
      const nEl = document.getElementById("checkinName");
      const rEl = document.getElementById("checkinRoom");
      const numEl = document.getElementById("checkinNumber");
      if (nEl) nEl.value = "";
      if (rEl) rEl.value = "";
      if (numEl) numEl.value = "";
      render();
    });

    document.getElementById("exportProgressBtn")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `alevel-physics-pretest1-progress.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("💾 ดาวน์โหลดไฟล์สำรองข้อมูลเรียบร้อย");
    });

    document.getElementById("importProgressInput")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = { ...defaultState(), ...parsed };
          saveState();
          closeModal("profileModal");
          showToast("📂 นำเข้าข้อมูลการเรียนสำเร็จ");
          render();
        } catch {
          showToast("ไฟล์ไม่ถูกต้อง กรุณาเลือกไฟล์ .json ที่สำรองไว้");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
      if (window.confirm("ต้องการล้างประวัติการเรียน โน้ต และคะแนนทั้งหมดในเครื่องนี้หรือไม่?")) {
        state = defaultState();
        saveState();
        closeModal("profileModal");
        showToast("🗑️ ล้างข้อมูลการเรียนทั้งหมดแล้ว");
        render();
      }
    });

    // Keyboard shortcuts in Lesson Studio
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
        return;
      }
      if (ui.view === "lesson" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        if (e.key === "ArrowLeft" && ui.currentQ > 1) setView("lesson", { question: ui.currentQ - 1 });
        if (e.key === "ArrowRight" && ui.currentQ < 30) setView("lesson", { question: ui.currentQ + 1 });
      }
    });

    // Wait briefly if KaTeX auto-render loads deferred
    render();
    window.addEventListener("load", () => {
      renderMath(document.getElementById("appMain"));
    });
  });
})();
