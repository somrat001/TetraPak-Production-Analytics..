/* ==========================================================================
   TetraPak Production Analytics — V36.2 Master Upgrade Module
   Includes: 18 Core Upgrades + Animation Controls + Time Icon Fix
           + App Control URL Fix + PDF Photo Zoom + CIP Auto Layout + SavePW Fix
   ========================================================================== */
(function () {
  "use strict";
  if (window.__v36UpgradeLoaded) return;
  window.__v36UpgradeLoaded = true;

  const SAVED_CREDS_KEY = "narSavedLoginCreds_v36";
  const META_CACHE_KEY = "nar_remote_meta_cache";
  const LEGAL_LANG_KEY = "narLegalLang_v36";
  const ANIM_SETTINGS_KEY = "narAnimSettings_v36";
  const CIP_TIMES_DRAFT_KEY = "tpCipTimesDraft_v36";

  const PHOTO_ICON_SVG =
    '<svg class="v19-ico v19-ico-photo" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<rect x="2.8" y="3.8" width="18.4" height="16.4" rx="3.2" fill="rgba(56,189,248,.26)" stroke="#e0f2fe" stroke-width="1.85"/>' +
    '<circle class="v19-sun-pulse" cx="8.3" cy="9" r="2.1" fill="#fde047" stroke="#fef9c3" stroke-width="1"/>' +
    '<path d="M4.2 18.2 9.5 13l3.1 2.9 3.6-4.2 3.8 6.5H4.2Z" fill="rgba(92,245,166,.52)" stroke="#5cf5a6" stroke-width="1.5" stroke-linejoin="round"/>' +
    "</svg>";

  const DEFAULT_LEGAL = {
    termsBn: [
      "১. অ্যাপের ব্যবহার ও শর্তাবলী",
      "TetraPak Production Analytics অ্যাপটি মূলত ফ্যাক্টরি প্রোডাকশন হিসাব, লস ট্র্যাকিং, ডেইলি রিপোর্ট তৈরি এবং পারফরম্যান্স বিশ্লেষণের জন্য তৈরি করা হয়েছে। এই অ্যাপ ব্যবহার করার মাধ্যমে আপনি নিচের সব শর্তাবলীতে সম্মতি প্রদান করছেন।",
      "",
      "২. অ্যাকাউন্ট ও নিরাপত্তা",
      "• সাইন আপের জন্য বৈধ ও নিজস্ব Gmail ঠিকানা ব্যবহার করতে হবে।",
      "• আপনার পাসওয়ার্ড ও লগইন তথ্য গোপন রাখার দায়িত্ব সম্পূর্ণ আপনার।",
      "• অননুমোদিত অ্যাক্সেস, কুপন অপব্যবহার বা সিস্টেম ম্যানিপুলেশনের চেষ্টা করলে অ্যাডমিন যেকোনো সময় অ্যাকাউন্ট স্থগিত বা ব্লক করার অধিকার রাখেন।",
      "",
      "৩. প্রোডাকশন ডেটা ও রিপোর্ট",
      "অ্যাপের সব ক্যালকুলেশন আপনার দেওয়া ইনপুট ও সেটিংসের ওপর ভিত্তি করে তৈরি হয়। ফ্যাক্টরি অফিশিয়াল রিপোর্ট জমা দেওয়ার আগে সংখ্যাগুলো যাচাই করে নেওয়া আপনার দায়িত্ব।",
      "",
      "৪. ফ্রি ও পেইড ফিচার",
      "অ্যাডমিন যেকোনো সময় ফিচার লক, ফ্রি লিমিট, ট্রায়াল বা পেইড এক্সেস নীতিমালা হালনাগাদ করতে পারবেন। ইন্টারনেট চালু থাকা অবস্থায় এই পরিবর্তনগুলো তাৎক্ষণিকভাবে কার্যকর হবে।",
      "",
      "৫. মেধাস্বত্ব (Copyright)",
      "© 2026 The NAR Technologies (A Technology Division of The NAR Group). অ্যাপের ডিজাইন, কোড ও ব্র্যান্ডিং অনুমতি ছাড়া কপি বা পুনর্বিতরণ করা নিষিদ্ধ।"
    ].join("\n"),
    termsEn: [
      "1. Acceptance of Terms",
      "TetraPak Production Analytics is designed for industrial production calculation, loss tracking, daily reporting, and efficiency analysis. By creating an account or using this application, you agree to these Terms & Conditions.",
      "",
      "2. Account & Security",
      "• You must register using a valid Gmail address that belongs to you.",
      "• You are responsible for safeguarding your login credentials and password.",
      "• The NAR Technologies reserves the right to suspend or revoke access in cases of misuse, coupon abuse, or unauthorized tampering.",
      "",
      "3. Production Records & Accuracy",
      "All production summaries, efficiencies, and PDF reports are computed directly from your inputs and line settings. Please verify critical figures prior to official submission.",
      "",
      "4. Free & Paid Access",
      "Feature availability, daily calculation limits, trials, and coupon entitlements may be updated by the Administrator at any time and synchronize automatically when online.",
      "",
      "5. Intellectual Property",
      "© 2026 The NAR Technologies (A Technology Division of The NAR Group). Unauthorized copying, resale, or redistribution is strictly prohibited."
    ].join("\n"),
    privacyBn: [
      "১. আমরা কী তথ্য সংগ্রহ করি",
      "• অ্যাকাউন্ট তৈরির সময় আপনার Gmail ঠিকানা, প্রদর্শিত নাম এবং ইউজার আইডি নিরাপদভাবে Firebase Authentication-এ সংরক্ষিত হয়।",
      "• আপনার প্রোডাকশন রিপোর্ট, নোট ও ছবিগুলো সাধারণ (Offline) মোডে শুধুমাত্র আপনার ফোনের লোকাল স্টোরেজেই সংরক্ষিত থাকে।",
      "",
      "২. ক্লাউড সিংক ও অনলাইন ব্যাকআপ",
      "অ্যাডমিন প্যানেল থেকে যদি আপনার অ্যাকাউন্ট বা গ্লোবাল সিংক 'Online' করা হয়, কেবল তখনই আপনার সেভ করা রিপোর্টগুলো নিরাপদ Firebase Cloud-এ সিংক হবে যাতে ব্যাকআপ ও মনিটরিং সুবিধা পাওয়া যায়।",
      "",
      "৩. পাসওয়ার্ড নিরাপত্তা",
      "আপনার পাসওয়ার্ড সরাসরি Google Firebase সিকিউরিটি সিস্টেমে এনক্রিপ্টেড থাকে। আমরা কখনোই আপনার পাসওয়ার্ড তৃতীয় পক্ষের সাথে শেয়ার করি না।",
      "",
      "৪. ছবি ও ফাইল পারমিশন",
      "প্রোডাকশন নোট বা PDF-এ ছবি যুক্ত করার জন্য গ্যালারি অ্যাক্সেস শুধুমাত্র আপনার নির্বাচিত ছবির ক্ষেত্রেই ব্যবহৃত হয়।",
      "",
      "৫. যোগাযোগ",
      "গোপনীয়তা বা ডেটা সংক্রান্ত যেকোনো প্রশ্নের জন্য যোগাযোগ করুন: support.nar.tnt@gmail.com"
    ].join("\n"),
    privacyEn: [
      "1. Information We Collect",
      "• Your Gmail address, display name, and account ID are stored securely through Firebase Authentication for login and access control.",
      "• In default Offline mode, all production reports, notes, and attached photos stay strictly on your local device storage.",
      "",
      "2. Cloud Synchronization",
      "Saved production reports are synced to secure Firebase Firestore storage only when Cloud Sync is enabled by the Administrator globally or for your account.",
      "",
      "3. Password & Account Protection",
      "Authentication credentials are encrypted and managed by Firebase Authentication. We never sell or share your personal data with third parties.",
      "",
      "4. Photos & Storage Access",
      "Gallery and storage permissions are used strictly for attaching your chosen photos to notes/PDFs and exporting backups or PDF reports.",
      "",
      "5. Contact Us",
      "For privacy questions or account deletion requests, email: support.nar.tnt@gmail.com"
    ].join("\n")
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  /* ========================================================================
     0. ANIMATION SETTINGS HELPER (APPLIED IMMEDIATELY AT LOAD)
     ======================================================================== */
  function readAnimSettings() {
    try {
      const raw = JSON.parse(localStorage.getItem(ANIM_SETTINGS_KEY) || "null");
      if (raw && typeof raw === "object") {
        return {
          home: raw.home !== false,
          others: raw.others !== false
        };
      }
    } catch (_) {}
    return { home: true, others: true };
  }

  function applyAnimSettings(cfg) {
    const c = cfg || readAnimSettings();
    if (document.body) {
      document.body.classList.toggle("v36-anim-home-off", !c.home);
      document.body.classList.toggle("v36-anim-others-off", !c.others);
    }
    return c;
  }

  function saveAnimSettings(cfg) {
    const clean = { home: Boolean(cfg.home), others: Boolean(cfg.others) };
    try { localStorage.setItem(ANIM_SETTINGS_KEY, JSON.stringify(clean)); } catch (_) {}
    return applyAnimSettings(clean);
  }

  applyAnimSettings();

  /* ========================================================================
     1. INJECT SCOPED CSS (ZERO OVERWRITE OF EXISTING WELCOME/APP DESIGN)
     ======================================================================== */
  function injectStyles() {
    if (document.getElementById("v36-upgrade-style")) return;
    const st = document.createElement("style");
    st.id = "v36-upgrade-style";
    st.textContent = `
      /* --- BRIGHT VISIBLE CLOCK & CALENDAR ICONS ON DARK INPUTS --- */
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="time"],
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="date"],
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="month"] {
        color-scheme: dark !important;
      }
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="time"]::-webkit-calendar-picker-indicator,
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="date"]::-webkit-calendar-picker-indicator,
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="month"]::-webkit-calendar-picker-indicator {
        filter: invert(84%) sepia(42%) saturate(950%) hue-rotate(155deg) brightness(115%) contrast(105%) !important;
        opacity: 1 !important;
        cursor: pointer !important;
      }
      body[data-theme="arctic"] input[type="time"]::-webkit-calendar-picker-indicator,
      body[data-theme="champagne"] input[type="time"]::-webkit-calendar-picker-indicator {
        filter: none !important;
        opacity: 1 !important;
      }

      /* --- PRODUCTION PAGE: CIP START & CIP STOP PAIR CELL --- */
      .v36-cip-time-cell {
        min-width: 0 !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: flex-end !important;
      }
      .v36-cip-pair {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 6px !important;
        width: 100% !important;
      }
      .v36-cip-field {
        min-width: 0 !important;
        display: flex !important;
        flex-direction: column !important;
      }
      html body #production .v36-cip-field label {
        font-size: 10.5px !important;
        padding: 3px 6px !important;
        margin-bottom: 5px !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        max-width: 100% !important;
      }
      html body #production .v36-cip-field input[type="time"] {
        width: 100% !important;
        min-width: 0 !important;
        padding: 9px 4px !important;
        font-size: 12px !important;
        box-sizing: border-box !important;
      }

      /* --- FULLSCREEN PDF PHOTO ZOOM LIGHTBOX --- */
      #v36PhotoZoomModal {
        position: fixed !important;
        inset: 0 !important;
        z-index: 200350 !important;
        background: rgba(2, 10, 26, 0.96) !important;
        backdrop-filter: blur(8px) !important;
        display: flex !important;
        flex-direction: column !important;
      }
      #v36PhotoZoomModal[hidden] { display: none !important; }
      .v36-pz-bar {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 8px !important;
        padding: max(12px, env(safe-area-inset-top, 10px)) 12px 10px !important;
        background: linear-gradient(110deg, #06204e, #0a428f) !important;
        border-bottom: 1.6px solid #2ef2a9 !important;
        flex: 0 0 auto !important;
      }
      .v36-pz-controls {
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
      }
      .v36-pz-btn {
        min-width: 38px !important;
        height: 36px !important;
        padding: 0 11px !important;
        border-radius: 9px !important;
        border: 1.3px solid #38bdf8 !important;
        background: rgba(8, 28, 66, 0.9) !important;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        font-size: 15px !important;
        font-weight: 900 !important;
        cursor: pointer !important;
        touch-action: manipulation !important;
      }
      .v36-pz-val {
        font-size: 12.5px !important;
        min-width: 58px !important;
      }
      .v36-pz-close {
        background: #b91c1c !important;
        border-color: #fca5a5 !important;
        font-size: 13px !important;
        padding: 0 13px !important;
      }
      .v36-pz-stage {
        flex: 1 1 auto !important;
        overflow: auto !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        padding: 16px !important;
        touch-action: pan-x pan-y !important;
        -webkit-overflow-scrolling: touch !important;
      }
      .v36-pz-inner {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        min-width: 100%;
        min-height: 100%;
      }
      #v36PhotoZoomImg {
        display: block !important;
        max-width: none !important;
        max-height: none !important;
        border-radius: 8px !important;
        box-shadow: 0 10px 36px rgba(0, 0, 0, 0.65) !important;
        user-select: none !important;
        -webkit-user-select: none !important;
        transition: width 0.12s ease !important;
      }
      .v36-pz-hint {
        text-align: center !important;
        padding: 7px 10px max(9px, env(safe-area-inset-bottom, 8px)) !important;
        font-size: 11.5px !important;
        font-weight: 700 !important;
        color: #93c5fd !important;
        background: #04122b !important;
        border-top: 1px solid rgba(56, 189, 248, 0.25) !important;
      }

      /* --- HEADER SETTING 3-TAB BAR & ANIMATION SWITCH PANEL --- */
      #headerSettingPage .tp-hdr-mode-tabs {
        display: grid !important;
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
        gap: 6px !important;
      }
      #headerSettingPage .tp-hdr-mode-tab {
        min-width: 0 !important;
        padding: 9px 4px !important;
        font-size: 11.5px !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }
      .v36-anim-panel {
        margin-top: 12px;
        display: grid;
        gap: 10px;
      }
      .v36-anim-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 13px 14px;
        border-radius: 13px;
        background: #0d254e;
        border: 1.4px solid rgba(56, 189, 248, 0.42);
      }
      body[data-theme="arctic"] .v36-anim-card,
      body[data-theme="champagne"] .v36-anim-card {
        background: #f4f8fd;
        border-color: #b8cfee;
      }
      .v36-anim-info { min-width: 0; flex: 1; }
      .v36-anim-info b {
        display: block;
        font-size: 14px;
        font-weight: 900;
        color: #ffffff;
        margin-bottom: 3px;
      }
      body[data-theme="arctic"] .v36-anim-info b,
      body[data-theme="champagne"] .v36-anim-info b { color: #102a52 !important; }
      .v36-anim-info small {
        display: block;
        font-size: 11.5px;
        line-height: 1.4;
        color: #c6dff8;
        font-weight: 600;
      }
      body[data-theme="arctic"] .v36-anim-info small,
      body[data-theme="champagne"] .v36-anim-info small { color: #466083 !important; }
      .v36-toggle {
        position: relative;
        display: inline-flex;
        align-items: center;
        cursor: pointer;
        flex: 0 0 auto;
        margin: 0 !important;
        padding: 0 !important;
        background: transparent !important;
        border: 0 !important;
        box-shadow: none !important;
      }
      .v36-toggle input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
      .v36-toggle-track {
        width: 50px;
        height: 28px;
        border-radius: 28px;
        background: #334155;
        border: 1.5px solid #64748b;
        position: relative;
        transition: background .18s ease, border-color .18s ease;
        display: block;
      }
      .v36-toggle-track::after {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 21px;
        height: 21px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
        transition: transform .18s ease;
      }
      .v36-toggle input:checked + .v36-toggle-track {
        background: linear-gradient(120deg, #059669, #10b981);
        border-color: #6ee7b7;
      }
      .v36-toggle input:checked + .v36-toggle-track::after { transform: translateX(22px); }
      .v36-anim-status-bar {
        padding: 9px 12px;
        border-radius: 10px;
        background: rgba(16, 185, 129, 0.14);
        border: 1.2px solid #34d399;
        color: #6ee7b7 !important;
        font-size: 12px;
        font-weight: 800;
        text-align: center;
      }

      /* --- ANIMATION KILL SWITCHES --- */
      body.v36-anim-home-off #home .dashboard-kpis,
      body.v36-anim-home-off #home .dashboard-kpis *,
      body.v36-anim-home-off #home .dashboard-kpis *::before,
      body.v36-anim-home-off #home .dashboard-kpis *::after,
      body.v36-anim-home-off #home .tp-neon-panel,
      body.v36-anim-home-off #home .tp-neon-panel *,
      body.v36-anim-home-off #home .tp-neon-panel *::before,
      body.v36-anim-home-off #home .tp-neon-panel *::after {
        animation: none !important;
        animation-play-state: paused !important;
        transition: none !important;
      }
      body.v36-anim-others-off header.tp-header,
      body.v36-anim-others-off header.tp-header *,
      body.v36-anim-others-off header.tp-header *::before,
      body.v36-anim-others-off header.tp-header *::after,
      body.v36-anim-others-off nav.tp-bottom-nav,
      body.v36-anim-others-off nav.tp-bottom-nav *,
      body.v36-anim-others-off nav.tp-bottom-nav *::before,
      body.v36-anim-others-off nav.tp-bottom-nav *::after,
      body.v36-anim-others-off #home .tp-home-pill-row,
      body.v36-anim-others-off #home .tp-home-pill-row *,
      body.v36-anim-others-off #home .tp-entry-actions,
      body.v36-anim-others-off #home .tp-entry-actions *,
      body.v36-anim-others-off #home .recent-card,
      body.v36-anim-others-off #home .recent-card *,
      body.v36-anim-others-off #home .new-home-content,
      body.v36-anim-others-off #home .new-home-content *,
      body.v36-anim-others-off #production,
      body.v36-anim-others-off #production *,
      body.v36-anim-others-off #tpreport,
      body.v36-anim-others-off #tpreport *,
      body.v36-anim-others-off #settings,
      body.v36-anim-others-off #settings *,
      body.v36-anim-others-off #notes,
      body.v36-anim-others-off #notes *,
      body.v36-anim-others-off #prodSummary,
      body.v36-anim-others-off #prodSummary *,
      body.v36-anim-others-off #history,
      body.v36-anim-others-off #history *,
      body.v36-anim-others-off #tpMiniCalc,
      body.v36-anim-others-off #tpMiniCalc *,
      body.v36-anim-others-off #welcomeGate,
      body.v36-anim-others-off #welcomeGate *,
      body.v36-anim-others-off footer,
      body.v36-anim-others-off footer * {
        animation: none !important;
        animation-play-state: paused !important;
        transition: none !important;
      }
      body.v36-anim-home-off.v36-anim-others-off *,
      body.v36-anim-home-off.v36-anim-others-off *::before,
      body.v36-anim-home-off.v36-anim-others-off *::after {
        animation: none !important;
        animation-play-state: paused !important;
        transition: none !important;
      }

      /* Sign Up T&C checkbox row */
      .v36-tc-row{display:flex;align-items:flex-start;gap:9px;margin:2px 0 10px;padding:8px 10px;border-radius:11px;background:#f0f7ff;border:1.5px solid #bfd7f7;text-align:left;transition:border-color .2s}
      .v36-tc-row.v36-shake{animation:v36Shake .36s ease;border-color:#dc2626!important;background:#fff1f2!important}
      .v36-tc-row input[type="checkbox"]{width:19px!important;height:19px!important;min-width:19px!important;margin:1px 0 0!important;accent-color:#0a4bb8;cursor:pointer;flex:0 0 19px}
      .v36-tc-label{font-size:12.5px!important;line-height:1.45!important;color:#0b2454!important;-webkit-text-fill-color:#0b2454!important;font-weight:700!important;margin:0!important;display:block!important;padding:0!important;background:transparent!important}
      .v36-tc-link{background:transparent!important;border:0!important;padding:0!important;margin:0!important;color:#0b57d0!important;-webkit-text-fill-color:#0b57d0!important;text-decoration:underline!important;font-weight:900!important;font-size:12.5px!important;cursor:pointer;display:inline!important}
      .v36-tc-err{margin:-6px 0 10px;font-size:12px;font-weight:800;color:#b91c1c;text-align:left;padding-left:4px}
      @keyframes v36Shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}50%{transform:translateX(6px)}75%{transform:translateX(-4px)}}

      /* Saved Accounts Autofill Dropdown on Login Email */
      .v36-email-anchor{position:relative}
      .v36-saved-dd{position:absolute;left:0;right:0;top:100%;margin-top:-10px;z-index:100080;background:#ffffff;border:1.8px solid #1d64d4;border-radius:12px;box-shadow:0 12px 28px rgba(4,24,68,.24);overflow:hidden;max-height:210px;overflow-y:auto}
      .v36-saved-dd-head{padding:6px 11px;background:#edf5ff;color:#0a357d!important;-webkit-text-fill-color:#0a357d!important;font-size:11px;font-weight:800;border-bottom:1px solid #d0e2fb;display:flex;justify-content:space-between;align-items:center}
      .v36-saved-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-bottom:1px solid #eef3fa;cursor:pointer;background:#fff;transition:background .12s}
      .v36-saved-item:last-child{border-bottom:0}
      .v36-saved-item:hover,.v36-saved-item:active{background:#f0f7ff}
      .v36-saved-main{min-width:0;flex:1;text-align:left}
      html body #welcomeGate .v36-saved-mail{display:block;font-size:13px;font-weight:800;color:#0a3d91!important;-webkit-text-fill-color:#0a3d91!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:1!important}
      html body #welcomeGate .v36-saved-dots{display:block;font-size:12px;letter-spacing:2px;color:#334155!important;-webkit-text-fill-color:#334155!important;font-weight:900;margin-top:1px;opacity:1!important}
      .v36-saved-del{flex:0 0 26px;width:26px;height:26px;border-radius:7px;border:0;background:#fee2e2!important;color:#b91c1c!important;-webkit-text-fill-color:#b91c1c!important;font-size:16px;font-weight:900;padding:0;line-height:1}

      /* Save Password Prompt Modal (CRISP HIGH-CONTRAST GMAIL COLOR FIX) */
      html body #v36SavePwModal{position:fixed!important;inset:0!important;z-index:200150!important;background:rgba(3,12,32,.76)!important;backdrop-filter:blur(5px)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important}
      html body #v36SavePwModal[hidden]{display:none!important}
      html body #v36SavePwModal .v36-savepw-box{width:min(380px,100%)!important;background:#ffffff!important;color:#0b214f!important;border-radius:18px!important;padding:18px!important;border:2px solid #1976d2!important;box-shadow:0 18px 46px rgba(0,0,0,.45)!important}
      html body #v36SavePwModal .v36-savepw-box h3{margin:0 0 8px!important;font-size:16px!important;font-weight:900!important;color:#072a6b!important;-webkit-text-fill-color:#072a6b!important;background:transparent!important;border:0!important;padding:0!important;box-shadow:none!important}
      html body #v36SavePwModal .v36-savepw-box p{margin:0 0 12px!important;font-size:13px!important;line-height:1.45!important;color:#243b63!important;-webkit-text-fill-color:#243b63!important;font-weight:700!important}
      html body #v36SavePwModal .v36-savepw-preview{padding:10px 12px!important;border-radius:11px!important;background:#e8f2ff!important;border:1.5px solid #93c5fd!important;margin-bottom:13px!important}
      html body #v36SavePwModal #v36SpEmail,
      html body #v36SavePwModal .v36-sp-email-val{display:block!important;font-size:14px!important;font-weight:900!important;color:#0a3d91!important;-webkit-text-fill-color:#0a3d91!important;background:transparent!important;border:0!important;padding:0!important;margin:0 0 3px!important;box-shadow:none!important;word-break:break-all!important;opacity:1!important}
      html body #v36SavePwModal .v36-sp-dots{display:block!important;font-size:12.5px!important;letter-spacing:2.5px!important;color:#334155!important;-webkit-text-fill-color:#334155!important;font-weight:900!important;opacity:1!important}
      html body #v36SavePwModal .v36-savepw-btns{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}
      html body #v36SavePwModal .v36-savepw-btns button{padding:11px!important;border-radius:10px!important;font-size:13px!important;font-weight:800!important;border:0!important}
      html body #v36SavePwModal .v36-btn-save{background:linear-gradient(100deg,#063288,#0a57c7)!important;color:#ffffff!important;-webkit-text-fill-color:#ffffff!important}
      html body #v36SavePwModal .v36-btn-no{background:#e2ecf8!important;color:#1b3661!important;-webkit-text-fill-color:#1b3661!important}

      /* Fullscreen Terms & Privacy Modal */
      #v36LegalModal{position:fixed;inset:0;z-index:200200;background:#05142e;color:#f1f7ff;display:flex;flex-direction:column}
      #v36LegalModal[hidden]{display:none!important}
      .v36-legal-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:max(12px,env(safe-area-inset-top,10px)) 12px 11px;background:linear-gradient(110deg,#062254,#0a4594);border-bottom:2px solid #2ef2a9;flex:0 0 auto}
      .v36-legal-back{display:inline-flex;align-items:center;gap:5px;padding:8px 12px;border-radius:10px;background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.35)!important;color:#ffffff!important;font-size:12.5px;font-weight:800;white-space:nowrap}
      .v36-lang-switch{display:inline-flex;background:rgba(3,14,36,.65);border:1.4px solid #38bdf8;border-radius:20px;padding:3px;gap:3px;flex:0 0 auto}
      .v36-lang-switch button{padding:5px 11px;border-radius:16px;border:0;background:transparent!important;color:#cfe4ff!important;font-size:11.5px;font-weight:800}
      .v36-lang-switch button.active{background:linear-gradient(120deg,#059669,#10b981)!important;color:#ffffff!important;box-shadow:0 2px 8px rgba(16,185,129,.4)}
      .v36-legal-scroll{flex:1;overflow-y:auto;padding:16px 14px 24px}
      .v36-legal-card{max-width:640px;margin:0 auto;background:linear-gradient(155deg,#0b2149,#071633);border:1.4px solid rgba(56,189,248,.4);border-radius:16px;padding:18px 16px;box-shadow:0 10px 28px rgba(0,0,0,.4)}
      .v36-legal-title{margin:0 0 4px;font-size:19px;font-weight:900;color:#4ef2c2!important}
      .v36-legal-sub{margin:0 0 14px;font-size:11.5px;color:#9cc2e8!important;font-weight:700}
      .v36-legal-body{white-space:pre-wrap;font-size:13.5px;line-height:1.68;color:#eaf4ff!important;font-weight:600}
      .v36-legal-foot{padding:11px 14px max(12px,env(safe-area-inset-bottom,10px));background:#061a3d;border-top:1.5px solid rgba(56,189,248,.35);display:flex;justify-content:center;flex:0 0 auto}
      .v36-legal-foot[hidden]{display:none!important}
      .v36-agree-btn{width:100%;max-width:440px;padding:13px 16px;border-radius:12px;border:1.5px solid #6ee7b7!important;background:linear-gradient(120deg,#047857,#10b981)!important;color:#ffffff!important;font-size:14.5px;font-weight:900;box-shadow:0 4px 16px rgba(16,185,129,.35)}

      /* Extra Stop Time (+05 min) underneath 0 min */
      .v36-extra-min{display:block;font-size:12.5px;font-weight:900;color:#22c55e!important;margin-top:2px;letter-spacing:.3px}

      /* Saved Files Search + Machine Filter side-by-side */
      .v36-filter-bar{display:grid;grid-template-columns:1.35fr 0.95fr;gap:8px;margin:0 0 10px}
      .v36-filter-bar input,.v36-filter-bar select{min-height:40px;padding:8px 10px!important;font-size:13px!important;font-weight:700!important;border-radius:10px!important}
      .v36-filter-count{font-size:11.5px;font-weight:800;color:#4ef2c2!important;margin:-4px 0 8px}

      /* Calculator zero-double-click touch-action & 4-col row 5 fix */
      #tpMiniCalc .mini-calc-keys button,#tpMiniCalc .v23-calc-iconbtn{touch-action:manipulation!important;user-select:none!important;-webkit-user-select:none!important;-webkit-tap-highlight-color:transparent!important}
      #tpMiniCalc .v23-ck-eq{grid-column:auto!important}

      /* Help & User Guide right-side Formula Button & Panel */
      .v36-help-head-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
      .v36-help-head-row h2{margin:0!important}
      .v36-formula-btn{padding:8px 14px!important;border-radius:10px!important;background:linear-gradient(120deg,#088a68,#10b981)!important;color:#ffffff!important;border:1.4px solid #6ee7b7!important;font-size:13px!important;font-weight:900!important;white-space:nowrap;box-shadow:0 3px 10px rgba(16,185,129,.32)}
      .v36-formula-tabs{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:0 0 12px}
      .v36-formula-tab{padding:10px 8px!important;border-radius:10px!important;background:#0e2752!important;color:#cfe4ff!important;border:1.3px solid #38bdf8!important;font-size:12.5px!important;font-weight:800!important}
      .v36-formula-tab.active{background:linear-gradient(120deg,#075985,#0284c7)!important;color:#ffffff!important;border-color:#7dd3fc!important;box-shadow:0 3px 12px rgba(56,189,248,.35)}
      .v36-formula-card{background:#0b2248;border:1.3px solid rgba(56,189,248,.38);border-radius:12px;padding:11px 12px;margin:9px 0}
      .v36-formula-card h4{margin:0 0 7px;font-size:14px;font-weight:900;color:#4ef2c2!important;display:flex;justify-content:space-between;align-items:center;gap:6px}
      .v36-formula-card ul{margin:0;padding-left:18px;font-size:12.5px;line-height:1.58;color:#e6f2ff}
      .v36-formula-card li{margin-bottom:3px}
      body[data-theme="arctic"] .v36-formula-card,body[data-theme="champagne"] .v36-formula-card{background:#f5f8fc;border-color:#b8cfee}
      body[data-theme="arctic"] .v36-formula-card h4,body[data-theme="champagne"] .v36-formula-card h4{color:#0b468c!important}
      body[data-theme="arctic"] .v36-formula-card ul,body[data-theme="champagne"] .v36-formula-card ul{color:#142b4f!important}

      /* Admin Cloud Sync, Legal Editor & User Reports Modal */
      .v36-sync-switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 13px;border-radius:12px;background:#0c254d;border:1.4px solid #38bdf8;margin:8px 0}
      .v36-sync-pill{padding:4px 10px;border-radius:20px;font-size:11.5px;font-weight:900;white-space:nowrap}
      .v36-sync-pill.on{background:#059669;color:#fff}
      .v36-sync-pill.off{background:#334155;color:#e2e8f0}
      .v36-legal-ed-tabs{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:8px 0}
      .v36-legal-ed-tabs button{padding:8px 6px!important;font-size:11.5px!important;border-radius:9px!important;background:#102a56!important;color:#dbeafe!important;border:1.2px solid #38bdf8!important;font-weight:800!important}
      .v36-legal-ed-tabs button.active{background:linear-gradient(120deg,#059669,#10b981)!important;color:#fff!important;border-color:#6ee7b7!important}
      .v36-user-cloud-row{padding:11px;border-radius:12px;background:#0c234a;border:1.3px solid rgba(56,189,248,.38);margin:8px 0}
      .v36-user-cloud-controls{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;margin-top:8px}
      #v36AdminReportsModal{position:fixed;inset:0;z-index:200180;background:rgba(3,12,32,.84);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:14px}
      #v36AdminReportsModal[hidden]{display:none!important}
      .v36-ar-box{width:min(540px,100%);max-height:84vh;display:flex;flex-direction:column;background:#091b3b;border:1.6px solid #38bdf8;border-radius:18px;overflow:hidden;color:#fff}
      .v36-ar-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:linear-gradient(110deg,#07265c,#0a4894);border-bottom:1.5px solid #2ef2a9}
      .v36-ar-list{padding:12px;overflow-y:auto;flex:1}
    `;
    document.head.appendChild(st);
  }

  /* ========================================================================
     1B. HEADER SETTING -> ANIMATION TAB (HOME PAGE + OTHERS ON/OFF)
     ======================================================================== */
  function patchHeaderAnimationSetting() {
    const hsPage = document.getElementById("headerSettingPage");
    if (!hsPage || document.getElementById("tpHdrTabAnim")) return;

    const tabsWrap = hsPage.querySelector(".tp-hdr-mode-tabs");
    const sizePanel = document.getElementById("tpHeaderSizePanel");
    if (!tabsWrap || !sizePanel) return;

    const hsOpt = document.querySelector('#settingsHome button[onclick*="headerSettingPage"] span:not(.chevron)');
    if (hsOpt) hsOpt.textContent = "Header Icon (12), Header Size & Animation Settings";

    const animTab = document.createElement("button");
    animTab.type = "button";
    animTab.id = "tpHdrTabAnim";
    animTab.className = "tp-hdr-mode-tab";
    animTab.textContent = "✨ Animation";
    animTab.onclick = () => window.switchHeaderSettingCategory("anim");
    tabsWrap.appendChild(animTab);

    const animPanel = document.createElement("div");
    animPanel.id = "tpHeaderAnimPanel";
    animPanel.className = "v36-anim-panel";
    animPanel.hidden = true;
    animPanel.innerHTML =
      '<div class="v36-anim-status-bar" id="v36AnimStatusBar">All Animations ON</div>' +
      '<div class="v36-anim-card">' +
      '  <div class="v36-anim-info">' +
      "    <b>Home Page Animation</b>" +
      "    <small>Home পেজের ৪টি KPI কার্ড ও নিচের ২টি ডায়াগ্রামের অ্যানিমেশন অন/অফ করুন।</small>" +
      "  </div>" +
      '  <label class="v36-toggle" aria-label="Home Page Animation">' +
      '    <input type="checkbox" id="v36AnimHomeToggle">' +
      '    <span class="v36-toggle-track"></span>' +
      "  </label>" +
      "</div>" +
      '<div class="v36-anim-card">' +
      '  <div class="v36-anim-info">' +
      "    <b>Others Animation</b>" +
      "    <small>Home পেজের ৪টি KPI ও ২টি ডায়াগ্রাম বাদে অ্যাপের বাকি সব অ্যানিমেশন অন/অফ করুন।</small>" +
      "  </div>" +
      '  <label class="v36-toggle" aria-label="Others Animation">' +
      '    <input type="checkbox" id="v36AnimOthersToggle">' +
      '    <span class="v36-toggle-track"></span>' +
      "  </label>" +
      "</div>" +
      '<div class="actions" style="margin-top:4px">' +
      '  <button type="button" class="secondary" id="v36AnimAllOffBtn">⚡ Turn Off All (Low CPU)</button>' +
      '  <button type="button" class="primary" id="v36AnimAllOnBtn">✨ Reset Default (All ON)</button>' +
      "</div>";

    sizePanel.parentNode.insertBefore(animPanel, sizePanel.nextSibling);

    const homeCb = document.getElementById("v36AnimHomeToggle");
    const othersCb = document.getElementById("v36AnimOthersToggle");
    const statusBar = document.getElementById("v36AnimStatusBar");

    function syncAnimUI() {
      const cfg = readAnimSettings();
      homeCb.checked = cfg.home;
      othersCb.checked = cfg.others;
      if (cfg.home && cfg.others) statusBar.textContent = "✨ All Animations ON (Default)";
      else if (cfg.home && !cfg.others) statusBar.textContent = "📊 Home Page (4 KPI + 2 Diagrams) Only — Others OFF";
      else if (!cfg.home && cfg.others) statusBar.textContent = "🎯 Others Animation ON — Home Page Animation OFF";
      else statusBar.textContent = "⚡ All Animations OFF — Maximum CPU & Battery Saver";
      applyAnimSettings(cfg);
    }

    homeCb.onchange = () => { saveAnimSettings({ home: homeCb.checked, others: othersCb.checked }); syncAnimUI(); };
    othersCb.onchange = () => { saveAnimSettings({ home: homeCb.checked, others: othersCb.checked }); syncAnimUI(); };
    document.getElementById("v36AnimAllOffBtn").onclick = () => { saveAnimSettings({ home: false, others: false }); syncAnimUI(); };
    document.getElementById("v36AnimAllOnBtn").onclick = () => { saveAnimSettings({ home: true, others: true }); syncAnimUI(); };

    const origSwitch = window.switchHeaderSettingCategory;
    window.switchHeaderSettingCategory = function (cat) {
      const iconTab = document.getElementById("tpHdrTabIcon");
      const sizeTab = document.getElementById("tpHdrTabSize");
      const designPanel = document.getElementById("tpHeaderDesignPanel");

      if (cat === "anim") {
        if (iconTab) iconTab.classList.remove("active");
        if (sizeTab) sizeTab.classList.remove("active");
        animTab.classList.add("active");
        if (designPanel) designPanel.hidden = true;
        if (sizePanel) sizePanel.hidden = true;
        animPanel.hidden = false;
        syncAnimUI();
        return;
      }

      animTab.classList.remove("active");
      animPanel.hidden = true;
      if (typeof origSwitch === "function") {
        origSwitch(cat);
      } else {
        const isSize = cat === "size";
        if (iconTab) iconTab.classList.toggle("active", !isSize);
        if (sizeTab) sizeTab.classList.toggle("active", isSize);
        if (designPanel) designPanel.hidden = isSize;
        if (sizePanel) sizePanel.hidden = !isSize;
      }
    };

    syncAnimUI();
  }

  /* ========================================================================
     1C. PRODUCTION PAGE: CIP START/STOP + CIP INCLUDED MINUTE + COUNTER REORDER
     ======================================================================== */
  function calcTimeDiffMins(startStr, stopStr) {
    if (!startStr || !stopStr) return null;
    if (typeof window.mins === "function") return window.mins(startStr, stopStr);
    const p1 = String(startStr).split(":").map(Number);
    const p2 = String(stopStr).split(":").map(Number);
    if (p1.length < 2 || p2.length < 2 || !p1.every(Number.isFinite) || !p2.every(Number.isFinite)) return null;
    let d = p2[0] * 60 + p2[1] - (p1[0] * 60 + p1[1]);
    if (d < 0) d += 1440;
    return Math.max(0, d);
  }

  function patchProductionCipAndGrid() {
    const cipInput = document.getElementById("cipMinutes");
    const oldInput = document.getElementById("oldCounter");
    const curInput = document.getElementById("counter");
    if (!cipInput || !oldInput || !curInput || document.getElementById("v36CipTimeCell")) return;

    const grid = cipInput.closest(".grid");
    const cipCell = cipInput.closest("div");
    const oldCell = oldInput.closest("div");
    const curCell = curInput.closest("div");
    const speedWrap = document.getElementById("speedWrap");
    if (!grid || !cipCell || !oldCell || !curCell) return;

    const cipLabel = cipCell.querySelector("label");
    if (cipLabel) cipLabel.textContent = "CIP Included Minute";

    const cipTimeCell = document.createElement("div");
    cipTimeCell.id = "v36CipTimeCell";
    cipTimeCell.className = "v36-cip-time-cell";
    cipTimeCell.innerHTML =
      '<div class="v36-cip-pair">' +
      '  <div class="v36-cip-field">' +
      '    <label for="v36CipStart">CIP Start</label>' +
      '    <input id="v36CipStart" type="time">' +
      "  </div>" +
      '  <div class="v36-cip-field">' +
      '    <label for="v36CipStop">CIP Stop</label>' +
      '    <input id="v36CipStop" type="time">' +
      "  </div>" +
      "</div>";

    grid.insertBefore(cipTimeCell, cipCell);
    grid.appendChild(oldCell);
    grid.appendChild(curCell);
    if (speedWrap) grid.appendChild(speedWrap);

    const startEl = document.getElementById("v36CipStart");
    const stopEl = document.getElementById("v36CipStop");

    function saveCipDraft() {
      try {
        localStorage.setItem(CIP_TIMES_DRAFT_KEY, JSON.stringify({
          start: startEl.value || "",
          stop: stopEl.value || ""
        }));
      } catch (_) {}
    }

    function onCipTimeChange() {
      saveCipDraft();
      const s = (startEl.value || "").trim();
      const e = (stopEl.value || "").trim();
      if (s && e) {
        const diff = calcTimeDiffMins(s, e);
        if (diff !== null) {
          cipInput.value = String(diff);
          cipInput.dispatchEvent(new Event("input", { bubbles: true }));
          if (typeof window.calculate === "function") window.calculate();
          if (typeof window.saveProductionDraft === "function") window.saveProductionDraft();
        }
      } else if (!s && !e) {
        cipInput.value = "0";
        cipInput.dispatchEvent(new Event("input", { bubbles: true }));
        if (typeof window.calculate === "function") window.calculate();
        if (typeof window.saveProductionDraft === "function") window.saveProductionDraft();
      }
    }

    startEl.addEventListener("input", onCipTimeChange);
    startEl.addEventListener("change", onCipTimeChange);
    stopEl.addEventListener("input", onCipTimeChange);
    stopEl.addEventListener("change", onCipTimeChange);

    try {
      const saved = JSON.parse(localStorage.getItem(CIP_TIMES_DRAFT_KEY) || "null");
      if (saved && typeof saved === "object") {
        if (saved.start) startEl.value = saved.start;
        if (saved.stop) stopEl.value = saved.stop;
        if (saved.start && saved.stop) {
          const d = calcTimeDiffMins(saved.start, saved.stop);
          if (d !== null) cipInput.value = String(d);
        }
      }
    } catch (_) {}

    const origReset = window.resetForm;
    if (typeof origReset === "function" && !origReset.__v36CipResetWrapped) {
      const wrappedReset = function () {
        if (startEl) startEl.value = "";
        if (stopEl) stopEl.value = "";
        try { localStorage.removeItem(CIP_TIMES_DRAFT_KEY); } catch (_) {}
        return origReset.apply(this, arguments);
      };
      wrappedReset.__v36CipResetWrapped = true;
      window.resetForm = wrappedReset;
    }
  }

  /* ========================================================================
     1D. FULLSCREEN PDF PHOTO ZOOM LIGHTBOX
     ======================================================================== */
  let pzScale = 1;
  let pzBaseWidth = 320;

  function ensurePhotoZoomModal() {
    if (document.getElementById("v36PhotoZoomModal")) return;
    const m = document.createElement("div");
    m.id = "v36PhotoZoomModal";
    m.hidden = true;
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML =
      '<div class="v36-pz-bar">' +
      '  <div class="v36-pz-controls">' +
      '    <button type="button" class="v36-pz-btn" id="v36PzOut" aria-label="Zoom out">−</button>' +
      '    <button type="button" class="v36-pz-btn v36-pz-val" id="v36PzReset" aria-label="Reset zoom">100%</button>' +
      '    <button type="button" class="v36-pz-btn" id="v36PzIn" aria-label="Zoom in">+</button>' +
      "  </div>" +
      '  <button type="button" class="v36-pz-btn v36-pz-close" id="v36PzClose">✕ Close</button>' +
      "</div>" +
      '<div class="v36-pz-stage" id="v36PzStage">' +
      '  <div class="v36-pz-inner"><img id="v36PhotoZoomImg" alt="Zoomed photo"></div>' +
      "</div>" +
      '<div class="v36-pz-hint">Pinch, Double-Tap অথবা + / − বাটন দিয়ে Zoom In / Out করুন</div>';
    document.body.appendChild(m);

    const img = document.getElementById("v36PhotoZoomImg");
    const stage = document.getElementById("v36PzStage");
    const valBtn = document.getElementById("v36PzReset");

    function applyZoom(nextScale) {
      pzScale = Math.max(0.5, Math.min(4.5, Number(nextScale) || 1));
      img.style.width = Math.round(pzBaseWidth * pzScale) + "px";
      img.style.height = "auto";
      valBtn.textContent = Math.round(pzScale * 100) + "%";
    }

    document.getElementById("v36PzOut").onclick = () => applyZoom(pzScale - 0.35);
    document.getElementById("v36PzIn").onclick = () => applyZoom(pzScale + 0.35);
    valBtn.onclick = () => applyZoom(1);
    document.getElementById("v36PzClose").onclick = () => { m.hidden = true; };

    let lastTap = 0;
    img.addEventListener("touchend", (e) => {
      if (e.touches.length > 0) return;
      const now = Date.now();
      if (now - lastTap < 280) {
        e.preventDefault();
        applyZoom(pzScale > 1.3 ? 1 : 2.2);
      }
      lastTap = now;
    });
    img.addEventListener("dblclick", () => applyZoom(pzScale > 1.3 ? 1 : 2.2));

    let pinchStartDist = 0;
    let pinchStartScale = 1;
    stage.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        pinchStartScale = pzScale;
      }
    }, { passive: true });
    stage.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && pinchStartDist > 10) {
        e.preventDefault();
        const curDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        applyZoom(pinchStartScale * (curDist / pinchStartDist));
      }
    }, { passive: false });

    window.__v36SetPhotoZoom = applyZoom;
  }

  window.v36OpenPhotoZoom = function (src) {
    if (!src) return;
    ensurePhotoZoomModal();
    const m = document.getElementById("v36PhotoZoomModal");
    const img = document.getElementById("v36PhotoZoomImg");
    pzBaseWidth = Math.max(240, Math.min(window.innerWidth - 36, 560));
    img.src = src;
    m.hidden = false;
    if (typeof window.__v36SetPhotoZoom === "function") window.__v36SetPhotoZoom(1);
  };

  /* ========================================================================
     2. SAVED CREDENTIALS (AUTO-FILL DROPDOWN & SAVE PASSWORD PROMPT)
     ======================================================================== */
  function readSavedCreds() {
    try {
      const raw = localStorage.getItem(SAVED_CREDS_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.map((x) => ({
        email: String(x.e || ""),
        password: x.p ? decodeURIComponent(escape(atob(x.p))) : ""
      })).filter((x) => x.email && x.password);
    } catch (_) {
      return [];
    }
  }

  function writeSavedCreds(list) {
    try {
      const packed = list.slice(0, 6).map((x) => ({
        e: String(x.email || "").trim().toLowerCase(),
        p: btoa(unescape(encodeURIComponent(String(x.password || ""))))
      }));
      localStorage.setItem(SAVED_CREDS_KEY, JSON.stringify(packed));
    } catch (_) {}
  }

  function saveCredentialPair(email, password) {
    const clean = String(email || "").trim().toLowerCase();
    if (!clean || !password) return;
    const list = readSavedCreds().filter((x) => x.email !== clean);
    list.unshift({ email: clean, password });
    writeSavedCreds(list);
  }

  function removeCredentialPair(email) {
    const clean = String(email || "").trim().toLowerCase();
    writeSavedCreds(readSavedCreds().filter((x) => x.email !== clean));
  }

  let pendingSaveCred = null;

  function ensureSavePwModal() {
    if (document.getElementById("v36SavePwModal")) return;
    const div = document.createElement("div");
    div.id = "v36SavePwModal";
    div.hidden = true;
    div.setAttribute("role", "dialog");
    div.setAttribute("aria-modal", "true");
    div.innerHTML =
      '<div class="v36-savepw-box">' +
      "<h3>🔑 Save Password?</h3>" +
      "<p>পরের বার লগইন করার সময় জিমেইল বক্সে ক্লিক করলেই যেন অটো-ফিল হয়, তার জন্য পাসওয়ার্ড সেভ করে রাখবেন?</p>" +
      '<div class="v36-savepw-preview"><div id="v36SpEmail" class="v36-sp-email-val"></div><span class="v36-sp-dots">••••••••</span></div>' +
      '<div class="v36-savepw-btns">' +
      '<button type="button" class="v36-btn-no" id="v36SpNo">Not Now</button>' +
      '<button type="button" class="v36-btn-save" id="v36SpYes">Save Password</button>' +
      "</div></div>";
    document.body.appendChild(div);
    document.getElementById("v36SpNo").onclick = () => {
      pendingSaveCred = null;
      div.hidden = true;
    };
    document.getElementById("v36SpYes").onclick = () => {
      if (pendingSaveCred) saveCredentialPair(pendingSaveCred.email, pendingSaveCred.password);
      pendingSaveCred = null;
      div.hidden = true;
    };
  }

  function promptSavePasswordIfNew(email, password) {
    const clean = String(email || "").trim().toLowerCase();
    if (!clean || !password) return;
    const existing = readSavedCreds().find((x) => x.email === clean);
    if (existing && existing.password === password) return;
    ensureSavePwModal();
    pendingSaveCred = { email: clean, password };
    const emEl = document.getElementById("v36SpEmail");
    if (emEl) {
      emEl.textContent = clean;
      emEl.style.setProperty("color", "#0a3d91", "important");
      emEl.style.setProperty("-webkit-text-fill-color", "#0a3d91", "important");
    }
    document.getElementById("v36SavePwModal").hidden = false;
  }

  function setupLoginAutofillDropdown() {
    const emailInput = document.getElementById("loginEmail");
    const passInput = document.getElementById("loginPassword");
    if (!emailInput || emailInput.dataset.v36AutofillBound) return;
    emailInput.dataset.v36AutofillBound = "1";

    emailInput.setAttribute("name", "username");
    emailInput.setAttribute("autocomplete", "username");
    if (passInput) {
      passInput.setAttribute("name", "password");
      passInput.setAttribute("autocomplete", "current-password");
    }

    const wrap = emailInput.closest(".welcome-input-wrap");
    if (!wrap) return;
    wrap.classList.add("v36-email-anchor");
    wrap.style.overflow = "visible";

    const dd = document.createElement("div");
    dd.id = "v36SavedCredsDD";
    dd.className = "v36-saved-dd";
    dd.hidden = true;
    wrap.appendChild(dd);

    function renderDD() {
      const list = readSavedCreds();
      if (!list.length) {
        dd.hidden = true;
        return;
      }
      dd.innerHTML =
        '<div class="v36-saved-dd-head"><span>Saved Accounts</span><span>Tap to Auto-fill</span></div>' +
        list.map((it, idx) =>
          '<div class="v36-saved-item" data-idx="' + idx + '">' +
          '<div class="v36-saved-main"><span class="v36-saved-mail">' + esc(it.email) + "</span>" +
          '<span class="v36-saved-dots">••••••••</span></div>' +
          '<button type="button" class="v36-saved-del" data-del="' + esc(it.email) + '" aria-label="Remove">×</button>' +
          "</div>"
        ).join("");
      dd.hidden = false;
    }

    dd.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const delBtn = e.target.closest("[data-del]");
      if (delBtn) {
        removeCredentialPair(delBtn.getAttribute("data-del"));
        renderDD();
        return;
      }
      const row = e.target.closest("[data-idx]");
      if (row) {
        const list = readSavedCreds();
        const item = list[Number(row.getAttribute("data-idx"))];
        if (item) {
          emailInput.value = item.email;
          if (passInput) passInput.value = item.password;
          dd.hidden = true;
        }
      }
    });

    emailInput.addEventListener("focus", renderDD);
    emailInput.addEventListener("click", renderDD);
    if (passInput) {
      passInput.addEventListener("focus", () => {
        if (!emailInput.value.trim() && readSavedCreds().length) renderDD();
      });
    }
    document.addEventListener("pointerdown", (e) => {
      if (!wrap.contains(e.target)) dd.hidden = true;
    });
  }

  /* ========================================================================
     3. TERMS & CONDITIONS + PRIVACY POLICY MODAL
     ======================================================================== */
  let legalState = { type: "terms", source: "settings", lang: localStorage.getItem(LEGAL_LANG_KEY) || "bn" };

  function getLiveLegalData() {
    let meta = {};
    try { meta = JSON.parse(localStorage.getItem(META_CACHE_KEY) || "null") || {}; } catch (_) {}
    const lg = meta.legal || {};
    return {
      termsBn: (lg.termsBn && lg.termsBn.trim()) ? lg.termsBn : DEFAULT_LEGAL.termsBn,
      termsEn: (lg.termsEn && lg.termsEn.trim()) ? lg.termsEn : DEFAULT_LEGAL.termsEn,
      privacyBn: (lg.privacyBn && lg.privacyBn.trim()) ? lg.privacyBn : DEFAULT_LEGAL.privacyBn,
      privacyEn: (lg.privacyEn && lg.privacyEn.trim()) ? lg.privacyEn : DEFAULT_LEGAL.privacyEn
    };
  }

  function ensureLegalModal() {
    if (document.getElementById("v36LegalModal")) return;
    const m = document.createElement("div");
    m.id = "v36LegalModal";
    m.hidden = true;
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML =
      '<div class="v36-legal-bar">' +
      '  <button type="button" class="v36-legal-back" id="v36LegalBackBtn">← Back</button>' +
      '  <div class="v36-lang-switch">' +
      '    <button type="button" id="v36LangBn">বাংলা</button>' +
      '    <button type="button" id="v36LangEn">EN</button>' +
      "  </div>" +
      "</div>" +
      '<div class="v36-legal-scroll">' +
      '  <div class="v36-legal-card">' +
      '    <h2 class="v36-legal-title" id="v36LegalTitle">Terms & Conditions</h2>' +
      '    <p class="v36-legal-sub" id="v36LegalSub">TetraPak Production Analytics • The NAR Technologies</p>' +
      '    <div class="v36-legal-body" id="v36LegalBody"></div>' +
      "  </div>" +
      "</div>" +
      '<div class="v36-legal-foot" id="v36LegalFoot" hidden>' +
      '  <button type="button" class="v36-agree-btn" id="v36AgreeBackBtn">✓ Agree &amp; Go Back</button>' +
      "</div>";
    document.body.appendChild(m);

    document.getElementById("v36LegalBackBtn").onclick = () => closeV36Legal();
    document.getElementById("v36LangBn").onclick = () => setV36LegalLang("bn");
    document.getElementById("v36LangEn").onclick = () => setV36LegalLang("en");
    document.getElementById("v36AgreeBackBtn").onclick = () => {
      const cb = document.getElementById("v36SignupTcCheck");
      if (cb) cb.checked = true;
      const err = document.getElementById("v36TcError");
      if (err) err.hidden = true;
      closeV36Legal();
    };
  }

  function renderV36LegalContent() {
    const m = document.getElementById("v36LegalModal");
    if (!m) return;
    const data = getLiveLegalData();
    const isBn = legalState.lang !== "en";
    const isTerms = legalState.type === "terms";

    const backBtn = document.getElementById("v36LegalBackBtn");
    if (backBtn) backBtn.textContent = legalState.source === "signup" ? "← Back to Sign Up" : "← Back to Settings";

    const bnBtn = document.getElementById("v36LangBn");
    const enBtn = document.getElementById("v36LangEn");
    if (bnBtn) bnBtn.classList.toggle("active", isBn);
    if (enBtn) enBtn.classList.toggle("active", !isBn);

    const titleEl = document.getElementById("v36LegalTitle");
    if (titleEl) {
      titleEl.textContent = isTerms
        ? (isBn ? "Terms & Conditions (শর্তাবলী)" : "Terms & Conditions")
        : (isBn ? "Privacy Policy (গোপনীয়তা নীতিমালা)" : "Privacy Policy");
    }
    const bodyEl = document.getElementById("v36LegalBody");
    if (bodyEl) {
      bodyEl.textContent = isTerms
        ? (isBn ? data.termsBn : data.termsEn)
        : (isBn ? data.privacyBn : data.privacyEn);
    }
    const foot = document.getElementById("v36LegalFoot");
    if (foot) foot.hidden = !(isTerms && legalState.source === "signup");
  }

  function setV36LegalLang(lang) {
    legalState.lang = lang === "en" ? "en" : "bn";
    try { localStorage.setItem(LEGAL_LANG_KEY, legalState.lang); } catch (_) {}
    renderV36LegalContent();
  }

  window.openV36Legal = function (type, source) {
    ensureLegalModal();
    legalState.type = type === "privacy" ? "privacy" : "terms";
    legalState.source = source === "signup" ? "signup" : "settings";
    renderV36LegalContent();
    document.getElementById("v36LegalModal").hidden = false;
  };

  function closeV36Legal() {
    const m = document.getElementById("v36LegalModal");
    if (m) m.hidden = true;
  }

  /* ========================================================================
     4. WELCOME PAGE: SIGN UP T&C, FORGOT PASSWORD & GOOGLE MAINTENANCE
     ======================================================================== */
  function patchWelcomePage() {
    const sv = document.getElementById("welcomeSignupView");
    if (sv && !document.getElementById("v36SignupTcWrap")) {
      const submitBtn = sv.querySelector(".welcome-submit");
      if (submitBtn) {
        const tcWrap = document.createElement("div");
        tcWrap.id = "v36SignupTcWrap";
        tcWrap.className = "v36-tc-row";
        tcWrap.innerHTML =
          '<input type="checkbox" id="v36SignupTcCheck" aria-label="Agree to Terms and Conditions">' +
          '<label class="v36-tc-label" for="v36SignupTcCheck">' +
          'আমি অ্যাপের <button type="button" class="v36-tc-link" id="v36OpenTcFromSignup">Terms &amp; Conditions</button> পড়েছি এবং মেনে নিচ্ছি।' +
          "</label>";

        const errEl = document.createElement("div");
        errEl.id = "v36TcError";
        errEl.className = "v36-tc-err";
        errEl.hidden = true;
        errEl.textContent = "দয়া করে Sign Up করার আগে Terms & Conditions-এ টিক দিন।";

        sv.insertBefore(tcWrap, submitBtn);
        sv.insertBefore(errEl, submitBtn);

        document.getElementById("v36OpenTcFromSignup").addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.openV36Legal("terms", "signup");
        });
        document.getElementById("v36SignupTcCheck").addEventListener("change", () => {
          if (document.getElementById("v36SignupTcCheck").checked) {
            errEl.hidden = true;
            tcWrap.classList.remove("v36-shake");
          }
        });
      }
    }

    const fv = document.getElementById("welcomeForgotView");
    if (fv && !fv.dataset.v36Patched) {
      fv.dataset.v36Patched = "1";
      const head = fv.querySelector(".welcome-forgot-head");
      if (head) {
        head.textContent =
          "TetraPak Production Analytics অ্যাপে সাইনআপ করা আপনার রেজিস্টার্ড Gmail লিখুন। রিসেট লিংক আপনার Gmail-এ পাঠানো হবে।";
      }
      ["forgotNewPassword", "forgotConfirmPassword"].forEach((id) => {
        const inp = document.getElementById(id);
        if (inp) {
          const wrap = inp.closest(".welcome-input-wrap");
          if (wrap) wrap.style.display = "none";
        }
        const lbl = fv.querySelector('label[for="' + id + '"]');
        if (lbl) lbl.style.display = "none";
      });
      const subBtn = fv.querySelector(".welcome-submit");
      if (subBtn) subBtn.textContent = "Send Reset Link";
    }

    window.openGoogleAuthModal = function () {
      const msg = "Maintenance Work On Going — মেইনটেইন্যান্স এর কাজ চলতেছে। অনুগ্রহ করে Email ও Password দিয়ে Login / Sign Up করুন।";
      if (typeof window.setWelcomeMsg === "function") window.setWelcomeMsg(msg, "error");
      alert("🛠️ Maintenance Work On Going\n\nমেইনটেইন্যান্স এর কাজ চলতেছে। অনুগ্রহ করে Email ও Password দিয়ে Login / Sign Up করুন।");
    };

    const origSignUp = window.submitEmailSignUp;
    window.submitEmailSignUp = async function () {
      const cb = document.getElementById("v36SignupTcCheck");
      const wrap = document.getElementById("v36SignupTcWrap");
      const errEl = document.getElementById("v36TcError");
      if (cb && !cb.checked) {
        if (errEl) errEl.hidden = false;
        if (wrap) {
          wrap.classList.remove("v36-shake");
          void wrap.offsetWidth;
          wrap.classList.add("v36-shake");
        }
        if (typeof window.setWelcomeMsg === "function") {
          window.setWelcomeMsg("দয়া করে Terms & Conditions পড়ে টিক দিন।", "error");
        }
        return;
      }
      const email = (document.getElementById("signupEmail")?.value || "").trim().toLowerCase();
      const pass = document.getElementById("signupPassword")?.value || "";
      if (typeof origSignUp === "function") {
        await origSignUp.apply(this, arguments);
        const msgText = (document.getElementById("welcomeMessage")?.textContent || "").toLowerCase();
        if (email && pass.length >= 6 && (msgText.includes("successful") || msgText.includes("তৈরি") || msgText.includes("verification"))) {
          promptSavePasswordIfNew(email, pass);
        }
      }
    };

    const origLogin = window.submitEmailLogin;
    window.submitEmailLogin = async function () {
      const email = (document.getElementById("loginEmail")?.value || "").trim().toLowerCase();
      const pass = document.getElementById("loginPassword")?.value || "";
      if (typeof origLogin === "function") {
        await origLogin.apply(this, arguments);
      }
      try {
        const u = JSON.parse(localStorage.getItem("narSignedInUser_v2") || "null");
        if (u && u.status === "Active" && u.email && u.email.toLowerCase() === email && pass) {
          setTimeout(() => promptSavePasswordIfNew(email, pass), 450);
          if (u.role === "Admin" || u.isAdmin) {
            setTimeout(() => hydrateAdminFromCloud(), 300);
          }
        }
      } catch (_) {}
    };

    window.submitForgotPassword = async function () {
      const email = (document.getElementById("forgotEmail")?.value || "").trim().toLowerCase();
      if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email)) {
        if (typeof window.setWelcomeMsg === "function") {
          window.setWelcomeMsg("সঠিক রেজিস্টার্ড Gmail ঠিকানা লিখুন (যেমন: name@gmail.com)।", "error");
        }
        return;
      }
      const bridge = window.NARFirebaseBridge;
      if (!bridge?.resetPassword) {
        if (typeof window.setWelcomeMsg === "function") {
          window.setWelcomeMsg("Firebase সংযোগ লোড হয়নি। আবার চেষ্টা করুন।", "error");
        }
        return;
      }
      if (typeof window.setWelcomeMsg === "function") window.setWelcomeMsg("ইমেইল যাচাই করা হচ্ছে...", "");
      try {
        await bridge.resetPassword(email);
        if (typeof window.switchWelcomeView === "function") window.switchWelcomeView("login");
        const loginEmail = document.getElementById("loginEmail");
        if (loginEmail) loginEmail.value = email;
        if (typeof window.setWelcomeMsg === "function") {
          window.setWelcomeMsg("Password reset লিংক আপনার Gmail-এ পাঠানো হয়েছে। Inbox/Spam চেক করুন।", "success");
        }
      } catch (err) {
        if (typeof window.setWelcomeMsg === "function") {
          window.setWelcomeMsg(err?.message || "Password reset ব্যর্থ হয়েছে।", "error");
        }
      }
    };

    setupLoginAutofillDropdown();
  }

  /* ========================================================================
     5. SETTINGS: TERMS & PRIVACY + CHANGE PASSWORD + '0' AUTO-CLEAR
     ======================================================================== */
  function patchSettingsPage() {
    const home = document.getElementById("settingsHome");
    if (home && !document.getElementById("v36BtnTerms")) {
      const aboutBtn = home.querySelector('button[onclick*="aboutPage"]');
      if (aboutBtn) {
        const tcBtn = document.createElement("button");
        tcBtn.type = "button";
        tcBtn.id = "v36BtnTerms";
        tcBtn.className = "settings-option";
        tcBtn.innerHTML = '<b>Terms &amp; Conditions</b><span>অ্যাপ ব্যবহারের শর্তাবলী (বাংলা / EN)</span><span class="chevron">›</span>';
        tcBtn.onclick = () => window.openV36Legal("terms", "settings");

        const ppBtn = document.createElement("button");
        ppBtn.type = "button";
        ppBtn.id = "v36BtnPrivacy";
        ppBtn.className = "settings-option";
        ppBtn.innerHTML = '<b>Privacy Policy</b><span>গোপনীয়তা ও ডেটা নিরাপত্তা নীতিমালা (বাংলা / EN)</span><span class="chevron">›</span>';
        ppBtn.onclick = () => window.openV36Legal("privacy", "settings");

        home.insertBefore(tcBtn, aboutBtn);
        home.insertBefore(ppBtn, aboutBtn);
      }
    }

    const accPage = document.getElementById("myAccountPage");
    if (accPage && !document.getElementById("v36ChangePwCard")) {
      const card = document.createElement("div");
      card.id = "v36ChangePwCard";
      card.className = "card";
      card.innerHTML =
        "<h2>🔒 Change Password</h2>" +
        '<p class="note">আপনার বর্তমান পাসওয়ার্ড দিয়ে নতুন পাসওয়ার্ড সেট করুন।</p>' +
        '<div style="display:grid;gap:10px">' +
        '  <div><label for="v36OldPw">Old Password</label><input id="v36OldPw" type="password" autocomplete="current-password" placeholder="বর্তমান পাসওয়ার্ড লিখুন"></div>' +
        '  <div><label for="v36NewPw">New Password</label><input id="v36NewPw" type="password" autocomplete="new-password" placeholder="নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)"></div>' +
        '  <div><label for="v36ConfirmPw">Confirm New Password</label><input id="v36ConfirmPw" type="password" autocomplete="new-password" placeholder="নতুন পাসওয়ার্ড আবার লিখুন"></div>' +
        '  <div class="actions" style="margin:4px 0 0"><button type="button" class="primary" id="v36ChangePwBtn">Update Password</button></div>' +
        '  <p class="note" id="v36ChangePwMsg" style="min-height:18px;margin:0;font-weight:800"></p>' +
        "</div>";
      accPage.appendChild(card);

      document.getElementById("v36ChangePwBtn").onclick = async () => {
        const oldPw = document.getElementById("v36OldPw").value || "";
        const newPw = document.getElementById("v36NewPw").value || "";
        const cnfPw = document.getElementById("v36ConfirmPw").value || "";
        const msg = document.getElementById("v36ChangePwMsg");
        const setM = (t, ok) => {
          msg.textContent = t;
          msg.style.color = ok ? "#4ef2c2" : "#fda4af";
        };
        if (!oldPw) return setM("বর্তমান (Old) পাসওয়ার্ড লিখুন।", false);
        if (newPw.length < 6) return setM("নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।", false);
        if (newPw !== cnfPw) return setM("New Password ও Confirm Password মেলেনি।", false);
        const bridge = window.NARFirebaseBridge;
        if (!bridge?.changeUserPassword) return setM("Firebase সংযোগ পাওয়া যায়নি।", false);

        setM("পাসওয়ার্ড আপডেট হচ্ছে...", true);
        try {
          await bridge.changeUserPassword(oldPw, newPw);
          const u = bridge.auth?.currentUser;
          if (u?.email) {
            const saved = readSavedCreds().find((x) => x.email === u.email.toLowerCase());
            if (saved) saveCredentialPair(u.email, newPw);
          }
          document.getElementById("v36OldPw").value = "";
          document.getElementById("v36NewPw").value = "";
          document.getElementById("v36ConfirmPw").value = "";
          setM("✓ পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!", true);
        } catch (err) {
          setM(err?.message || "পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে।", false);
        }
      };
    }

    document.addEventListener("focusin", (e) => {
      const el = e.target;
      if (!el || el.tagName !== "INPUT" || el.type !== "number" || el.readOnly || el.disabled) return;
      if (!el.closest("#settings") && !el.closest("#production")) return;
      if (String(el.value).trim() === "0") {
        el.dataset.v36RestoreZero = "1";
        el.dataset.v36OldPh = el.placeholder || "";
        el.value = "";
        el.placeholder = "0";
      }
    });
    document.addEventListener("focusout", (e) => {
      const el = e.target;
      if (!el || el.tagName !== "INPUT" || el.dataset.v36RestoreZero !== "1") return;
      if (String(el.value).trim() === "") {
        el.value = "0";
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }
      el.placeholder = el.dataset.v36OldPh || "";
      delete el.dataset.v36RestoreZero;
    });
  }

  /* ========================================================================
     6. CALCULATOR: ZERO DOUBLE-CLICK + CRISP TOUCH + BACKSPACE (⌫)
     ======================================================================== */
  function patchCalculator() {
    const calc = document.getElementById("tpMiniCalc");
    if (!calc || calc.dataset.v36CalcPatched) return;
    calc.dataset.v36CalcPatched = "1";

    const keysWrap = calc.querySelector(".mini-calc-keys");
    if (!keysWrap) return;

    if (!keysWrap.querySelector('[data-v23calc="⌫"]')) {
      const eqBtn = keysWrap.querySelector('[data-v23calc="="]');
      const backKey = document.createElement("button");
      backKey.type = "button";
      backKey.className = "v23-ck-fn v36-ck-back";
      backKey.setAttribute("data-v23calc", "⌫");
      backKey.textContent = "⌫";
      if (eqBtn) keysWrap.insertBefore(backKey, eqBtn);
      else keysWrap.appendChild(backKey);
    }

    const freshKeys = keysWrap.cloneNode(true);
    keysWrap.parentNode.replaceChild(freshKeys, keysWrap);

    const oldTopBack = document.getElementById("v23CalcBackBtn");
    let freshTopBack = oldTopBack;
    if (oldTopBack) {
      freshTopBack = oldTopBack.cloneNode(true);
      oldTopBack.parentNode.replaceChild(freshTopBack, oldTopBack);
    }

    let expr = "";
    let lastVal = "0";
    let justEval = false;
    let lastPressTs = 0;

    function updateDisplay() {
      const exprEl = document.getElementById("tpCalcExpression");
      const valEl = document.getElementById("tpCalcValue");
      const histLine = document.getElementById("tpCalcHistory");
      const histList = document.getElementById("tpCalcHistoryList");
      if (exprEl) exprEl.textContent = expr || "";
      if (valEl) valEl.textContent = lastVal;
      try {
        const hist = JSON.parse(localStorage.getItem("tpCalcHistory") || "[]");
        if (histLine) histLine.textContent = hist.length ? "Last: " + hist[0].expr + " = " + hist[0].value : "";
        if (histList) {
          histList.innerHTML = hist.slice(0, 10)
            .map((x) => "<div>" + esc(x.expr) + " = <b>" + esc(x.value) + "</b></div>").join("");
        }
      } catch (_) {}
    }

    function tryLivePreview() {
      if (!expr) { lastVal = "0"; return; }
      try {
        if (typeof window.safeCalc === "function") {
          const cleaned = expr.replace(/[+\-*/×÷−]$/, "");
          if (cleaned) lastVal = String(window.safeCalc(cleaned));
        }
      } catch (_) {}
    }

    function pressKey(k) {
      const now = Date.now();
      if (now - lastPressTs < 85) return;
      lastPressTs = now;

      const isDigit = /^\d$/.test(k);
      const isOp = ["+", "−", "-", "×", "÷", "*", "/"].includes(k);

      if (k === "C" || k === "AC") {
        expr = "";
        lastVal = "0";
        justEval = false;
      } else if (k === "⌫") {
        expr = expr.slice(0, -1);
        justEval = false;
        if (!expr) lastVal = "0";
        else tryLivePreview();
      } else if (k === "()") {
        const opens = (expr.match(/\(/g) || []).length;
        const closes = (expr.match(/\)/g) || []).length;
        if (opens > closes && /[\d)]$/.test(expr)) expr += ")";
        else {
          if (/[\d)]$/.test(expr)) expr += "×(";
          else expr += "(";
        }
        justEval = false;
        tryLivePreview();
      } else if (k === "%") {
        const m = expr.match(/(\d+\.?\d*)$/);
        if (m) {
          expr = expr.slice(0, -m[0].length) + String(Number(m[0]) / 100);
          tryLivePreview();
        }
        justEval = false;
      } else if (k === "=") {
        if (!expr) return;
        try {
          const val = typeof window.safeCalc === "function" ? window.safeCalc(expr) : 0;
          lastVal = String(val);
          let hist = [];
          try { hist = JSON.parse(localStorage.getItem("tpCalcHistory") || "[]"); } catch (_) {}
          hist.unshift({ expr, value: lastVal });
          localStorage.setItem("tpCalcHistory", JSON.stringify(hist.slice(0, 30)));
          expr = lastVal;
          justEval = true;
        } catch (_) {
          lastVal = "Error";
          expr = "";
          justEval = false;
        }
      } else {
        if (justEval && (isDigit || k === ".")) expr = "";
        if (k === ".") {
          const tail = expr.split(/[+\-*/×÷−()]/).pop() || "";
          if (tail.includes(".")) return;
          if (!tail) expr += "0";
        }
        if (isOp) {
          if (!expr) { if (k === "−" || k === "-") expr = "−"; else return; }
          else if (/[+\-*/×÷−]$/.test(expr)) expr = expr.slice(0, -1) + k;
          else expr += k;
        } else {
          expr += k;
        }
        justEval = false;
        tryLivePreview();
      }
      updateDisplay();
    }

    function bindSingleTap(container) {
      if (!container) return;
      let downBtn = null, sx = 0, sy = 0, handledPointer = false;
      container.addEventListener("pointerdown", (e) => {
        const btn = e.target.closest("button[data-v23calc], button[data-calc]");
        if (!btn) return;
        downBtn = btn;
        sx = e.clientX;
        sy = e.clientY;
        handledPointer = false;
      });
      container.addEventListener("pointerup", (e) => {
        const btn = e.target.closest("button[data-v23calc], button[data-calc]");
        if (!btn || btn !== downBtn) { downBtn = null; return; }
        const moved = Math.hypot(e.clientX - sx, e.clientY - sy);
        downBtn = null;
        if (moved > 18) return;
        handledPointer = true;
        e.preventDefault();
        e.stopPropagation();
        const k = btn.getAttribute("data-v23calc") || btn.getAttribute("data-calc");
        if (k) pressKey(k);
        setTimeout(() => { handledPointer = false; }, 350);
      });
      container.addEventListener("click", (e) => {
        if (handledPointer) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        const btn = e.target.closest("button[data-v23calc], button[data-calc]");
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        const k = btn.getAttribute("data-v23calc") || btn.getAttribute("data-calc");
        if (k) pressKey(k);
      }, true);
    }

    bindSingleTap(freshKeys);
    if (freshTopBack) bindSingleTap(freshTopBack.parentElement);
    window.miniCalcKey = pressKey;
    updateDisplay();
  }

  /* ========================================================================
     7. TOTAL STOP TIME EXTRA COUNTER
     ======================================================================== */
  function computeExtraRunMin(r) {
    if (!r) return 0;
    const prod = Number(r.production || 0);
    const run = Number(r.run || 0);
    if (run > prod && prod > 0) return Math.floor(run - prod);
    return 0;
  }

  function patchProductionStopTime() {
    const origGetCalc = window.getCalc;
    if (typeof origGetCalc === "function") {
      window.getCalc = function () {
        const r = origGetCalc.apply(this, arguments);
        if (r) r.extraRunMin = computeExtraRunMin(r);
        return r;
      };
    }

    const origCalc = window.calculate;
    if (typeof origCalc === "function") {
      window.calculate = function () {
        const r = origCalc.apply(this, arguments);
        if (r) {
          const extra = computeExtraRunMin(r);
          r.extraRunMin = extra;
          if (extra > 0) {
            const cells = document.querySelectorAll("#results .summary-cell");
            cells.forEach((cell) => {
              const sm = cell.querySelector("small");
              const st = cell.querySelector("strong");
              if (sm && st && /total stop time/i.test(sm.textContent)) {
                st.innerHTML =
                  '0 min<span class="v36-extra-min">+' +
                  String(extra).padStart(2, "0") +
                  " min</span>";
              }
            });
          }
        }
        return r;
      };
    }
  }

  /* ========================================================================
     8. KEYBOARD AUTO-SCROLL ABOVE KEYBOARD (ALL PAGES)
     ======================================================================== */
  function initKeyboardAutoScroll() {
    let activeField = null;
    const appMain = document.querySelector("main.app");
    const baseBottomPad = 96;

    function isEditable(el) {
      if (!el) return false;
      if (el.tagName === "TEXTAREA" || el.tagName === "SELECT") return true;
      if (el.tagName === "INPUT") {
        const t = (el.type || "text").toLowerCase();
        return !["checkbox", "radio", "range", "file", "button", "submit", "hidden"].includes(t);
      }
      return false;
    }

    function ensureVisible(el) {
      if (!el || !document.body.contains(el)) return;
      const vv = window.visualViewport;
      const kbHeight = vv ? Math.max(0, window.innerHeight - vv.height) : 0;
      if (appMain) {
        appMain.style.paddingBottom = (baseBottomPad + (kbHeight > 80 ? kbHeight + 40 : 220)) + "px";
      }
      try {
        el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
      } catch (_) {}
    }

    document.addEventListener("focusin", (e) => {
      if (!isEditable(e.target)) return;
      activeField = e.target;
      setTimeout(() => ensureVisible(activeField), 140);
      setTimeout(() => ensureVisible(activeField), 380);
    });

    document.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!isEditable(document.activeElement)) {
          activeField = null;
          if (appMain) appMain.style.paddingBottom = "";
        }
      }, 220);
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", () => {
        if (activeField && isEditable(document.activeElement)) {
          ensureVisible(activeField);
        }
      });
    }
  }

  /* ========================================================================
     9. SAVED FILES: SEARCH BOX + MACHINE FILTER
     ======================================================================== */
  function patchSavedFilesSearchAndFilter() {
    const panel = document.getElementById("savedReportsPanel");
    const histList = document.getElementById("historyList");
    if (!panel || !histList) return;

    if (!document.getElementById("v36SavedFilterBar")) {
      const bar = document.createElement("div");
      bar.id = "v36SavedFilterBar";
      bar.className = "v36-filter-bar";
      const lineOpts = (Array.isArray(window.lines) ? window.lines : [
        "L-05B", "L-06B", "L-07B", "L-07", "L-08", "L-09", "L-01F", "L-02F", "L-11F", "L-06F", "L-05F"
      ]).map((l) => '<option value="' + esc(l) + '">' + esc(l) + "</option>").join("");

      bar.innerHTML =
        '<input id="v36SavedSearch" type="search" autocomplete="off" placeholder="🔍 Date বা Line সার্চ করুন...">' +
        '<select id="v36SavedMachineFilter" aria-label="Filter by Machine">' +
        '<option value="ALL">All Machines</option>' + lineOpts +
        "</select>";

      const countEl = document.createElement("div");
      countEl.id = "v36SavedFilterCount";
      countEl.className = "v36-filter-count";
      countEl.hidden = true;

      panel.insertBefore(bar, histList);
      panel.insertBefore(countEl, histList);

      document.getElementById("v36SavedSearch").addEventListener("input", () => window.renderHistory());
      document.getElementById("v36SavedMachineFilter").addEventListener("change", () => window.renderHistory());
    }

    window.renderHistory = function () {
      let all = [];
      try { all = JSON.parse(localStorage.getItem("psHistory") || "[]"); } catch (_) {}
      const q = (document.getElementById("v36SavedSearch")?.value || "").trim().toLowerCase();
      const mach = document.getElementById("v36SavedMachineFilter")?.value || "ALL";

      const indexed = all.map((x, idx) => ({ x, idx }));
      const filtered = indexed.filter(({ x }) => {
        const r = x.r || {};
        if (mach !== "ALL" && String(r.line || "") !== mach) return false;
        if (!q) return true;
        const hay = [
          x.date || "",
          x.isoDate || "",
          r.line || "",
          (r.shift || "") + " shift",
          r.start || "",
          r.stop || "",
          r.shortStopReason || ""
        ].join(" ").toLowerCase();
        return hay.includes(q);
      });

      const countEl = document.getElementById("v36SavedFilterCount");
      if (countEl) {
        if (q || mach !== "ALL") {
          countEl.hidden = false;
          countEl.textContent = "Showing " + filtered.length + " of " + all.length + " reports";
        } else {
          countEl.hidden = true;
        }
      }

      if (!filtered.length) {
        histList.innerHTML = all.length
          ? '<p class="note">আপনার সার্চ বা ফিল্টার অনুযায়ী কোনো রিপোর্ট পাওয়া যায়নি।</p>'
          : '<p class="note">এখনো কোনো রিপোর্ট সেভ করা হয়নি।</p>';
        return;
      }

      histList.innerHTML = filtered.map(({ x, idx }) => {
        const r = x.r || {};
        const dateText = x.date || "";
        const noteCnt = Array.isArray(r.pdfNotes) && r.pdfNotes.length ? " • 📝 " + r.pdfNotes.length : "";
        return (
          '<div class="saved-report-row">' +
          '<div class="pdf-icon">PDF</div>' +
          '<div class="saved-report-info">' +
          "<b>Production Report - " + esc(dateText.split(",")[0] || "Saved Report") + "</b>" +
          "<small>" + esc(dateText) + " • " + esc(r.line || "") + " • " + esc(r.shift || "") + " Shift" + noteCnt + "</small>" +
          "</div>" +
          '<button class="download-report" onclick="openReportPdf(' + idx + ')" aria-label="Open PDF" title="Open PDF">' +
          '<svg class="v20-pdf-ico v20-pdf-dl" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<rect x="2.8" y="2.8" width="18.4" height="18.4" rx="4" fill="rgba(56,189,248,.22)" stroke="#7dd3fc" stroke-width="1.9"/>' +
          '<g class="v19-dl-bounce"><path d="M12 6.8v7.6m0 0-3-2.9m3 2.9 3-2.9" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>' +
          '<line x1="7.4" y1="17.5" x2="16.6" y2="17.5" stroke="#5cf5a6" stroke-width="2.1" stroke-linecap="round"/></svg></button>' +
          '<button class="delete-report" onclick="deleteSavedReport(' + idx + ')" aria-label="Delete" title="Delete">' +
          '<svg class="v20-pdf-ico v20-pdf-del" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<path d="M4.6 6.8h14.8" stroke="#fda4af" stroke-width="2.1" stroke-linecap="round"/>' +
          '<path d="M9.2 6.8V4.9a1.4 1.4 0 0 1 1.4-1.4h2.8a1.4 1.4 0 0 1 1.4 1.4v1.9" stroke="#fecdd3" stroke-width="1.9" stroke-linejoin="round"/>' +
          '<path d="M6.6 6.8l.9 12a2 2 0 0 0 2 1.8h5a2 2 0 0 0 2-1.8l.9-12H6.6Z" fill="rgba(244,63,94,.32)" stroke="#fb7185" stroke-width="1.95" stroke-linejoin="round"/>' +
          '<line x1="10.1" y1="10.7" x2="10.4" y2="16.7" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round"/>' +
          '<line x1="13.9" y1="10.7" x2="13.6" y2="16.7" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round"/></svg></button>' +
          "</div>"
        );
      }).join("");
    };
  }

  /* ========================================================================
     10. PDF VIEWER: MULTIPLE "+ ADD NOTE" + PHOTOS (ZOOM) + ANDROID PRINT
     ======================================================================== */
  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl).split(",");
    const mime = (parts[0].match(/:(.*?);/) || [])[1] || "image/jpeg";
    const bin = atob(parts[1] || "");
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return new Blob([u8], { type: mime });
  }

  async function buildAndOpenPdfWithNotes(x, docTitlePrefix, metaRef, isRefresh) {
    if (!x) return;
    const r = x.r || {};
    const splitLines = new Set(["L-05F", "L-06F", "L-11F", "L-02F", "L-01F", "L-09"]);
    const isSplit = typeof r.isSplitStore === "boolean" ? r.isSplitStore : splitLines.has(r.line || "");
    const storeRows = isSplit
      ? [["Store (Random)", r.storeRandom ?? 0], ["Store (Aim)", r.storeAim ?? 0]]
      : [["Store", r.storeSingle ?? 0]];
    const rows = [
      ["Empty Pack", r.empty ?? 0],
      ["Full Pack", r.full ?? 0],
      ["Test", r.test ?? 0],
      ...storeRows,
      ["Reprocess", r.re ?? 0],
      ["Leakage", r.leak ?? 0],
      ["Outside Damage", r.outside ?? 0]
    ];

    const extraMin = Number(r.extraRunMin ?? computeExtraRunMin(r));
    const stopTimeCell =
      extraMin > 0
        ? '0 min<div style="font-size:11.5px;color:#059669;font-weight:900;margin-top:2px">+' +
          String(extraMin).padStart(2, "0") +
          " min</div>"
        : Math.floor(r.stopTime || 0) + " min";

    const pctFn = typeof window.savedPct === "function"
      ? window.savedPct
      : (v) => (Number(v) || 0).toFixed(2) + "%";

    const summaryRows = [
      ["Production Start", esc(r.start || ""), "Efficiency", esc(pctFn(r.efficiency ?? r.eff))],
      ["Production Stop", esc(r.stop || ""), "Loss (%)", esc(pctFn(r.loss))],
      ["Production Minute", Math.floor(r.production || 0) + " min", "Machine Hrs Start", esc(r.machineHrsStart ?? 0)],
      ["Total Stop Time", stopTimeCell, "Machine Hrs Stop", esc(r.machineHrsStop ?? r.machineHrsStopInput ?? 0)],
      ["Total PM Loss", esc(r.total ?? 0), "Total Counter", esc(r.totalCounter ?? 0)],
      ["Packet Count", esc(r.packetCount ?? 0), "Carton", esc(r.cartons ?? 0)]
    ];
    const summaryHtml =
      '<table class="summary"><tbody>' +
      summaryRows.map((a) => "<tr><th>" + a[0] + "</th><td>" + a[1] + "</td><th>" + a[2] + "</th><td>" + a[3] + "</td></tr>").join("") +
      "</tbody></table>";

    let photosMarkup = "";
    try {
      if (typeof window.readPhotos === "function" && Array.isArray(r.photoIds) && r.photoIds.length) {
        const photos = await window.readPhotos(r.photoIds);
        if (photos.length) {
          photosMarkup = (
            await Promise.all(photos.map(async (p) =>
              '<img class="zoomable-img" onclick="openZoom(this.src)" src="' + (await window.savedPhotoDataURL(p)) + '" alt="Photo">'
            ))
          ).join("");
        }
      }
    } catch (_) {}

    const balancedReasons = typeof window.buildBalancedReasonRows === "function" ? window.buildBalancedReasonRows(r) : [];
    const reasonTableRows = balancedReasons.length
      ? balancedReasons.map((it) =>
          "<tr><td>" + esc(it.from) + "</td><td>" + esc(it.to) + "</td><td>" + esc(it.duration) + "</td><td>" + esc(it.pmLoss) + "</td><td>" + esc(it.reason) + "</td></tr>"
        ).join("")
      : '<tr><td colspan="5" style="text-align:center;color:#64748b">No Short Stop Reason</td></tr>';
    const reasonHtml =
      '<h3>Short Stop Reason Details</h3><table class="reason-5col"><thead><tr><th>From</th><th>To</th><th>Duration</th><th>PM Loss</th><th>Reason</th></tr></thead><tbody>' +
      reasonTableRows +
      "</tbody></table>" +
      (photosMarkup ? '<div class="report-photos">' + photosMarkup + "</div>" : "");

    const pdfNotes = Array.isArray(r.pdfNotes) ? r.pdfNotes : [];
    let notesHtml = "";
    if (pdfNotes.length) {
      const renderedNotes = await Promise.all(
        pdfNotes.map(async (n, ni) => {
          let nImgs = "";
          try {
            if (Array.isArray(n.photoIds) && n.photoIds.length && typeof window.readPhotos === "function") {
              const phs = await window.readPhotos(n.photoIds);
              nImgs = (
                await Promise.all(phs.map(async (p) =>
                  '<img class="zoomable-img" onclick="openZoom(this.src)" src="' + (await window.savedPhotoDataURL(p)) + '" alt="Note photo">'
                ))
              ).join("");
            } else if (Array.isArray(n.photoDataUrls) && n.photoDataUrls.length) {
              nImgs = n.photoDataUrls.map((u) => '<img class="zoomable-img" onclick="openZoom(this.src)" src="' + u + '" alt="Note photo">').join("");
            }
          } catch (_) {}
          const delBtn = metaRef
            ? '<button type="button" class="v36-no-print note-del-btn" onclick="window.parent.v36DeletePdfNote(\'' +
              esc(metaRef.storeKey) + "'," + metaRef.index + "," + ni + ')">×</button>'
            : "";
          return (
            '<div class="pdf-note-item">' +
            '<div class="pdf-note-head"><b>Note #' + (ni + 1) + " • " + esc(n.time || "") + "</b>" + delBtn + "</div>" +
            (n.text ? '<div class="pdf-note-text">' + esc(n.text).replace(/\n/g, "<br>") + "</div>" : "") +
            (nImgs ? '<div class="report-photos">' + nImgs + '</div><div class="v36-no-print zoom-tip">🔍 ছবিতে ট্যাপ করে Zoom In / Out করুন</div>' : "") +
            "</div>"
          );
        })
      );
      notesHtml = "<h3>Additional Notes</h3>" + renderedNotes.join("");
    }

    const zoomScript =
      "<script>" +
      "function openZoom(src){try{if(window.parent&&typeof window.parent.v36OpenPhotoZoom==='function'){window.parent.v36OpenPhotoZoom(src);}}catch(e){}}" +
      "<\/script>";

    const addNoteSection = metaRef
      ? '<div class="v36-no-print pdf-add-note-wrap">' +
        '  <button type="button" id="pdfToggleNoteBtn" class="pdf-add-note-btn" onclick="togglePdfNoteBox()">＋ Add Note</button>' +
        '  <div id="pdfNoteBox" class="pdf-note-box" hidden>' +
        '    <div class="pdf-note-input-row">' +
        '      <textarea id="pdfNoteText" placeholder="এই PDF রিপোর্টের জন্য নোট লিখুন..."></textarea>' +
        '      <label class="pdf-photo-btn" for="pdfNotePhotos" title="Add Photos">' + PHOTO_ICON_SVG + "</label>" +
        '      <input id="pdfNotePhotos" type="file" accept="image/*" multiple hidden onchange="handlePdfPhotoPick(event)">' +
        "    </div>" +
        '    <div id="pdfNotePreview" class="pdf-photo-strip"></div>' +
        '    <div class="pdf-note-actions">' +
        '      <button type="button" class="pdf-save-btn" onclick="submitPdfNote()">💾 Save Note</button>' +
        '      <button type="button" class="pdf-cancel-btn" onclick="togglePdfNoteBox(false)">Cancel</button>' +
        "    </div>" +
        "  </div>" +
        "</div>" +
        "<script>" +
        "var _pickedDataUrls=[];" +
        "function togglePdfNoteBox(force){var b=document.getElementById('pdfNoteBox');var show=typeof force==='boolean'?force:b.hidden;b.hidden=!show;if(show){setTimeout(function(){var ta=document.getElementById('pdfNoteText');if(ta){ta.focus();ta.scrollIntoView({behavior:'smooth',block:'center'});}},120);}}" +
        "function handlePdfPhotoPick(e){var files=Array.from(e.target.files||[]);if(!files.length)return;files.forEach(function(f){var fr=new FileReader();fr.onload=function(){_pickedDataUrls.push(fr.result);renderPicked();};fr.readAsDataURL(f);});}" +
        "function renderPicked(){var h=document.getElementById('pdfNotePreview');h.innerHTML=_pickedDataUrls.map(function(u,i){return '<div class=\"thumb\"><img onclick=\"openZoom(this.src)\" src=\"'+u+'\"><button type=\"button\" onclick=\"rmPick('+i+')\">×</button></div>';}).join('');}" +
        "function rmPick(i){_pickedDataUrls.splice(i,1);renderPicked();}" +
        "function submitPdfNote(){var txt=(document.getElementById('pdfNoteText').value||'').trim();if(!txt&&!_pickedDataUrls.length){alert('নোট লিখুন অথবা ছবি যুক্ত করুন।');return;}window.parent.v36SavePdfNote('" +
        esc(metaRef.storeKey) + "'," + metaRef.index + ",txt,_pickedDataUrls,'" + esc(docTitlePrefix || "Production Report") + "');}" +
        "<\/script>"
      : "";

    const reportHtml =
      '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      "<title>" + esc(docTitlePrefix || "Production Report") + "</title>" +
      "<style>" +
      "body{font-family:Arial,sans-serif;padding:18px 18px 80px;color:#14243a;line-height:1.55;background:#fff}" +
      "h1,h2{color:#12365d;margin:0 0 6px;font-weight:900}h3{margin:16px 0 6px;color:#12365d}" +
      "table{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:13px}" +
      "th,td{border:1px solid #9aa9ba;padding:7px;text-align:left;vertical-align:top}" +
      ".summary th{width:22%;background:#eef3f8}.summary td{width:28%;font-weight:700}" +
      ".reason-5col th{background:#eef3f8;font-weight:800;text-align:center}.reason-5col td{text-align:center}.reason-5col td:last-child{text-align:left}" +
      ".report-photos{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}" +
      ".report-photos img{max-width:100%;width:auto;max-height:220px;height:auto;object-fit:contain;border:1.5px solid #93c5fd;border-radius:8px;cursor:zoom-in}" +
      ".zoom-tip{font-size:11px;color:#0369a1;font-weight:700;margin-top:2px}" +
      ".loss td:first-child{width:70%}.loss td:last-child{text-align:right;font-weight:800}" +
      ".report-head{margin-bottom:14px}.report-line{font-size:15px;font-weight:800;color:#12365d;margin-top:5px}" +
      ".pdf-note-item{border:1px solid #b6c8dc;background:#f8fbff;border-radius:10px;padding:10px 12px;margin:8px 0}" +
      ".pdf-note-head{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#12365d;margin-bottom:5px}" +
      ".pdf-note-text{font-size:13px;color:#1e293b;white-space:pre-wrap}" +
      ".note-del-btn{background:#fee2e2;color:#b91c1c;border:0;border-radius:6px;width:24px;height:24px;font-weight:900;cursor:pointer}" +
      ".pdf-add-note-wrap{margin-top:16px;padding-top:12px;border-top:1.5px dashed #cbd5e1}" +
      ".pdf-add-note-btn{background:linear-gradient(120deg,#075985,#0284c7);color:#fff;border:0;border-radius:10px;padding:10px 16px;font-size:13.5px;font-weight:800;cursor:pointer}" +
      ".pdf-note-box{margin-top:10px;padding:12px;border:1.5px solid #93c5fd;border-radius:12px;background:#f0f7ff}" +
      ".pdf-note-input-row{display:flex;gap:8px;align-items:flex-start}" +
      ".pdf-note-input-row textarea{flex:1;min-height:68px;padding:8px 10px;border:1.4px solid #7aa8de;border-radius:9px;font:13.5px Arial,sans-serif}" +
      ".pdf-photo-btn{width:46px;height:46px;flex:0 0 46px;display:flex;align-items:center;justify-content:center;border-radius:10px;background:linear-gradient(135deg,#075985,#0284c7);border:1.5px solid #38bdf8;cursor:pointer}" +
      ".pdf-photo-btn svg{width:24px;height:24px}" +
      ".pdf-photo-strip{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}" +
      ".pdf-photo-strip .thumb{position:relative;width:62px;height:62px;border-radius:8px;overflow:hidden;border:1px solid #94a3b8}" +
      ".pdf-photo-strip .thumb img{width:100%;height:100%;object-fit:cover;cursor:zoom-in}" +
      ".pdf-photo-strip .thumb button{position:absolute;top:2px;right:2px;width:18px;height:18px;border:0;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;line-height:1}" +
      ".pdf-note-actions{display:flex;gap:8px;margin-top:10px}" +
      ".pdf-save-btn{background:#059669;color:#fff;border:0;border-radius:9px;padding:9px 16px;font-weight:800;cursor:pointer}" +
      ".pdf-cancel-btn{background:#e2e8f0;color:#1e293b;border:0;border-radius:9px;padding:9px 14px;font-weight:700;cursor:pointer}" +
      "@media print{.v36-no-print{display:none!important}}" +
      "</style></head><body>" +
      '<div class="report-head"><h1>TetraPak Production Analytics</h1><h2>' + esc(docTitlePrefix || "Production Report") + "</h2>" +
      '<div class="report-line">' + esc(r.line || "") + " &nbsp; | &nbsp; Shift " + esc(r.shift || "") + "</div>" +
      "<div>Date: " + esc(x.date || "") + "</div></div>" +
      reasonHtml +
      '<h3>Production Loss Details</h3><table class="loss"><tbody>' +
      rows.map((a) => "<tr><td>" + a[0] + "</td><td>" + (a[1] ?? 0) + "</td></tr>").join("") +
      "</tbody></table><h3>Production Summary</h3>" +
      summaryHtml +
      notesHtml +
      "<p>Developed by Ziaul Kabir<br>© The NAR Technologies</p>" +
      zoomScript +
      addNoteSection +
      "</body></html>";

    window.__v36LastPdfHtml = reportHtml;
    window.__v36LastPdfTitle = (docTitlePrefix || "Production Report") + " - " + (r.line || "PDF");

    if (isRefresh) {
      const frame = document.getElementById("tpPdfViewerFrame");
      if (frame) {
        const zoomStyle = "<style>html,body{zoom:0.88}@media print{html,body{zoom:0.94}}</style>";
        frame.srcdoc = reportHtml.replace("</head>", zoomStyle + "</head>");
      }
    } else {
      window.openPdfViewer(window.__v36LastPdfTitle, reportHtml);
    }
  }

  window.v36SavePdfNote = async function (storeKey, idx, text, dataUrls, titlePrefix) {
    try {
      const list = JSON.parse(localStorage.getItem(storeKey) || "[]");
      if (!list[idx]) return;
      let photoIds = [];
      if (Array.isArray(dataUrls) && dataUrls.length && typeof window.storePhotoFiles === "function") {
        const blobs = dataUrls.map((u, k) => {
          const b = dataUrlToBlob(u);
          b.name = "pdf_note_" + Date.now() + "_" + k + ".jpg";
          return b;
        });
        photoIds = await window.storePhotoFiles(blobs);
      }
      if (!list[idx].r) list[idx].r = {};
      if (!Array.isArray(list[idx].r.pdfNotes)) list[idx].r.pdfNotes = [];
      list[idx].r.pdfNotes.push({
        id: Date.now(),
        time: new Date().toLocaleString(),
        text: String(text || ""),
        photoIds
      });
      localStorage.setItem(storeKey, JSON.stringify(list));
      if (storeKey === "psHistory") {
        window.renderHistory?.();
        if (window.NARFirebaseBridge?.syncUserReportToCloud) {
          window.NARFirebaseBridge.syncUserReportToCloud(list[idx]).catch(() => {});
        }
      }
      await buildAndOpenPdfWithNotes(list[idx], titlePrefix || "Production Report", { storeKey, index: idx }, true);
    } catch (e) {
      alert("নোট সেভ করা যায়নি: " + (e?.message || "Error"));
    }
  };

  window.v36DeletePdfNote = async function (storeKey, idx, noteIdx) {
    if (!confirm("এই নোটটি মুছে ফেলবেন?")) return;
    const list = JSON.parse(localStorage.getItem(storeKey) || "[]");
    if (!list[idx]?.r?.pdfNotes) return;
    list[idx].r.pdfNotes.splice(noteIdx, 1);
    localStorage.setItem(storeKey, JSON.stringify(list));
    if (storeKey === "psHistory") {
      window.renderHistory?.();
      if (window.NARFirebaseBridge?.syncUserReportToCloud) {
        window.NARFirebaseBridge.syncUserReportToCloud(list[idx]).catch(() => {});
      }
    }
    await buildAndOpenPdfWithNotes(list[idx], "Production Report", { storeKey, index: idx }, true);
  };

  function patchPdfViewerFunctions() {
    window.openReportPdf = async function (index) {
      const list = JSON.parse(localStorage.getItem("psHistory") || "[]");
      if (!list[index]) return;
      await buildAndOpenPdfWithNotes(list[index], "Production Report", { storeKey: "psHistory", index }, false);
    };
    window.openSummaryPdf = async function (index) {
      const list = JSON.parse(localStorage.getItem("psSummaryHistory") || "[]");
      if (!list[index]) return;
      await buildAndOpenPdfWithNotes(list[index], "Production Summary", { storeKey: "psSummaryHistory", index }, false);
    };
    const origPrint = window.printPdfViewer;
    window.printPdfViewer = function () {
      if (window.AndroidPrint && typeof window.AndroidPrint.printHtml === "function" && window.__v36LastPdfHtml) {
        window.AndroidPrint.printHtml(window.__v36LastPdfTitle || "Production_Report", window.__v36LastPdfHtml);
        return;
      }
      if (typeof origPrint === "function") origPrint();
    };
  }

  /* ========================================================================
     11. HELP & USER GUIDE -> RIGHT-SIDE "FORMULA" OPTION
     ======================================================================== */
  function renderFormulaBody(tab) {
    const host = document.getElementById("v36FormulaContent");
    if (!host) return;
    const cfg = window.settings || window.defaults || {};
    const allLines = Array.isArray(window.lines) ? window.lines : [
      "L-05B", "L-06B", "L-07B", "L-07", "L-08", "L-09", "L-01F", "L-02F", "L-11F", "L-06F", "L-05F"
    ];
    const dual = new Set(Array.isArray(window.dualSpeed) ? window.dualSpeed : ["L-02F", "L-06F"]);
    const manSS = new Set(["L-01F", "L-02F", "L-11F", "L-06F", "L-05F", "L-09"]);
    const splitStore = new Set(["L-05F", "L-06F", "L-11F", "L-02F", "L-01F", "L-09"]);

    if (tab === "daily") {
      const groups = Array.isArray(window.tpGroups) ? window.tpGroups : [];
      host.innerHTML =
        '<div class="v36-formula-card">' +
        "<h4><span>Daily Production Report — মূল ফর্মুলা</span></h4>" +
        "<ul>" +
        "<li><b>Auto Mode Cartons:</b> floor(Production Counter ÷ Carton Size)</li>" +
        "<li><b>Auto Mode Total Counter:</b> Cartons × Carton Size</li>" +
        "<li><b>Manual Mode Total Counter:</b> Manual Cartons × Carton Size</li>" +
        "<li><b>Excess Packet Warning:</b> Counter % Carton Size &gt; 0 হলে অতিরিক্ত প্যাকেট সংখ্যা দেখায়</li>" +
        "<li><b>Loss (%):</b> trunc2((Total Loss ÷ Adjusted Counter) × 100)</li>" +
        "<li><b>Shift C:</b> Shift লেবেল হবে A+B+C এবং তারিখ স্বয়ংক্রিয়ভাবে আগের দিন দেখাবে</li>" +
        "<li><b>Expression Support:</b> যেকোনো বক্সে + বা কমা (,) দিয়ে একাধিক সংখ্যা যোগ করা যায়</li>" +
        "</ul></div>" +
        groups.map((g) => {
          const cSize = cfg[g.lines[0]]?.carton || 0;
          return (
            '<div class="v36-formula-card">' +
            "<h4><span>" + esc(g.name) + "</span><small>" + esc((g.displayLines || g.lines).join(", ")) + "</small></h4>" +
            "<ul>" +
            "<li><b>Carton Size:</b> " + cSize + " Packets / Carton</li>" +
            "<li><b>Cartons (Auto):</b> floor(Counter ÷ " + cSize + ")</li>" +
            "<li><b>Adjusted Counter:</b> Cartons × " + cSize + "</li>" +
            "<li><b>Loss %:</b> trunc2((Loss ÷ Adjusted Counter) × 100)</li>" +
            (g.choice ? "<li><b>Product Type:</b> Juice / Milk / Both সিলেক্ট করা যায়</li>" : "") +
            "</ul></div>"
          );
        }).join("");
    } else {
      host.innerHTML =
        '<div class="v36-formula-card">' +
        "<h4><span>Production Entry — সাধারণ ফর্মুলা</span></h4>" +
        "<ul>" +
        "<li><b>CIP Included Minute:</b> CIP Stop − CIP Start (অটোমেটিক বসে, ম্যানুয়ালিও দেওয়া যায়)</li>" +
        "<li><b>Production Minute:</b> max(0, (Stop Time − Start Time) − CIP Included Minute)</li>" +
        "<li><b>Cartons:</b> floor((Current Counter − Old Counter) ÷ Carton Size)</li>" +
        "<li><b>Packet Count:</b> Cartons × Carton Size</li>" +
        "<li><b>Total Counter:</b> Packet Count + Old Counter</li>" +
        "<li><b>Run Time (min):</b> Packet Count ÷ Machine Speed Capacity</li>" +
        "<li><b>Total Stop Time:</b> floor(max(0, Production Minute − Run Time))</li>" +
        "<li><b>Extra Counter Time:</b> Run Time &gt; Production Minute হলে মূল Stop Time = 0 min এবং নিচে +XX min দেখাবে</li>" +
        "<li><b>Efficiency (%):</b> (1 − Total Stop Time ÷ Production Minute) × 100</li>" +
        "<li><b>Loss (%):</b> (Total PM Loss ÷ Packet Count) × 100</li>" +
        "<li><b>Production Finished Auto Loss:</b> +10 Empty Pack এবং +4 Full Pack</li>" +
        "<li><b>Machine Hrs Stop:</b> Input + (Machine Hrs +) − (Machine Hrs −)</li>" +
        "</ul></div>" +
        allLines.map((l) => {
          const s = cfg[l] || {};
          const isDual = dual.has(l);
          const isMan = manSS.has(l);
          const isSplit = splitStore.has(l);
          return (
            '<div class="v36-formula-card">' +
            "<h4><span>Machine " + esc(l) + "</span><small>" + (s.carton || 0) + " Pkt/Ctn</small></h4>" +
            "<ul>" +
            "<li><b>Speed Capacity:</b> " +
            (isDual
              ? "High = " + (s.high || 0) + " / Low = " + (s.low || 0) + " packs/min (Dual Speed)"
              : (s.capacity || s.high || 0) + " packs/min (Fixed)") +
            "</li>" +
            "<li><b>Start Time Loss:</b> " + (s.startEmpty || 0) + " Empty + " + (s.startFull || 0) + " Full</li>" +
            "<li><b>Short Stop Loss:</b> " +
            (isMan
              ? "Manual Input (Empty ও Full বক্সে + বা কমা দিয়ে যোগ করা যায়)"
              : "Auto প্রতি Short Stop-এ " + (s.shortEmpty || 80) + " Empty + " + (s.shortFull || 20) + " Full") +
            "</li>" +
            "<li><b>Store Loss Input:</b> " + (isSplit ? "Store (Random) + Store (Aim)" : "Single Store (Manual)") + "</li>" +
            "</ul></div>"
          );
        }).join("");
    }
  }

  function patchHelpFormulaPage() {
    const hp = document.getElementById("helpPage");
    if (!hp || document.getElementById("v36FormulaToggleBtn")) return;
    const firstCard = hp.querySelector(".card");
    if (!firstCard) return;
    const h2 = firstCard.querySelector("h2");
    if (!h2) return;

    const headRow = document.createElement("div");
    headRow.className = "v36-help-head-row";
    h2.parentNode.insertBefore(headRow, h2);
    headRow.appendChild(h2);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "v36FormulaToggleBtn";
    btn.className = "v36-formula-btn";
    btn.textContent = "📐 Formula";
    headRow.appendChild(btn);

    const fPanel = document.createElement("div");
    fPanel.id = "v36FormulaPanel";
    fPanel.hidden = true;
    fPanel.innerHTML =
      '<div class="v36-formula-tabs">' +
      '  <button type="button" class="v36-formula-tab active" id="v36FTabDaily">Daily Production Report</button>' +
      '  <button type="button" class="v36-formula-tab" id="v36FTabProd">Production Entry</button>' +
      "</div>" +
      '<div id="v36FormulaContent"></div>';
    firstCard.appendChild(fPanel);

    const guideNodes = Array.from(firstCard.children).filter((el) => el !== headRow && el !== fPanel);

    function setFormulaMode(open) {
      fPanel.hidden = !open;
      guideNodes.forEach((n) => (n.hidden = open));
      btn.textContent = open ? "← User Guide" : "📐 Formula";
      if (open) renderFormulaBody(document.getElementById("v36FTabProd").classList.contains("active") ? "prod" : "daily");
    }

    btn.onclick = () => setFormulaMode(fPanel.hidden);
    document.getElementById("v36FTabDaily").onclick = () => {
      document.getElementById("v36FTabDaily").classList.add("active");
      document.getElementById("v36FTabProd").classList.remove("active");
      renderFormulaBody("daily");
    };
    document.getElementById("v36FTabProd").onclick = () => {
      document.getElementById("v36FTabProd").classList.add("active");
      document.getElementById("v36FTabDaily").classList.remove("active");
      renderFormulaBody("prod");
    };

    window.__v36CloseFormulaIfOpen = () => {
      if (!fPanel.hidden) { setFormulaMode(false); return true; }
      return false;
    };
  }

  /* ========================================================================
     12. ADMIN PANEL: GLOBAL & PER-USER SYNC, USER PDF REPORTS, LIVE LEGAL
     ======================================================================== */
  function ensureAdminReportsModal() {
    if (document.getElementById("v36AdminReportsModal")) return;
    const m = document.createElement("div");
    m.id = "v36AdminReportsModal";
    m.hidden = true;
    m.innerHTML =
      '<div class="v36-ar-box">' +
      '  <div class="v36-ar-head"><b id="v36ArTitle">User Cloud Reports (PDF)</b><button type="button" class="danger" id="v36ArClose" style="padding:6px 12px">Close</button></div>' +
      '  <div class="v36-ar-list" id="v36ArList"><p class="note">Loading...</p></div>' +
      "</div>";
    document.body.appendChild(m);
    document.getElementById("v36ArClose").onclick = () => { m.hidden = true; };
  }

  window.v36AdminOpenUserReports = async function (uid, email) {
    ensureAdminReportsModal();
    const m = document.getElementById("v36AdminReportsModal");
    const listEl = document.getElementById("v36ArList");
    document.getElementById("v36ArTitle").textContent = "📄 Reports: " + (email || uid);
    listEl.innerHTML = '<p class="note">Firebase থেকে রিপোর্ট লোড হচ্ছে...</p>';
    m.hidden = false;

    const bridge = window.NARFirebaseBridge;
    if (!bridge?.adminListUserReports) {
      listEl.innerHTML = '<p class="note">Firebase Bridge লোড হয়নি।</p>';
      return;
    }
    try {
      const reps = await bridge.adminListUserReports(uid);
      window.__v36AdminFetchedReports = reps;
      if (!reps.length) {
        listEl.innerHTML = '<p class="note">এই ইউজারের এখনো কোনো অনলাইন সিংক করা রিপোর্ট নেই।</p>';
        return;
      }
      listEl.innerHTML = reps.map((rep, idx) => {
        const r = rep.r || rep;
        return (
          '<div class="saved-report-row">' +
          '<div class="pdf-icon">PDF</div>' +
          '<div class="saved-report-info">' +
          "<b>" + esc(r.line || "Report") + " • Shift " + esc(r.shift || "-") + "</b>" +
          "<small>" + esc(rep.date || "") + " • Eff: " + esc(r.eff ?? r.efficiency ?? 0) + "%</small>" +
          "</div>" +
          '<button type="button" class="primary" style="padding:8px 11px;font-size:12px" onclick="v36AdminViewCloudPdf(' + idx + ')">View PDF</button>' +
          "</div>"
        );
      }).join("");
    } catch (err) {
      listEl.innerHTML = '<p class="note" style="color:#fda4af">' + esc(err?.message || "লোড ব্যর্থ") + "</p>";
    }
  };

  window.v36AdminViewCloudPdf = async function (idx) {
    const rep = (window.__v36AdminFetchedReports || [])[idx];
    if (!rep) return;
    await buildAndOpenPdfWithNotes(rep, "User Production Report", null, false);
  };

  let activeLegalTab = "termsBn";
  const legalDraft = { termsBn: "", termsEn: "", privacyBn: "", privacyEn: "" };

  function injectAdminExtraCards() {
    const ap = document.getElementById("adminPage");
    if (!ap || document.getElementById("v36AdminSyncCard")) return;

    const syncCard = document.createElement("div");
    syncCard.id = "v36AdminSyncCard";
    syncCard.className = "card";
    syncCard.innerHTML =
      "<h3>🌐 Cloud Sync Control (Global Online / Offline)</h3>" +
      '<p class="note"><b>Offline (Default):</b> ইউজারদের রিপোর্ট শুধু তাদের ফোনেই সেভ হবে (০ Firebase Write)। <b>Online:</b> সব ইউজারের রিপোর্ট ফায়ারস্টোরে সিংক হবে এবং আপনি PDF দেখতে পারবেন।</p>' +
      '<div class="v36-sync-switch-row">' +
      '  <div><b>Global Cloud Sync</b><div id="v36GlobalSyncDesc" class="note" style="margin:2px 0 0">Current: Offline (Local Only)</div></div>' +
      '  <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin:0">' +
      '    <span id="v36GlobalSyncPill" class="v36-sync-pill off">OFFLINE</span>' +
      '    <input type="checkbox" id="v36GlobalSyncCheck" style="width:20px;height:20px">' +
      "  </label>" +
      "</div>" +
      '<button type="button" class="primary" id="v36SaveGlobalSyncBtn" style="width:100%">Save Global Sync Switch</button>';

    const legalCard = document.createElement("div");
    legalCard.id = "v36AdminLegalCard";
    legalCard.className = "card";
    legalCard.innerHTML =
      "<h3>📜 Live Terms &amp; Privacy Editor (বাংলা / EN)</h3>" +
      '<p class="note">এখান থেকে Terms &amp; Conditions এবং Privacy Policy এডিট করে Publish দিলে সাথে সাথে সব ইউজারের অ্যাপে লাইভ আপডেট হয়ে যাবে।</p>' +
      '<div class="v36-legal-ed-tabs">' +
      '  <button type="button" class="active" data-ltab="termsBn">Terms (বাংলা)</button>' +
      '  <button type="button" data-ltab="termsEn">Terms (English)</button>' +
      '  <button type="button" data-ltab="privacyBn">Privacy (বাংলা)</button>' +
      '  <button type="button" data-ltab="privacyEn">Privacy (English)</button>' +
      "</div>" +
      '<textarea id="v36LegalEditorArea" style="min-height:170px"></textarea>' +
      '<div class="actions" style="margin-top:8px">' +
      '  <button type="button" class="primary" id="v36PublishLegalBtn">☁ Save &amp; Publish Live</button>' +
      '  <button type="button" class="secondary" id="v36ResetLegalBtn">Load Default Text</button>' +
      "</div>";

    const usersCard = document.createElement("div");
    usersCard.id = "v36AdminCloudUsersCard";
    usersCard.className = "card";
    usersCard.innerHTML =
      "<h3>👥 Cloud Users — Per-User Online/Offline &amp; PDF Reports</h3>" +
      '<p class="note">প্রতিটি ইউজারকে আলাদাভাবে Default / Force Online / Force Offline করুন এবং অনলাইন ইউজারদের রিপোর্ট PDF দেখুন।</p>' +
      '<button type="button" class="secondary" id="v36RefreshCloudUsersBtn" style="margin-bottom:8px">↻ Refresh Cloud Users</button>' +
      '<div id="v36CloudUsersHost"><p class="note">Refresh চাপুন বা অ্যাডমিন লগইন করুন।</p></div>';

    ap.appendChild(syncCard);
    ap.appendChild(usersCard);
    ap.appendChild(legalCard);

    const chk = document.getElementById("v36GlobalSyncCheck");
    function paintGlobalSyncUI(on) {
      chk.checked = !!on;
      const pill = document.getElementById("v36GlobalSyncPill");
      const desc = document.getElementById("v36GlobalSyncDesc");
      pill.textContent = on ? "ONLINE" : "OFFLINE";
      pill.className = "v36-sync-pill " + (on ? "on" : "off");
      desc.textContent = on ? "Current: Online (Cloud Sync Active)" : "Current: Offline (Local Only)";
    }
    try {
      const m = JSON.parse(localStorage.getItem(META_CACHE_KEY) || "null") || {};
      paintGlobalSyncUI(!!m.globalOnlineSync);
    } catch (_) {}
    chk.onchange = () => paintGlobalSyncUI(chk.checked);

    document.getElementById("v36SaveGlobalSyncBtn").onclick = async () => {
      const bridge = window.NARFirebaseBridge;
      if (!bridge?.adminSetGlobalSync) return alert("Firebase Bridge পাওয়া যায়নি।");
      try {
        await bridge.adminSetGlobalSync(chk.checked);
        alert("Global Sync সফলভাবে " + (chk.checked ? "ONLINE" : "OFFLINE") + " করা হয়েছে!");
      } catch (e) {
        alert(e?.message || "সেভ ব্যর্থ হয়েছে।");
      }
    };

    function loadLegalIntoDraft() {
      const cur = getLiveLegalData();
      legalDraft.termsBn = cur.termsBn;
      legalDraft.termsEn = cur.termsEn;
      legalDraft.privacyBn = cur.privacyBn;
      legalDraft.privacyEn = cur.privacyEn;
      document.getElementById("v36LegalEditorArea").value = legalDraft[activeLegalTab] || "";
    }
    loadLegalIntoDraft();

    legalCard.querySelectorAll("[data-ltab]").forEach((b) => {
      b.onclick = () => {
        legalDraft[activeLegalTab] = document.getElementById("v36LegalEditorArea").value;
        activeLegalTab = b.getAttribute("data-ltab");
        legalCard.querySelectorAll("[data-ltab]").forEach((x) => x.classList.toggle("active", x === b));
        document.getElementById("v36LegalEditorArea").value = legalDraft[activeLegalTab] || "";
      };
    });

    document.getElementById("v36ResetLegalBtn").onclick = () => {
      legalDraft[activeLegalTab] = DEFAULT_LEGAL[activeLegalTab] || "";
      document.getElementById("v36LegalEditorArea").value = legalDraft[activeLegalTab];
    };

    document.getElementById("v36PublishLegalBtn").onclick = async () => {
      legalDraft[activeLegalTab] = document.getElementById("v36LegalEditorArea").value;
      const bridge = window.NARFirebaseBridge;
      if (!bridge?.adminSaveLegalContent) return alert("Firebase Bridge পাওয়া যায়নি।");
      try {
        await bridge.adminSaveLegalContent(legalDraft);
        alert("✓ Terms & Privacy (বাংলা + EN) লাইভ পাবলিশ হয়েছে!");
      } catch (e) {
        alert(e?.message || "পাবলিশ ব্যর্থ হয়েছে।");
      }
    };

    document.getElementById("v36RefreshCloudUsersBtn").onclick = () => renderV36CloudUsers();
    window.__v36SyncAdminCardsFromMeta = (meta) => {
      if (!meta) return;
      paintGlobalSyncUI(!!meta.globalOnlineSync);
      loadLegalIntoDraft();
    };
  }

  async function renderV36CloudUsers(preloadedList) {
    const host = document.getElementById("v36CloudUsersHost");
    if (!host) return;
    const bridge = window.NARFirebaseBridge;
    if (!bridge?.adminListUsers) return;
    try {
      const list = Array.isArray(preloadedList) ? preloadedList : await bridge.adminListUsers();
      if (!list.length) {
        host.innerHTML = '<p class="note">এখনো কোনো ক্লাউড ইউজার পাওয়া যায়নি।</p>';
        return;
      }
      host.innerHTML = list.map((u) => {
        const uid = u.uid || u.id || "";
        const email = u.email || "Unknown";
        const mode = String(u.syncMode || "default");
        const prem = u.isPremium ? "Paid" : "Free";
        return (
          '<div class="v36-user-cloud-row">' +
          "<div><b>" + esc(u.displayName || email) + "</b>" +
          '<div class="note" style="margin:2px 0 0">' + esc(email) + " • " + prem +
          (u.lastActiveDate ? " • Active: " + esc(u.lastActiveDate) : "") + "</div></div>" +
          '<div class="v36-user-cloud-controls">' +
          '<select onchange="v36ChangeUserSync(\'' + esc(uid) + '\', this.value)">' +
          '<option value="default"' + (mode === "default" ? " selected" : "") + ">Default (Global)</option>" +
          '<option value="online"' + (mode === "online" ? " selected" : "") + ">Force Online</option>" +
          '<option value="offline"' + (mode === "offline" ? " selected" : "") + ">Force Offline</option>" +
          "</select>" +
          '<button type="button" class="primary" style="padding:8px 11px;font-size:12px" onclick="v36AdminOpenUserReports(\'' +
          esc(uid) + "','" + esc(email) + '\')">📄 PDF</button>' +
          "</div></div>"
        );
      }).join("");
    } catch (_) {}
  }

  window.v36ChangeUserSync = async function (uid, mode) {
    const bridge = window.NARFirebaseBridge;
    if (!bridge?.adminSetUserSyncMode) return;
    try {
      await bridge.adminSetUserSyncMode(uid, mode);
    } catch (e) {
      alert(e?.message || "সিংক মোড পরিবর্তন হয়নি।");
    }
  };

  /* ========================================================================
     13. PERMANENT ADMIN PERSISTENCE + APP CONTROL FIX
     ======================================================================== */
  function readSavedAppControl() {
    let ctrl = {}, meta = {};
    try { ctrl = JSON.parse(localStorage.getItem("narAppControl_v2") || "{}") || {}; } catch (_) {}
    try { meta = JSON.parse(localStorage.getItem(META_CACHE_KEY) || "{}") || {}; } catch (_) {}
    const mCtrl = (meta.appControl && typeof meta.appControl === "object") ? meta.appControl : {};
    return {
      version: ctrl.version || meta.latestVersion || meta.appVersion || mCtrl.version || "1.2.0",
      maintenance: ctrl.maintenance || meta.maintenance || mCtrl.maintenance || "off",
      maintReason: ctrl.maintReason ?? meta.maintReason ?? mCtrl.maintReason ?? "",
      maintDuration: ctrl.maintDuration ?? meta.maintDuration ?? mCtrl.maintDuration ?? "",
      updateUrl: (ctrl.updateUrl || ctrl.apkUrl || meta.updateUrl || meta.apkUrl || meta.downloadUrl || mCtrl.updateUrl || "").trim(),
      notice: ctrl.notice ?? meta.updateNotice ?? meta.notice ?? mCtrl.notice ?? ""
    };
  }

  function fillAppControlInputs() {
    const c = readSavedAppControl();
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) el.value = val;
    };
    setVal("adminAppVersion", c.version);
    setVal("adminMaintenance", c.maintenance);
    setVal("adminMaintReason", c.maintReason);
    setVal("adminMaintDuration", c.maintDuration);
    setVal("adminUpdateUrl", c.updateUrl);
    setVal("adminUpdateNotice", c.notice);
  }

  function applyRemoteMetaRealtime(meta) {
    if (!meta || typeof meta !== "object") return;
    try { localStorage.setItem(META_CACHE_KEY, JSON.stringify(meta)); } catch (_) {}

    if (meta.featureAccess && typeof meta.featureAccess === "object") {
      try { localStorage.setItem("narFeatureAccess_v2", JSON.stringify(meta.featureAccess)); } catch (_) {}
    }
    if (meta.freeDailyLimit != null) {
      try { localStorage.setItem("narFreeDailyLimit_v1", String(meta.freeDailyLimit)); } catch (_) {}
    }
    if (meta.welcomeEnabled === "on" || meta.welcomeEnabled === "off") {
      try { localStorage.setItem("narWelcomePageEnabled_v1", meta.welcomeEnabled); } catch (_) {}
    }
    if (meta.appControl && typeof meta.appControl === "object") {
      try { localStorage.setItem("narAppControl_v2", JSON.stringify(meta.appControl)); } catch (_) {}
    }
    if (Array.isArray(meta.announcements)) {
      try { localStorage.setItem("narAnnouncements_v2", JSON.stringify(meta.announcements)); } catch (_) {}
    }

    fillAppControlInputs();
    if (typeof window.updateQuotaBanner === "function") window.updateQuotaBanner();
    if (typeof window.__v36SyncAdminCardsFromMeta === "function") window.__v36SyncAdminCardsFromMeta(meta);
    if (!document.getElementById("v36LegalModal")?.hidden) renderV36LegalContent();
    window.dispatchEvent(new CustomEvent("nar-meta-updated", { detail: meta }));
  }

  function applyUserDocRealtime(uData) {
    if (!uData || typeof uData !== "object") return;
    try {
      const signed = JSON.parse(localStorage.getItem("narSignedInUser_v2") || "null");
      if (signed && signed.role !== "Admin") {
        const now = Date.now();
        const revoked = uData.couponRevokedReason === "blocked" || uData.couponRevokedReason === "expired";
        const isPaid = !revoked && (Boolean(uData.isPremium) && (Boolean(uData.premiumUnlimited || uData.unlimitedDays) || Number(uData.premiumUntil || 0) > now));
        signed.plan = isPaid ? "Paid" : "Free Account";
        signed.paidFeatures = isPaid;
        if (Number(uData.storageMB || 0) > 0) signed.storageMB = Math.max(1024, Number(uData.storageMB));
        if (uData.premiumUntil) signed.expiresAt = new Date(Number(uData.premiumUntil)).toISOString();
        localStorage.setItem("narSignedInUser_v2", JSON.stringify(signed));
      }
    } catch (_) {}
    if (typeof window.updateQuotaBanner === "function") window.updateQuotaBanner();
    if (typeof window.renderMyAccount === "function") window.renderMyAccount();
  }

  async function hydrateAdminFromCloud() {
    const bridge = window.NARFirebaseBridge;
    if (!bridge?.adminHydrateAllData || !bridge.isOnline()) return;
    if (!bridge.isAdminUser(bridge.auth?.currentUser)) return;
    try {
      const data = await bridge.adminHydrateAllData();
      if (!data) return;
      if (data.meta) applyRemoteMetaRealtime(data.meta);
      if (data.priv) {
        if (data.priv.visitAccount) {
          localStorage.setItem("narAdminVisitAccount_v1", JSON.stringify(data.priv.visitAccount));
          const ve = document.getElementById("adminVisitEmail");
          const vp = document.getElementById("adminVisitPassword");
          if (ve) ve.value = data.priv.visitAccount.email || "";
          if (vp) vp.value = data.priv.visitAccount.password || "";
        }
        if (data.priv.localAdminKey) localStorage.setItem("narLocalAdminKey_v2", String(data.priv.localAdminKey));
        if (data.priv.psSettings) localStorage.setItem("psSettings", JSON.stringify(data.priv.psSettings));
        if (data.priv.shiftTimes) localStorage.setItem("psShiftTimeConfig", JSON.stringify(data.priv.shiftTimes));
      }
      if (Array.isArray(data.coupons) && data.coupons.length) {
        localStorage.setItem("narCouponsLocal", JSON.stringify(data.coupons));
        localStorage.setItem("narAdminCouponsLocal", JSON.stringify(data.coupons));
      }
      if (Array.isArray(data.complaints) && data.complaints.length) {
        localStorage.setItem("narSupportComplaints_v1", JSON.stringify(data.complaints));
      }
      if (Array.isArray(data.logs) && data.logs.length) {
        localStorage.setItem("narAdminLogsLocal", JSON.stringify(data.logs.map((l) => ({
          action: l.action || "",
          time: l.createdAtMs ? new Date(l.createdAtMs).toLocaleString() : ""
        }))));
      }
      if (typeof window.renderAdminPanel === "function") window.renderAdminPanel();
      fillAppControlInputs();
      renderV36CloudUsers(data.users);
    } catch (_) {}
  }

  function hookAdminPersistenceToCloud() {
    const wrap = (fnName, onAfter) => {
      const orig = window[fnName];
      if (typeof orig !== "function" || orig.__v36CloudWrapped) return;
      const wrapped = function () {
        const res = orig.apply(this, arguments);
        try { onAfter(arguments); } catch (_) {}
        return res;
      };
      wrapped.__v36CloudWrapped = true;
      window[fnName] = wrapped;
    };

    wrap("setFeatureAccess", () => {
      const cfg = JSON.parse(localStorage.getItem("narFeatureAccess_v2") || "{}");
      window.NARFirebaseBridge?.adminSaveAppConfig?.({ featureAccess: cfg }).catch(() => {});
    });
    wrap("saveWelcomePageSetting", () => {
      const v = localStorage.getItem("narWelcomePageEnabled_v1") || "on";
      window.NARFirebaseBridge?.adminSaveAppConfig?.({ welcomeEnabled: v }).catch(() => {});
    });
    wrap("v24SaveFreeDailyLimit", () => {
      const freeDailyLimit = Number(localStorage.getItem("narFreeDailyLimit_v1") || 2);
      window.NARFirebaseBridge?.adminSaveAppConfig?.({ freeDailyLimit }).catch(() => {});
    });
    wrap("saveAdminAnnouncement", () => {
      const announcements = JSON.parse(localStorage.getItem("narAnnouncements_v2") || "[]").slice(0, 20);
      window.NARFirebaseBridge?.adminSaveAppConfig?.({ announcements }).catch(() => {});
    });
    wrap("saveAdminVisitAccount", () => {
      const visitAccount = JSON.parse(localStorage.getItem("narAdminVisitAccount_v1") || "null");
      if (visitAccount) {
        window.NARFirebaseBridge?.adminSavePrivateSettings?.({ visitAccount }).catch(() => {});
      }
    });
    wrap("changeLocalAdminKey", () => {
      const k = localStorage.getItem("narLocalAdminKey_v2") || "";
      if (k) window.NARFirebaseBridge?.adminSavePrivateSettings?.({ localAdminKey: k }).catch(() => {});
    });
    wrap("submitSupportComplaint", () => {
      const list = JSON.parse(localStorage.getItem("narSupportComplaints_v1") || "[]");
      if (list[0]) window.NARFirebaseBridge?.submitSupportComplaintToCloud?.(list[0]).catch(() => {});
    });

    window.saveAppControl = async function () {
      const version = (document.getElementById("adminAppVersion")?.value || "1.2.0").trim();
      const maintenance = (document.getElementById("adminMaintenance")?.value || "off").trim();
      const maintReason = (document.getElementById("adminMaintReason")?.value || "").trim();
      const maintDuration = (document.getElementById("adminMaintDuration")?.value || "").trim();
      const updateUrl = (document.getElementById("adminUpdateUrl")?.value || "").trim();
      const notice = (document.getElementById("adminUpdateNotice")?.value || "").trim();
      const limEl = document.getElementById("adminFreeDailyLimit");
      const freeDailyLimit = limEl ? Math.max(0, Math.floor(Number(limEl.value) || 0)) : Number(localStorage.getItem("narFreeDailyLimit_v1") || 2);

      if (updateUrl && !/^https?:\/\//i.test(updateUrl)) {
        alert("সঠিক লিংক দিন (https:// দিয়ে শুরু হতে হবে)।");
        return;
      }

      const appControl = {
        version,
        latestVersion: version,
        appVersion: version,
        maintenance,
        maintReason,
        maintDuration,
        updateUrl,
        apkUrl: updateUrl,
        downloadUrl: updateUrl,
        notice,
        updateNotice: notice,
        updatedAtMs: Date.now()
      };

      try {
        localStorage.setItem("narAppControl_v2", JSON.stringify(appControl));
        localStorage.setItem("narFreeDailyLimit_v1", String(freeDailyLimit));
        const prevMeta = JSON.parse(localStorage.getItem(META_CACHE_KEY) || "{}") || {};
        localStorage.setItem(META_CACHE_KEY, JSON.stringify({
          ...prevMeta,
          version, latestVersion: version, appVersion: version,
          maintenance, maintReason, maintDuration,
          updateUrl, apkUrl: updateUrl, downloadUrl: updateUrl,
          notice, updateNotice: notice, freeDailyLimit, appControl
        }));
      } catch (_) {}

      const bridge = window.NARFirebaseBridge;
      let cloudMsg = "";
      if (bridge && typeof bridge.adminSaveAppConfig === "function") {
        try {
          await bridge.adminSaveAppConfig({
            version, latestVersion: version, appVersion: version,
            maintenance, maintReason, maintDuration,
            updateUrl, apkUrl: updateUrl, downloadUrl: updateUrl,
            notice, updateNotice: notice, freeDailyLimit, appControl
          });
          cloudMsg = "\n(Firebase Cloud-এও স্থায়ীভাবে সেভ হয়েছে ✓)";
        } catch (err) {
          cloudMsg = "\n(সতর্কতা: লোকালি সেভ হয়েছে, কিন্তু Cloud সেভ হয়নি: " + (err?.message || "Offline/Permission") + ")";
        }
      }

      if (typeof window.adminLog === "function") window.adminLog("App control updated");
      if (typeof window.updateQuotaBanner === "function") window.updateQuotaBanner();
      fillAppControlInputs();
      alert("App Control ও নতুন APK লিংক সেভ হয়েছে!" + cloudMsg);
    };

    window.narTriggerAppUpdate = function () {
      const c = readSavedAppControl();
      const url = c.updateUrl;
      if (!url || !/^https?:\/\//i.test(url)) {
        alert("কোনো আপডেট লিংক সেট করা নেই। Admin Panel → 12. App Control থেকে লিংক সেভ করুন।");
        return false;
      }
      if (/\.apk(\?|#|$)/i.test(url) && typeof window.narStartInAppApkUpdate === "function") {
        return window.narStartInAppApkUpdate(url, c.version || "1.2.0");
      }
      if (window.AndroidFileBridge && typeof window.AndroidFileBridge.openUrl === "function") {
        return window.AndroidFileBridge.openUrl(url);
      }
      window.open(url, "_blank", "noopener");
      return true;
    };

    const origRenderAdmin = window.renderAdminPanel;
    if (typeof origRenderAdmin === "function" && !origRenderAdmin.__v36UrlWrapped) {
      const wrappedAdmin = function () {
        const res = origRenderAdmin.apply(this, arguments);
        setTimeout(fillAppControlInputs, 30);
        return res;
      };
      wrappedAdmin.__v36UrlWrapped = true;
      window.renderAdminPanel = wrappedAdmin;
    }

    const origSaveRep = window.saveReport;
    if (typeof origSaveRep === "function" && !origSaveRep.__v36SyncWrapped) {
      window.saveReport = async function () {
        const res = await origSaveRep.apply(this, arguments);
        try {
          const hist = JSON.parse(localStorage.getItem("psHistory") || "[]");
          if (hist[0]) {
            if (!hist[0].id) {
              hist[0].id = "rep_" + Date.now();
              localStorage.setItem("psHistory", JSON.stringify(hist));
            }
            if (window.NARFirebaseBridge?.isCloudSyncEnabled?.()) {
              window.NARFirebaseBridge.syncUserReportToCloud(hist[0]).catch(() => {});
            }
          }
        } catch (_) {}
        return res;
      };
      window.saveReport.__v36SyncWrapped = true;
    }

    const origDelRep = window.deleteSavedReport;
    if (typeof origDelRep === "function" && !origDelRep.__v36SyncWrapped) {
      window.deleteSavedReport = function (i) {
        let repId = null;
        try {
          const hist = JSON.parse(localStorage.getItem("psHistory") || "[]");
          repId = hist[i]?.id || null;
        } catch (_) {}
        const res = origDelRep.apply(this, arguments);
        if (repId && window.NARFirebaseBridge?.isCloudSyncEnabled?.()) {
          window.NARFirebaseBridge.deleteUserReportFromCloud(repId).catch(() => {});
        }
        return res;
      };
      window.deleteSavedReport.__v36SyncWrapped = true;
    }
  }

  let unsubMeta = null, unsubUser = null;

  function attachRealtimeListeners() {
    const bridge = window.NARFirebaseBridge;
    if (!bridge) return;

    function startMeta() {
      if (unsubMeta) { try { unsubMeta(); } catch (_) {} }
      unsubMeta = bridge.subscribeRemoteMeta(applyRemoteMetaRealtime);
    }

    function startUser(user) {
      if (unsubUser) { try { unsubUser(); } catch (_) {} }
      if (!user) return;
      unsubUser = bridge.subscribeUserAccess(user, {
        onUserDoc: applyUserDocRealtime
      });
    }

    startMeta();
    bridge.watchAuth(({ user, isAdmin }) => {
      startUser(user);
      if (isAdmin && user) hydrateAdminFromCloud();
    });

    function onResumeOrOnline() {
      if (!bridge.isOnline()) return;
      bridge.fetchRemoteMeta().then((m) => m && applyRemoteMetaRealtime(m)).catch(() => {});
      const u = bridge.auth?.currentUser;
      if (u) {
        bridge.getPremiumStatus().then(() => {
          window.updateQuotaBanner?.();
          window.renderMyAccount?.();
        }).catch(() => {});
        if (bridge.isAdminUser(u)) hydrateAdminFromCloud();
      }
    }
    window.addEventListener("online", onResumeOrOnline);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") onResumeOrOnline();
    });
    window.addEventListener("focus", onResumeOrOnline);
  }

  /* ========================================================================
     14. HARDWARE BACK BUTTON INTEGRATION
     ======================================================================== */
  function patchHardwareBack() {
    const origBack = window.narHandleHardwareBack;
    window.narHandleHardwareBack = function () {
      const pzModal = document.getElementById("v36PhotoZoomModal");
      if (pzModal && !pzModal.hidden) { pzModal.hidden = true; return; }

      const legalModal = document.getElementById("v36LegalModal");
      if (legalModal && !legalModal.hidden) { closeV36Legal(); return; }

      const spModal = document.getElementById("v36SavePwModal");
      if (spModal && !spModal.hidden) { spModal.hidden = true; return; }

      const arModal = document.getElementById("v36AdminReportsModal");
      if (arModal && !arModal.hidden) { arModal.hidden = true; return; }

      if (typeof window.__v36CloseFormulaIfOpen === "function" && window.__v36CloseFormulaIfOpen()) {
        return;
      }

      if (typeof origBack === "function") origBack();
    };
  }

  /* ========================================================================
     15. BOOTSTRAP
     ======================================================================== */
  function initV36() {
    injectStyles();
    applyAnimSettings();
    patchHeaderAnimationSetting();
    patchProductionCipAndGrid();
    patchWelcomePage();
    patchSettingsPage();
    patchCalculator();
    patchProductionStopTime();
    initKeyboardAutoScroll();
    patchSavedFilesSearchAndFilter();
    patchPdfViewerFunctions();
    patchHelpFormulaPage();
    injectAdminExtraCards();
    hookAdminPersistenceToCloud();
    patchHardwareBack();
    fillAppControlInputs();

    if (typeof window.calculate === "function") window.calculate();
    if (typeof window.renderHistory === "function") window.renderHistory();

    if (window.NARFirebaseBridge) attachRealtimeListeners();
    else window.addEventListener("nar-firebase-ready", attachRealtimeListeners, { once: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(initV36, 80));
  } else {
    setTimeout(initV36, 80);
  }
})();

