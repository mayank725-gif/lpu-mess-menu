import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  arrayUnion,
  doc,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCeeh1VLrFgcMsLwcn64FiwEo0bxKidAE8",
  authDomain: "timetable-matcher.firebaseapp.com",
  projectId: "timetable-matcher",
  storageBucket: "timetable-matcher.firebasestorage.app",
  messagingSenderId: "807219473163",
  appId: "1:807219473163:web:2031187fd2e98464fa900e",
};

const app = initializeApp(firebaseConfig, "messMenuTracker");
const db = getFirestore(app);

function detectPlatform() {
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "Android";
  if (/iPad|iPhone|iPod/.test(ua)) return "iOS";
  if (/Win/i.test(ua)) return "Windows";
  if (/Mac/i.test(ua)) return "macOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Other";
}

function detectInstallMode() {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  return standalone ? "PWA" : "Browser";
}

async function detectBatteryStatus() {
  try {
    if (typeof navigator.getBattery !== "function") return "N/A";
    const b = await navigator.getBattery();
    const pct = Math.round((b.level || 0) * 100);
    return b.charging ? `${pct}% (Charging)` : `${pct}%`;
  } catch {
    return "N/A";
  }
}

function getVisitorId() {
  let vid = localStorage.getItem("mess_visitor_id");
  if (!vid) {
    vid = "mess_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
    localStorage.setItem("mess_visitor_id", vid);
  }
  return vid;
}

function getSavedStudentLabel() {
  const name = (localStorage.getItem("mess_student_name") || "").trim();
  const hostel = (localStorage.getItem("mess_student_hostel") || "").trim();
  if (!name) return "";
  return hostel ? `${name} (${hostel})` : name;
}