/* === V36.3: Set Installed App Version to 1.3.2 & Sync Update Box === */
(function () {
  "use strict";
  const INSTALLED_VER = "1.3.2";
  const CTRL_KEY = "narAppControl_v2";
  const META_KEY = "nar_remote_meta_cache";

  window.NAR_APP_VERSION = INSTALLED_VER;
  window.V23_APP_VERSION = INSTALLED_VER;

  function compareVer(a, b) {
    const pa = String(a || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    const pb = String(b || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const x = pa[i] || 0;
      const y = pb[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }

  function getRemoteControl() {
    let ctrl = {}, meta = {};
    try { ctrl = JSON.parse(localStorage.getItem(CTRL_KEY) || "{}") || {}; } catch (_) {}
    try { meta = JSON.parse(localStorage.getItem(META_KEY) || "{}") || {}; } catch (_) {}
    const mCtrl = (meta.appControl && typeof meta.appControl === "object") ? meta.appControl : {};
    return {
      version: String(meta.latestVersion || meta.appVersion || mCtrl.version || ctrl.version || INSTALLED_VER).trim(),
      notice: String(meta.updateNotice ?? meta.notice ?? mCtrl.notice ?? ctrl.notice ?? "").trim(),
      updateUrl: String(meta.updateUrl || meta.apkUrl || meta.downloadUrl || mCtrl.updateUrl || ctrl.updateUrl || "").trim()
    };
  }

  function applyVersionUI() {
    const verEl = document.getElementById("v23InstalledVersion");
    if (verEl) verEl.textContent = INSTALLED_VER;

    document.querySelectorAll("footer").forEach((ft) => {
      if (/Version\s+[0-9.]+/i.test(ft.innerHTML)) {
        ft.innerHTML = ft.innerHTML.replace(/Version\s+[0-9.]+/gi, "Version " + INSTALLED_VER);
      }
    });

    const box = document.getElementById("v23AppUpdateBox");
    if (!box) return;
    const remote = getRemoteControl();
    const hasNewer = compareVer(remote.version, INSTALLED_VER) > 0;
    box.hidden = !hasNewer;

    if (hasNewer) {
      const badge = document.getElementById("v23UpdateVerBadge");
      if (badge) badge.textContent = "New Version Available: v" + remote.version;
      const notes = document.getElementById("v23UpdateNotes");
      if (notes) {
        notes.textContent = remote.notice;
        notes.hidden = !remote.notice;
      }
    }
  }

  function initVersionPatch() {
    applyVersionUI();
    setTimeout(applyVersionUI, 600);
    setTimeout(applyVersionUI, 1800);

    const origOpenSetting = window.openSettingPage;
    if (typeof origOpenSetting === "function" && !origOpenSetting.__v36VerWrapped) {
      const wrapped = function (pageId) {
        const res = origOpenSetting.apply(this, arguments);
        if (pageId === "appInfoPage") setTimeout(applyVersionUI, 40);
        return res;
      };
      wrapped.__v36VerWrapped = true;
      window.openSettingPage = wrapped;
    }

    window.addEventListener("nar-meta-updated", () => {
      applyVersionUI();
      setTimeout(applyVersionUI, 120);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(initVersionPatch, 200));
  } else {
    setTimeout(initVersionPatch, 200);
  }
})();

/* === V36.4: Firebase Read-Saver & Duplicate/Deny Protection === */
(function () {
  "use strict";
  if (window.__v36ReadSaverInit) return;
  window.__v36ReadSaverInit = true;

  const META_COOLDOWN_MS = 5 * 60 * 1000;
  const PREM_COOLDOWN_MS = 5 * 60 * 1000;
  const ADMIN_COOLDOWN_MS = 5 * 60 * 1000;
  const USERS_COOLDOWN_MS = 2 * 60 * 1000;

  let lastUid = null;
  let lastMetaAt = 0, lastMetaVal = null, inflightMeta = null;
  let lastPremAt = 0, lastPremVal = null, inflightPrem = null;
  let lastAdminAt = 0, lastAdminVal = null, inflightAdmin = null;
  let lastUsersAt = 0, lastUsersVal = null, inflightUsers = null;

  function resetAllCaches() {
    lastMetaAt = 0; lastMetaVal = null; inflightMeta = null;
    lastPremAt = 0; lastPremVal = null; inflightPrem = null;
    lastAdminAt = 0; lastAdminVal = null; inflightAdmin = null;
    lastUsersAt = 0; lastUsersVal = null; inflightUsers = null;
  }

  function checkUidChanged(bridge) {
    const cur = bridge?.auth?.currentUser?.uid || null;
    if (cur !== lastUid) {
      lastUid = cur;
      lastPremAt = 0; lastPremVal = null; inflightPrem = null;
      lastAdminAt = 0; lastAdminVal = null; inflightAdmin = null;
      lastUsersAt = 0; lastUsersVal = null; inflightUsers = null;
    }
  }

  function patchBridge() {
    const bridge = window.NARFirebaseBridge;
    if (!bridge || bridge.__v36ReadSaverApplied) return;
    bridge.__v36ReadSaverApplied = true;

    if (typeof bridge.fetchRemoteMeta === "function") {
      const origMeta = bridge.fetchRemoteMeta.bind(bridge);
      bridge.fetchRemoteMeta = async function (force) {
        const now = Date.now();
        if (!force && lastMetaVal && now - lastMetaAt < META_COOLDOWN_MS) return lastMetaVal;
        if (inflightMeta) return inflightMeta;
        inflightMeta = origMeta().then((res) => {
          if (res) { lastMetaVal = res; lastMetaAt = Date.now(); }
          inflightMeta = null;
          return res;
        }).catch((err) => { inflightMeta = null; throw err; });
        return inflightMeta;
      };
    }

    if (typeof bridge.getPremiumStatus === "function") {
      const origPrem = bridge.getPremiumStatus.bind(bridge);
      bridge.getPremiumStatus = async function (force) {
        checkUidChanged(bridge);
        const now = Date.now();
        if (force !== true && lastPremVal && now - lastPremAt < PREM_COOLDOWN_MS) return lastPremVal;
        if (inflightPrem) return inflightPrem;
        inflightPrem = origPrem.apply(this, arguments).then((res) => {
          if (res) { lastPremVal = res; lastPremAt = Date.now(); }
          inflightPrem = null;
          return res;
        }).catch((err) => { inflightPrem = null; throw err; });
        return inflightPrem;
      };
    }

    if (typeof bridge.adminHydrateAllData === "function") {
      const origHydrate = bridge.adminHydrateAllData.bind(bridge);
      bridge.adminHydrateAllData = async function (force) {
        checkUidChanged(bridge);
        const u = bridge.auth?.currentUser;
        if (!u || (typeof bridge.isAdminUser === "function" && !bridge.isAdminUser(u))) return null;
        const now = Date.now();
        if (!force && lastAdminVal && now - lastAdminAt < ADMIN_COOLDOWN_MS) return lastAdminVal;
        if (inflightAdmin) return inflightAdmin;
        inflightAdmin = origHydrate().then((res) => {
          if (res) {
            lastAdminVal = res;
            lastAdminAt = Date.now();
            if (Array.isArray(res.users)) { lastUsersVal = res.users; lastUsersAt = Date.now(); }
          }
          inflightAdmin = null;
          return res;
        }).catch((err) => { inflightAdmin = null; throw err; });
        return inflightAdmin;
      };
    }

    if (typeof bridge.adminListUsers === "function") {
      const origUsers = bridge.adminListUsers.bind(bridge);
      bridge.adminListUsers = async function (force) {
        checkUidChanged(bridge);
        const u = bridge.auth?.currentUser;
        if (!u || (typeof bridge.isAdminUser === "function" && !bridge.isAdminUser(u))) return [];
        const now = Date.now();
        if (!force && lastUsersVal && now - lastUsersAt < USERS_COOLDOWN_MS) return lastUsersVal;
        if (inflightUsers) return inflightUsers;
        inflightUsers = origUsers().then((res) => {
          if (Array.isArray(res)) { lastUsersVal = res; lastUsersAt = Date.now(); }
          inflightUsers = null;
          return res;
        }).catch((err) => { inflightUsers = null; throw err; });
        return inflightUsers;
      };
    }

    ["adminSaveAppConfig", "adminSetGlobalSync", "adminSaveLegalContent"].forEach((fn) => {
      if (typeof bridge[fn] === "function") {
        const orig = bridge[fn].bind(bridge);
        bridge[fn] = async function () {
          const r = await orig.apply(this, arguments);
          lastMetaAt = 0;
          return r;
        };
      }
    });
    ["redeemCoupon", "applyCoupon", "activateCoupon"].forEach((fn) => {
      if (typeof bridge[fn] === "function") {
        const orig = bridge[fn].bind(bridge);
        bridge[fn] = async function () {
          const r = await orig.apply(this, arguments);
          lastPremAt = 0;
          return r;
        };
      }
    });

    document.addEventListener("click", (e) => {
      if (e.target && e.target.closest("#v36RefreshCloudUsersBtn")) lastUsersAt = 0;
    }, true);

    window.addEventListener("nar-meta-updated", (e) => {
      if (e?.detail) { lastMetaVal = e.detail; lastMetaAt = Date.now(); }
    });
    window.addEventListener("offline", resetAllCaches);
  }

  patchBridge();
  window.addEventListener("nar-firebase-ready", patchBridge);
  setTimeout(patchBridge, 300);
  setTimeout(patchBridge, 1200);
})();

/* ==========================================================================
   V36.7: 6 Fixes + All V36.6 Upgrades & Strict On-Demand Firebase Alignment
   1. Default Animation OFF   2. Efficiency 1-Decimal (No Round)
   3. C-Shift Report Planned Hours = Actual Run Hours
   4. Production Setting (Efficiency + Machines) True New-Page View
   5. Admin Panel True New-Page View (Settings Style)
   6. Live Temperature (Good Morning) + Footer Gap Fix + DD/MM/YYYY + Reason Save
   ========================================================================== */
(function () {
  "use strict";
  if (window.__v36Point7Loaded) return;
  window.__v36Point7Loaded = true;

  const ANIM_KEY = "narAnimSettings_v36";
  const ANIM_DEF_FLAG = "narAnimDefaultOffApplied_v366";
  const REASON_DRAFT_KEY = "tpReasonDraft_v366";
  const WEATHER_CACHE_KEY = "narLiveWeather_v366";

  function enforceDefaultAnimOff() {
    if (!localStorage.getItem(ANIM_DEF_FLAG)) {
      localStorage.setItem(ANIM_KEY, JSON.stringify({ home: false, others: false }));
      localStorage.setItem(ANIM_DEF_FLAG, "1");
    }
    try {
      const cfg = JSON.parse(localStorage.getItem(ANIM_KEY) || '{"home":false,"others":false}');
      if (document.body) {
        document.body.classList.toggle("v36-anim-home-off", !cfg.home);
        document.body.classList.toggle("v36-anim-others-off", !cfg.others);
      }
      const hCb = document.getElementById("v36AnimHomeToggle");
      const oCb = document.getElementById("v36AnimOthersToggle");
      const bar = document.getElementById("v36AnimStatusBar");
      if (hCb) hCb.checked = Boolean(cfg.home);
      if (oCb) oCb.checked = Boolean(cfg.others);
      if (bar && !cfg.home && !cfg.others) {
        bar.textContent = "⚡ All Animations OFF (Default)";
      }
    } catch (_) {}
  }

  function injectV367Styles() {
    if (document.getElementById("v367-style")) return;
    const st = document.createElement("style");
    st.id = "v367-style";
    st.textContent = `
      .v367-hidden,
      .v366-list-wrap[hidden],
      .v366-back-bar[hidden],
      #tpHeaderAnimPanel[hidden],
      #tpHeaderDesignPanel[hidden],
      #tpHeaderSizePanel[hidden] {
        display: none !important;
      }

      footer, .app-footer, .tp-footer {
        margin-bottom: 0 !important;
        padding-bottom: 4px !important;
      }
      main.app {
        padding-bottom: 58px !important;
      }
      main.app > section,
      main.app > .page,
      main.app > div.active {
        padding-bottom: 4px !important;
        margin-bottom: 0 !important;
      }

      .v366-list-wrap {
        display: grid;
        gap: 8px;
        margin: 8px 0 12px;
      }
      .v366-list-btn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 13px 14px !important;
        border-radius: 13px !important;
        background: #0d254e !important;
        border: 1.4px solid rgba(56, 189, 248, 0.42) !important;
        color: #ffffff !important;
        text-align: left !important;
        font-size: 13.5px !important;
        font-weight: 800 !important;
        cursor: pointer;
      }
      body[data-theme="arctic"] .v366-list-btn,
      body[data-theme="champagne"] .v366-list-btn {
        background: #f4f8fd !important;
        border-color: #b8cfee !important;
        color: #102a52 !important;
      }
      .v366-list-btn .v366-chev {
        font-size: 18px;
        font-weight: 900;
        color: #38bdf8;
        flex: 0 0 auto;
      }
      .v366-back-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 0 0 12px;
        padding-bottom: 8px;
        border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      }
      .v366-back-btn {
        padding: 8px 13px !important;
        border-radius: 10px !important;
        background: linear-gradient(120deg, #075985, #0284c7) !important;
        color: #ffffff !important;
        border: 1.3px solid #7dd3fc !important;
        font-size: 12.5px !important;
        font-weight: 800 !important;
      }
      .v366-refresh-cloud-btn {
        width: 100%;
        padding: 11px 14px !important;
        border-radius: 12px !important;
        background: linear-gradient(120deg, #047857, #10b981) !important;
        color: #ffffff !important;
        border: 1.4px solid #6ee7b7 !important;
        font-size: 13px !important;
        font-weight: 900 !important;
        margin-bottom: 10px !important;
      }

      .v366-weather-pill {
        display: inline-flex !important;
        align-items: center !important;
        gap: 4px !important;
        padding: 4px 9px !important;
        border-radius: 20px !important;
        background: rgba(6, 30, 72, 0.82) !important;
        border: 1.3px solid rgba(56, 189, 248, 0.65) !important;
        color: #e0f2fe !important;
        -webkit-text-fill-color: #e0f2fe !important;
        font-size: 12px !important;
        font-weight: 900 !important;
        white-space: nowrap !important;
        margin-right: 7px !important;
        flex: 0 0 auto !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25) !important;
        z-index: 5 !important;
      }
      body[data-theme="arctic"] .v366-weather-pill,
      body[data-theme="champagne"] .v366-weather-pill {
        background: #e8f2ff !important;
        border-color: #93c5fd !important;
        color: #0b3a82 !important;
        -webkit-text-fill-color: #0b3a82 !important;
      }
    `;
    document.head.appendChild(st);
  }

  function trunc1(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return "0.0";
    return (Math.trunc(n * 10) / 10).toFixed(1);
  }

  function fixDailyReportOutput() {
    const rep = document.getElementById("tpreport");
    if (!rep) return;

    function patchReportText(txt) {
      if (!txt || typeof txt !== "string") return txt;
      let out = txt;

      const actualMatch = out.match(/Actual\s*Run\s*Hours?\s*[:=\-]\s*([0-9]+(?:\.[0-9]+)?(?:\s*(?:hrs?|hours?|h))?)/i);
      if (actualMatch && actualMatch[1]) {
        const actualHrs = actualMatch[1].trim();
        out = out.replace(
          /(Planned\s*(?:Hours?|Time(?:\s*\(Auto\))?)\s*[:=\-]\s*)([^\n\r]+)/gi,
          (_, prefix) => prefix + actualHrs
        );
      }

      out = out.replace(/(Efficiency\s*[:=\-]\s*)(\d+(?:\.\d+)?)%/gi, (_, prefix, numStr) => {
        const n = parseFloat(numStr);
        return Number.isFinite(n) ? prefix + trunc1(n) + "%" : _;
      });
      return out;
    }

    rep.querySelectorAll("textarea, pre").forEach((el) => {
      const isTA = el.tagName === "TEXTAREA";
      const cur = isTA ? el.value : el.textContent;
      const next = patchReportText(cur);
      if (next !== cur) {
        if (isTA) el.value = next;
        else el.textContent = next;
      }
    });

    let actualRunVal = null;
    rep.querySelectorAll("tr, .summary-cell, div").forEach((row) => {
      const t = row.textContent || "";
      if (/actual\s*run\s*hours?/i.test(t) && !actualRunVal) {
        const m = t.match(/actual\s*run\s*hours?\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?(?:\s*(?:hrs?|hours?|h))?)/i);
        if (m && m[1]) actualRunVal = m[1].trim();
      }
    });

    rep.querySelectorAll("td, strong, span").forEach((el) => {
      if (el.children.length > 0) return;
      const txt = (el.textContent || "").trim();
      const prev = (el.previousElementSibling?.textContent || el.parentElement?.textContent || "");

      if (actualRunVal && /planned\s*(hours?|time)/i.test(prev) && !/actual\s*run/i.test(txt)) {
        if (/^[0-9]+(?:\.[0-9]+)?(?:\s*(?:hrs?|hours?|h))?$/i.test(txt) || /auto/i.test(txt)) {
          if (el.textContent !== actualRunVal) el.textContent = actualRunVal;
        }
      }

      if (/eff/i.test(prev) && /^\d+(?:\.\d+)?%$/.test(txt)) {
        const num = parseFloat(txt);
        if (Number.isFinite(num)) {
          const formatted = trunc1(num) + "%";
          if (el.textContent !== formatted) el.textContent = formatted;
        }
      }
    });
  }

  function patchEfficiencyAndDailyReport() {
    window.v366Trunc1Pct = (v) => trunc1(v) + "%";

    const origCalc = window.calculate;
    if (typeof origCalc === "function" && !origCalc.__v367EffWrapped) {
      const wrapped = function () {
        const r = origCalc.apply(this, arguments);
        if (r && (r.efficiency != null || r.eff != null)) {
          const tVal = trunc1(r.efficiency ?? r.eff);
          document.querySelectorAll("#results .summary-cell").forEach((cell) => {
            const sm = cell.querySelector("small");
            const st = cell.querySelector("strong");
            if (sm && st && /efficiency/i.test(sm.textContent)) {
              st.textContent = tVal + "%";
            }
          });
        }
        return r;
      };
      wrapped.__v367EffWrapped = true;
      window.calculate = wrapped;
    }

    const repEl = document.getElementById("tpreport");
    if (repEl && typeof MutationObserver !== "undefined") {
      let busy = false;
      new MutationObserver(() => {
        if (busy) return;
        busy = true;
        try { fixDailyReportOutput(); } catch (_) {}
        setTimeout(() => { busy = false; }, 40);
      }).observe(repEl, { childList: true, subtree: true, characterData: true });
      repEl.addEventListener("input", () => setTimeout(fixDailyReportOutput, 60));
      repEl.addEventListener("change", () => setTimeout(fixDailyReportOutput, 60));
      repEl.addEventListener("click", () => setTimeout(fixDailyReportOutput, 100));
    }
  }

  function patchProductionSettingNewPageList() {
    const psPage =
      document.getElementById("productionSettingPage") ||
      document.getElementById("prodSettingPage") ||
      document.getElementById("machineSettingPage") ||
      Array.from(document.querySelectorAll("#settings > div, .settings-subpage")).find(
        (el) => /L-05B/i.test(el.textContent || "") && el.querySelectorAll("input").length > 4
      );
    if (!psPage || psPage.dataset.v367ListBuilt) return;

    const allCards = Array.from(psPage.querySelectorAll(".card, .machine-card, .setting-machine-card")).filter(
      (c) => c.parentElement === psPage || c.parentElement?.parentElement === psPage
    );
    const items = allCards.filter((c) => {
      const t = c.textContent || "";
      return /efficiency|L-\d{2}[A-Z]?/i.test(t) && c.querySelector("input, select");
    });
    if (items.length < 2) return;
    psPage.dataset.v367ListBuilt = "1";

    const host = items[0].parentElement;
    const backBar = document.createElement("div");
    backBar.className = "v366-back-bar v367-hidden";
    backBar.innerHTML = '<button type="button" class="v366-back-btn" id="v367ProdSetBackBtn">← Back to Production Settings</button>';

    const listWrap = document.createElement("div");
    listWrap.id = "v367ProdSetListWrap";
    listWrap.className = "v366-list-wrap";

    host.insertBefore(backBar, items[0]);
    host.insertBefore(listWrap, items[0]);

    function showList() {
      items.forEach((c) => c.classList.add("v367-hidden"));
      backBar.classList.add("v367-hidden");
      listWrap.classList.remove("v367-hidden");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openItemPage(card) {
      items.forEach((c) => c.classList.toggle("v367-hidden", c !== card));
      listWrap.classList.add("v367-hidden");
      backBar.classList.remove("v367-hidden");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    items.forEach((card, i) => {
      card.classList.add("v367-hidden");
      const head = card.querySelector("h2, h3, h4, b, strong");
      const mMatch = (head?.textContent || card.textContent || "").match(/L-\d{2}[A-Z]?/i);
      const isEff = /efficiency/i.test(head?.textContent || "") && !mMatch;
      const title = isEff
        ? "⚡ Efficiency Settings"
        : (head ? head.textContent.trim() : (mMatch ? "Machine " + mMatch[0] : "Machine #" + (i + 1)));

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "v366-list-btn";
      btn.innerHTML = "<span>" + (isEff ? title : "⚙️ " + title) + '</span><span class="v366-chev">›</span>';
      btn.onclick = () => openItemPage(card);
      listWrap.appendChild(btn);
    });

    backBar.querySelector("#v367ProdSetBackBtn").onclick = showList;
    window.__v367CloseProdSetIfOpen = () => {
      if (!backBar.classList.contains("v367-hidden")) {
        showList();
        return true;
      }
      return false;
    };
  }

  function patchAdminPanelNewPageList() {
    const ap = document.getElementById("adminPage");
    if (!ap || ap.dataset.v367AdminListBuilt) return;

    const cards = Array.from(ap.children).filter((el) => el.classList && el.classList.contains("card"));
    if (cards.length < 2) return;
    ap.dataset.v367AdminListBuilt = "1";

    const refreshBtn = document.createElement("button");
    refreshBtn.type = "button";
    refreshBtn.id = "v366AdminRefreshCloudBtn";
    refreshBtn.className = "v366-refresh-cloud-btn";
    refreshBtn.textContent = "↻ Refresh Cloud (On-Demand Sync)";
    refreshBtn.onclick = async () => {
      const bridge = window.NARFirebaseBridge;
      if (!bridge?.adminHydrateAllData) return alert("Firebase Bridge লোড হয়নি।");
      refreshBtn.textContent = "⏳ Connecting & Syncing...";
      refreshBtn.disabled = true;
      try {
        window.__v366AllowAdminHydrate = true;
        const data = await bridge.adminHydrateAllData(true);
        window.__v366AllowAdminHydrate = false;
        if (data?.meta) {
          localStorage.setItem("nar_remote_meta_cache", JSON.stringify(data.meta));
          window.dispatchEvent(new CustomEvent("nar-meta-updated", { detail: data.meta }));
        }
        if (typeof window.renderAdminPanel === "function") window.renderAdminPanel();
        refreshBtn.textContent = "✓ Cloud Refreshed (Auto-Disconnect)";
        setTimeout(() => { refreshBtn.textContent = "↻ Refresh Cloud (On-Demand Sync)"; }, 2500);
      } catch (e) {
        window.__v366AllowAdminHydrate = false;
        refreshBtn.textContent = "↻ Refresh Cloud (On-Demand Sync)";
        alert(e?.message || "Refresh ব্যর্থ হয়েছে।");
      } finally {
        refreshBtn.disabled = false;
      }
    };

    const backBar = document.createElement("div");
    backBar.className = "v366-back-bar v367-hidden";
    backBar.innerHTML = '<button type="button" class="v366-back-btn" id="v366AdminBackBtn">← Back to Admin Panel</button>';

    const listWrap = document.createElement("div");
    listWrap.id = "v366AdminListWrap";
    listWrap.className = "v366-list-wrap";

    ap.insertBefore(refreshBtn, cards[0]);
    ap.insertBefore(backBar, cards[0]);
    ap.insertBefore(listWrap, cards[0]);

    function showAdminList() {
      cards.forEach((c) => c.classList.add("v367-hidden"));
      backBar.classList.add("v367-hidden");
      listWrap.classList.remove("v367-hidden");
      refreshBtn.classList.remove("v367-hidden");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openAdminCard(card) {
      cards.forEach((c) => c.classList.toggle("v367-hidden", c !== card));
      listWrap.classList.add("v367-hidden");
      refreshBtn.classList.add("v367-hidden");
      backBar.classList.remove("v367-hidden");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    cards.forEach((card, idx) => {
      card.classList.add("v367-hidden");
      const head = card.querySelector("h2, h3, h4");
      const title = head ? head.textContent.trim() : "Admin Option " + (idx + 1);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "v366-list-btn";
      btn.innerHTML = "<span>" + title + '</span><span class="v366-chev">›</span>';
      btn.onclick = () => openAdminCard(card);
      listWrap.appendChild(btn);
    });

    backBar.querySelector("#v366AdminBackBtn").onclick = showAdminList;
    window.__v366CloseAdminCardIfOpen = () => {
      if (!backBar.classList.contains("v367-hidden")) {
        showAdminList();
        return true;
      }
      return false;
    };

    const origOpenSetting = window.openSettingPage;
    if (typeof origOpenSetting === "function" && !origOpenSetting.__v367DiscWrapped) {
      const wrapped = function (pageId) {
        if (pageId !== "adminPage") {
          showAdminList();
          window.NARFirebaseBridge?.scheduleDisconnect?.(3000);
        }
        return origOpenSetting.apply(this, arguments);
      };
      wrapped.__v367DiscWrapped = true;
      window.openSettingPage = wrapped;
    }
  }

  function patchReasonPersistence() {
    const prod = document.getElementById("production");
    if (!prod) return;

    function getReasonFields() {
      return Array.from(prod.querySelectorAll('textarea, input[type="text"]')).filter((el) =>
        /reason/i.test((el.id || "") + " " + (el.name || "") + " " + (el.placeholder || ""))
      );
    }

    function saveReasons() {
      const data = {};
      getReasonFields().forEach((el, i) => { data[el.id || "r_" + i] = el.value || ""; });
      try { localStorage.setItem(REASON_DRAFT_KEY, JSON.stringify(data)); } catch (_) {}
    }

    function restoreReasons() {
      try {
        const saved = JSON.parse(localStorage.getItem(REASON_DRAFT_KEY) || "null");
        if (!saved) return;
        getReasonFields().forEach((el, i) => {
          const k = el.id || "r_" + i;
          if (saved[k] && !el.value) el.value = saved[k];
        });
      } catch (_) {}
    }

    prod.addEventListener("input", (e) => {
      if (e.target && /reason/i.test((e.target.id || "") + " " + (e.target.placeholder || ""))) saveReasons();
    });
    restoreReasons();

    const origReset = window.resetForm;
    if (typeof origReset === "function" && !origReset.__v366ReasonReset) {
      const wrapped = function () {
        getReasonFields().forEach((el) => (el.value = ""));
        try { localStorage.removeItem(REASON_DRAFT_KEY); } catch (_) {}
        return origReset.apply(this, arguments);
      };
      wrapped.__v366ReasonReset = true;
      window.resetForm = wrapped;
    }
  }

  function toDMY(dateStr) {
    if (!dateStr) return "";
    return String(dateStr).replace(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, (_, m, d, y) => {
      return String(d).padStart(2, "0") + "/" + String(m).padStart(2, "0") + "/" + y;
    });
  }

  function patchSavedFilesDateFormat() {
    const origRender = window.renderHistory;
    if (typeof origRender === "function" && !origRender.__v366DateWrapped) {
      const wrapped = function () {
        const res = origRender.apply(this, arguments);
        const list = document.getElementById("historyList");
        if (list) {
          list.querySelectorAll(".saved-report-info b, .saved-report-info small").forEach((el) => {
            el.textContent = toDMY(el.textContent);
          });
        }
        return res;
      };
      wrapped.__v366DateWrapped = true;
      window.renderHistory = wrapped;
      window.renderHistory();
    }
  }

  function weatherIcon(code) {
    const c = Number(code);
    if (c === 0) return "☀️";
    if (c <= 3) return "⛅";
    if (c <= 48) return "🌫️";
    if (c <= 67) return "🌧️";
    if (c <= 82) return "🌦️";
    return "⛈️";
  }

  function initLiveTemperature() {
    if (document.getElementById("v366WeatherPill")) return;

    const scope = document.querySelector("#home") || document.body;
    const greetEl = Array.from(document.querySelectorAll("header *, #home *")).find((el) => {
      if (el.children.length > 2) return false;
      return /good\s+(morning|afternoon|evening|night)/i.test(el.textContent || "");
    });
    if (!greetEl) return;

    const panel = greetEl.closest(".card, header, section, div") || greetEl.parentElement;
    const logo = panel ? panel.querySelector("img, svg, .tp-logo, .brand-logo") : null;

    const pill = document.createElement("span");
    pill.id = "v366WeatherPill";
    pill.className = "v366-weather-pill";
    pill.textContent = "⛅ --°C";

    try {
      const cached = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || "null");
      if (cached && cached.temp != null) {
        pill.textContent = cached.icon + " " + Math.round(cached.temp) + "°C";
      }
    } catch (_) {}

    if (logo && logo.parentElement) {
      logo.parentElement.insertBefore(pill, logo);
    } else if (greetEl.parentElement) {
      greetEl.parentElement.insertBefore(pill, greetEl.nextSibling);
    } else {
      scope.prepend(pill);
    }

    async function fetchTemp(lat, lon) {
      if (navigator.onLine === false) return;
      try {
        const url =
          "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
          "&longitude=" + lon + "&current=temperature_2m,weather_code&timezone=auto";
        const res = await fetch(url);
        if (!res.ok) return;
        const j = await res.json();
        const t = j?.current?.temperature_2m;
        const wc = j?.current?.weather_code;
        if (t != null) {
          const ico = weatherIcon(wc);
          pill.textContent = ico + " " + Math.round(t) + "°C";
          localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify({ temp: t, icon: ico, ts: Date.now() }));
        }
      } catch (_) {}
    }

    fetchTemp(23.95, 90.63);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchTemp(pos.coords.latitude.toFixed(3), pos.coords.longitude.toFixed(3)),
        () => {},
        { timeout: 5000, maximumAge: 600000 }
      );
    }
  }

  function guardBackgroundAdminHydrate() {
    const bridge = window.NARFirebaseBridge;
    if (!bridge || bridge.__v366StrictGuard || typeof bridge.adminHydrateAllData !== "function") return;
    bridge.__v366StrictGuard = true;
    const prev = bridge.adminHydrateAllData.bind(bridge);
    bridge.adminHydrateAllData = async function () {
      if (!window.__v366AllowAdminHydrate) return null;
      return prev.apply(this, arguments);
    };
  }

  function patchV367Back() {
    const orig = window.narHandleHardwareBack;
    if (typeof orig === "function" && !orig.__v367BackWrapped) {
      const wrapped = function () {
        if (typeof window.__v366CloseAdminCardIfOpen === "function" && window.__v366CloseAdminCardIfOpen()) return;
        if (typeof window.__v367CloseProdSetIfOpen === "function" && window.__v367CloseProdSetIfOpen()) return;
        return orig.apply(this, arguments);
      };
      wrapped.__v367BackWrapped = true;
      window.narHandleHardwareBack = wrapped;
    }
  }

  function bootV367() {
    injectV367Styles();
    enforceDefaultAnimOff();
    patchEfficiencyAndDailyReport();
    patchProductionSettingNewPageList();
    patchAdminPanelNewPageList();
    patchReasonPersistence();
    patchSavedFilesDateFormat();
    initLiveTemperature();
    guardBackgroundAdminHydrate();
    patchV367Back();
  }

  setTimeout(bootV367, 250);
  setTimeout(bootV367, 1200);
  window.addEventListener("nar-firebase-ready", guardBackgroundAdminHydrate);
})();