function getSessionInfo(visitorId) {
  let sid = sessionStorage.getItem("mess_session_id");
  let isNew = false;
  if (!sid) {
    sid = `${visitorId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    sessionStorage.setItem("mess_session_id", sid);
    sessionStorage.setItem("mess_session_start", String(Date.now()));
    const visits = Number(localStorage.getItem("mess_visit_count") || "0") + 1;
    localStorage.setItem("mess_visit_count", String(visits));
    isNew = true;
  }
  const startMs = Number(sessionStorage.getItem("mess_session_start") || String(Date.now()));
  const visitCount = Number(localStorage.getItem("mess_visit_count") || "1");
  return { sid, isNew, startMs, visitCount };
}

function showWelcomeNamePrompt(onSaved) {
  if (localStorage.getItem("mess_student_name")) return;
  if (document.getElementById("messStudentPrompt")) return;

  const scrim = document.createElement("div");
  scrim.id = "messStudentPrompt";
  scrim.className = "sheet-scrim";
  scrim.style.cssText =
    "display:flex;position:fixed;inset:0;z-index:99999;background:rgba(9,9,11,0.82);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:16px;";

  scrim.innerHTML = `
    <div style="width:100%;max-width:380px;background:#18181b;color:#f4f4f5;border:1px solid rgba(255,255,255,0.12);border-radius:20px;padding:22px;box-shadow:0 20px 50px rgba(0,0,0,0.45);font-family:'Plus Jakarta Sans',system-ui,sans-serif;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;">
        <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:#ffffff;">Welcome to LPU Mess Menu</h3>
      </div>
      <p style="margin:0 0 14px;font-size:0.82rem;color:#a1a1aa;line-height:1.45;">
        Please enter your name once to access the hostel mess schedule &amp; reminders.
      </p>
      <form id="messNameForm" style="display:flex;flex-direction:column;gap:10px;">
        <input
          id="messNameInput"
          type="text"
          required
          minlength="2"
          maxlength="50"
          placeholder="Your Full Name *"
          style="width:100%;box-sizing:border-box;padding:11px 13px;border-radius:12px;border:1px solid rgba(255,255,255,0.16);background:#09090b;color:#ffffff;font-size:0.9rem;outline:none;"
        />
        <input
          id="messHostelInput"
          type="text"
          maxlength="30"
          placeholder="Hostel / Block (optional, e.g. BH-4)"
          style="width:100%;box-sizing:border-box;padding:11px 13px;border-radius:12px;border:1px solid rgba(255,255,255,0.12);background:#09090b;color:#ffffff;font-size:0.85rem;outline:none;"
        />
        <button
          type="submit"
          style="margin-top:4px;width:100%;padding:11px 16px;border:none;border-radius:12px;background:#f97316;color:#ffffff;font-weight:700;font-size:0.9rem;cursor:pointer;"
        >
          Continue to Mess Menu
        </button>
      </form>
    </div>
  `;

  document.body.appendChild(scrim);

  const form = document.getElementById("messNameForm");
  const nameInput = document.getElementById("messNameInput");
  const hostelInput = document.getElementById("messHostelInput");

  setTimeout(() => nameInput && nameInput.focus(), 80);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleanName = (nameInput?.value || "").trim();
    const cleanHostel = (hostelInput?.value || "").trim();
    if (cleanName.length < 2) {
      nameInput?.focus();
      return;
    }
    localStorage.setItem("mess_student_name", cleanName);
    if (cleanHostel) localStorage.setItem("mess_student_hostel", cleanHostel);
    scrim.remove();
    onSaved(cleanName, cleanHostel);
  });
}

function showPwaInstallHighlightPopup(onAction) {
  if (detectInstallMode() === "PWA") return;
  if (localStorage.getItem("mess_pwa_promo_shown") === "1") return;
  if (document.getElementById("messPwaPromoModal")) return;

  localStorage.setItem("mess_pwa_promo_shown", "1");

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent || "");
  const hasNative = Boolean(window.lpuDining?.hasNativeInstallPrompt?.());

  const scrim = document.createElement("div");
  scrim.id = "messPwaPromoModal";
  scrim.className = "sheet-scrim";
  scrim.style.cssText =
    "display:flex;position:fixed;inset:0;z-index:99999;background:rgba(9,9,11,0.84);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:16px;";

  scrim.innerHTML = `
    <div style="width:100%;max-width:390px;background:#18181b;color:#f4f4f5;border:1.5px solid rgba(249,115,22,0.75);border-radius:22px;padding:22px;box-shadow:0 0 0 4px rgba(249,115,22,0.14),0 24px 60px rgba(0,0,0,0.55);font-family:'Plus Jakarta Sans',system-ui,sans-serif;">
      <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:rgba(249,115,22,0.16);border:1px solid rgba(249,115,22,0.45);color:#fb923c;font-size:0.7rem;font-weight:800;letter-spacing:0.05em;margin-bottom:10px;">
        ★ RECOMMENDED · DOWNLOAD PWA APP
      </div>
      <h3 style="margin:0 0 6px;font-size:1.12rem;font-weight:800;color:#ffffff;">Add LPU Mess Menu to Your Home Screen</h3>
      <p style="margin:0 0 14px;font-size:0.83rem;color:#a1a1aa;line-height:1.5;">
        Download this as a lightweight app right on your phone or laptop — no Play Store needed:
      </p>
      <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;margin-bottom:16px;font-size:0.82rem;color:#e4e4e7;">
        <div>⚡ <strong>Instant launch</strong> from your Home Screen icon</div>
        <div>📶 <strong>Works 100% offline</strong> even without hostel Wi-Fi</div>
        <div>🔔 <strong>Meal timings &amp; reminders</strong> one tap away</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <button id="messPromoInstallBtn" type="button" style="width:100%;padding:12px 16px;border:none;border-radius:12px;background:linear-gradient(135deg,#f97316,#ea580c);color:#ffffff;font-weight:800;font-size:0.92rem;cursor:pointer;box-shadow:0 8px 20px rgba(249,115,22,0.35);">
          ${hasNative ? "Install App Now (1-Tap)" : (isIOS ? "How to Add on iPhone" : "Download / Install App")}
        </button>
        <button id="messPromoSkipBtn" type="button" style="width:100%;padding:10px 14px;border:1px solid rgba(255,255,255,0.12);border-radius:12px;background:transparent;color:#a1a1aa;font-weight:600;font-size:0.82rem;cursor:pointer;">
          Continue in Browser
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(scrim);

  document.getElementById("messPromoInstallBtn")?.addEventListener("click", () => {
    scrim.remove();
    const res = window.lpuDining?.triggerPwaInstall?.();
    if (!res) {
      const m = document.getElementById("installGuideModal");
      if (m) m.style.display = "flex";
    }
    onAction?.(res === "prompted" ? "install_prompted" : "install_guide_opened");
  });

  document.getElementById("messPromoSkipBtn")?.addEventListener("click", () => {
    scrim.remove();
    onAction?.("dismissed");
  });
}

(async function initMessTracker() {
  try {
    const visitorId = getVisitorId();
    const { sid, isNew, startMs, visitCount } = getSessionInfo(visitorId);
    const platform = detectPlatform();
    const installMode = detectInstallMode();
    const battery = await detectBatteryStatus();
    const displayName = getSavedStudentLabel();
    const hostel = (localStorage.getItem("mess_student_hostel") || "").trim();
    const logRef = doc(db, "mess_activity_logs", sid);

    const payload = {
      app: "mess-menu",
      sessionId: sid,
      visitorId,
      displayName,
      hostel,
      visitCount,
      platform,
      installMode,
      battery,
      lastSeenAt: serverTimestamp(),
      durationSeconds: Math.max(0, Math.round((Date.now() - startMs) / 1000)),
      events: arrayUnion({
        at: new Date().toISOString(),
        action: isNew ? "session_open" : "page_reload",
        detail: `${installMode} | Battery: ${battery}${displayName ? ` | ${displayName}` : ""}`,
      }),
    };
    if (isNew) payload.openedAt = serverTimestamp();

    setDoc(logRef, payload, { merge: true }).catch(() => {});

    const pendingKey = `mess_pending_${sid}`;
    const BATCH_FLUSH_MS = 12000;
    let flushTimer = null;
    let lastCloseSentMs = 0;

    const readPending = () => {
      try {
        const parsed = JSON.parse(sessionStorage.getItem(pendingKey) || "[]");
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    };
    const writePending = (arr) => {
      try {
        if (arr.length) sessionStorage.setItem(pendingKey, JSON.stringify(arr));
        else sessionStorage.removeItem(pendingKey);
      } catch {}
    };

    const flushBatch = (isClosing = false, extraFields = null) => {
      if (flushTimer) {
        clearTimeout(flushTimer);
        flushTimer = null;
      }
      const nowMs = Date.now();
      const shouldLogClose = isClosing && nowMs - lastCloseSentMs > 3000;
      const batch = readPending();
      if (!shouldLogClose && !extraFields && batch.length === 0) return;

      const durationSeconds = Math.max(0, Math.round((nowMs - startMs) / 1000));
      if (shouldLogClose) {
        lastCloseSentMs = nowMs;
        batch.push({
          at: new Date().toISOString(),
          action: "session_close",
          detail: `${durationSeconds}s`,
        });
      }
      writePending([]);

      const patch = Object.assign(
        {
          lastSeenAt: serverTimestamp(),
          durationSeconds,
        },
        extraFields || {}
      );
      if (shouldLogClose) patch.closedAt = serverTimestamp();
      if (batch.length) patch.events = arrayUnion(...batch);
      updateDoc(logRef, patch).catch(() => {});
    };

    const enqueueEvent = (action, detail = "") => {
      if (action !== "session_close") lastCloseSentMs = 0;
      const q = readPending();
      q.push({ at: new Date().toISOString(), action, detail });
      writePending(q);
      if (q.length >= 20) {
        flushBatch(false);
        return;
      }
      if (!flushTimer) {
        flushTimer = setTimeout(() => {
          flushTimer = null;
          flushBatch(false);
        }, BATCH_FLUSH_MS);
      }
    };

    const presentPrompt = () => {
      showWelcomeNamePrompt((savedName, savedHostel) => {
        const label = savedHostel ? `${savedName} (${savedHostel})` : savedName;
        const q = readPending();
        q.push({ at: new Date().toISOString(), action: "student_name_saved", detail: label });
        writePending(q);
        flushBatch(false, { displayName: label, hostel: savedHostel });
        showPwaInstallHighlightPopup((outcome) => {
          enqueueEvent("pwa_install_popup", outcome);
        });
      });
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", presentPrompt);
    } else {
      presentPrompt();
    }

    document.addEventListener(
      "click",
      (ev) => {
        const target = ev.target && ev.target.closest ? ev.target.closest("a, button") : null;
        if (!target || target.closest("#messStudentPrompt")) return;

        if (target.classList.contains("star-action-btn")) {
          const dish = (
            target.closest(".dish-row-tabular")?.querySelector(".row-dish-name")?.innerText || ""
          )
            .trim()
            .replace(/\s+/g, " ")
            .slice(0, 60);
          const action = target.classList.contains("starred") ? "unbookmark_dish" : "bookmark_dish";
          enqueueEvent(action, dish || "Dish");
          return;
        }

        const label = (
          target.innerText ||
          target.getAttribute("aria-label") ||
          target.getAttribute("title") ||
          target.id ||
          ""
        )
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 60);
        if (!label) return;
        enqueueEvent("click", label);
      },
      true
    );

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        flushBatch(true);
      } else if (document.visibilityState === "visible") {
        enqueueEvent("session_resume", "");
      }
    });

    window.addEventListener("pagehide", () => flushBatch(true));
  } catch (_) {}
})();
