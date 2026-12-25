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

      .v36-cip-time-cell { min-width: 0 !important; display: flex !important; flex-direction: column !important; justify-content: flex-end !important; }
      .v36-cip-pair { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 6px !important; width: 100% !important; }
      .v36-cip-field { min-width: 0 !important; display: flex !important; flex-direction: column !important; }
      html body #production .v36-cip-field label { font-size: 10.5px !important; padding: 3px 6px !important; margin-bottom: 5px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; max-width: 100% !important; }
      html body #production .v36-cip-field input[type="time"] { width: 100% !important; min-width: 0 !important; padding: 9px 4px !important; font-size: 12px !important; box-sizing: border-box !important; }

      #v36PhotoZoomModal { position: fixed !important; inset: 0 !important; z-index: 200350 !important; background: rgba(2, 10, 26, 0.96) !important; backdrop-filter: blur(8px) !important; display: flex !important; flex-direction: column !important; }
      #v36PhotoZoomModal[hidden] { display: none !important; }
      .v36-pz-bar { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important; padding: max(12px, env(safe-area-inset-top, 10px)) 12px 10px !important; background: linear-gradient(110deg, #06204e, #0a428f) !important; border-bottom: 1.6px solid #2ef2a9 !important; flex: 0 0 auto !important; }
      .v36-pz-controls { display: inline-flex !important; align-items: center !important; gap: 6px !important; }
      .v36-pz-btn { min-width: 38px !important; height: 36px !important; padding: 0 11px !important; border-radius: 9px !important; border: 1.3px solid #38bdf8 !important; background: rgba(8, 28, 66, 0.9) !important; color: #ffffff !important; -webkit-text-fill-color: #ffffff !important; font-size: 15px !important; font-weight: 900 !important; cursor: pointer !important; touch-action: manipulation !important; }
      .v36-pz-val { font-size: 12.5px !important; min-width: 58px !important; }
      .v36-pz-close { background: #b91c1c !important; border-color: #fca5a5 !important; font-size: 13px !important; padding: 0 13px !important; }
      .v36-pz-stage { flex: 1 1 auto !important; overflow: auto !important; display: flex !important; align-items: center !important; justify-content: center !important; padding: 16px !important; touch-action: pan-x pan-y !important; -webkit-overflow-scrolling: touch !important; }
      .v36-pz-inner { display: flex !important; align-items: center !important; justify-content: center !important; min-width: 100%; min-height: 100%; }
      #v36PhotoZoomImg { display: block !important; max-width: none !important; max-height: none !important; border-radius: 8px !important; box-shadow: 0 10px 36px rgba(0, 0, 0, 0.65) !important; user-select: none !important; -webkit-user-select: none !important; transition: width 0.12s ease !important; }
      .v36-pz-hint { text-align: center !important; padding: 7px 10px max(9px, env(safe-area-inset-bottom, 8px)) !important; font-size: 11.5px !important; font-weight: 700 !important; color: #93c5fd !important; background: #04122b !important; border-top: 1px solid rgba(56, 189, 248, 0.25) !important; }

      #headerSettingPage .tp-hdr-mode-tabs { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 6px !important; }
      #headerSettingPage .tp-hdr-mode-tab { min-width: 0 !important; padding: 9px 4px !important; font-size: 11.5px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }
      .v36-anim-panel { margin-top: 12px; display: grid; gap: 10px; }
      .v36-anim-card { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 13px 14px; border-radius: 13px; background: #0d254e; border: 1.4px solid rgba(56, 189, 248, 0.42); }
      body[data-theme="arctic"] .v36-anim-card, body[data-theme="champagne"] .v36-anim-card { background: #f4f8fd; border-color: #b8cfee; }
      .v36-anim-info { min-width: 0; flex: 1; }
      .v36-anim-info b { display: block; font-size: 14px; font-weight: 900; color: #ffffff; margin-bottom: 3px; }
      body[data-theme="arctic"] .v36-anim-info b, body[data-theme="champagne"] .v36-anim-info b { color: #102a52 !important; }
      .v36-anim-info small { display: block; font-size: 11.5px; line-height: 1.4; color: #c6dff8; font-weight: 600; }
      body[data-theme="arctic"] .v36-anim-info small, body[data-theme="champagne"] .v36-anim-info small { color: #466083 !important; }
      .v36-toggle { position: relative; display: inline-flex; align-items: center; cursor: pointer; flex: 0 0 auto; margin: 0 !important; padding: 0 !important; background: transparent !important; border: 0 !important; box-shadow: none !important; }
      .v36-toggle input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
      .v36-toggle-track { width: 50px; height: 28px; border-radius: 28px; background: #334155; border: 1.5px solid #64748b; position: relative; transition: background .18s ease, border-color .18s ease; display: block; }
      .v36-toggle-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: 21px; height: 21px; border-radius: 50%; background: #ffffff; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35); transition: transform .18s ease; }
      .v36-toggle input:checked + .v36-toggle-track { background: linear-gradient(120deg, #059669, #10b981); border-color: #6ee7b7; }
      .v36-toggle input:checked + .v36-toggle-track::after { transform: translateX(22px); }
      .v36-anim-status-bar { padding: 9px 12px; border-radius: 10px; background: rgba(16, 185, 129, 0.14); border: 1.2px solid #34d399; color: #6ee7b7 !important; font-size: 12px; font-weight: 800; text-align: center; }

      body.v36-anim-home-off #home .dashboard-kpis, body.v36-anim-home-off #home .dashboard-kpis *, body.v36-anim-home-off #home .dashboard-kpis *::before, body.v36-anim-home-off #home .dashboard-kpis *::after, body.v36-anim-home-off #home .tp-neon-panel, body.v36-anim-home-off #home .tp-neon-panel *, body.v36-anim-home-off #home .tp-neon-panel *::before, body.v36-anim-home-off #home .tp-neon-panel *::after { animation: none !important; animation-play-state: paused !important; transition: none !important; }
      body.v36-anim-others-off header.tp-header, body.v36-anim-others-off header.tp-header *, body.v36-anim-others-off header.tp-header *::before, body.v36-anim-others-off header.tp-header *::after, body.v36-anim-others-off nav.tp-bottom-nav, body.v36-anim-others-off nav.tp-bottom-nav *, body.v36-anim-others-off nav.tp-bottom-nav *::before, body.v36-anim-others-off nav.tp-bottom-nav *::after, body.v36-anim-others-off #home .tp-home-pill-row, body.v36-anim-others-off #home .tp-home-pill-row *, body.v36-anim-others-off #home .tp-entry-actions, body.v36-anim-others-off #home .tp-entry-actions *, body.v36-anim-others-off #home .recent-card, body.v36-anim-others-off #home .recent-card *, body.v36-anim-others-off #home .new-home-content, body.v36-anim-others-off #home .new-home-content *, body.v36-anim-others-off #production, body.v36-anim-others-off #production *, body.v36-anim-others-off #tpreport, body.v36-anim-others-off #tpreport *, body.v36-anim-others-off #settings, body.v36-anim-others-off #settings *, body.v36-anim-others-off #notes, body.v36-anim-others-off #notes *, body.v36-anim-others-off #prodSummary, body.v36-anim-others-off #prodSummary *, body.v36-anim-others-off #history, body.v36-anim-others-off #history *, body.v36-anim-others-off #tpMiniCalc, body.v36-anim-others-off #tpMiniCalc *, body.v36-anim-others-off #welcomeGate, body.v36-anim-others-off #welcomeGate *, body.v36-anim-others-off footer, body.v36-anim-others-off footer * { animation: none !important; animation-play-state: paused !important; transition: none !important; }
      body.v36-anim-home-off.v36-anim-others-off *, body.v36-anim-home-off.v36-anim-others-off *::before, body.v36-anim-home-off.v36-anim-others-off *::after { animation: none !important; animation-play-state: paused !important; transition: none !important; }

      .v36-tc-row{display:flex;align-items:flex-start;gap:9px;margin:2px 0 10px;padding:8px 10px;border-radius:11px;background:#f0f7ff;border:1.5px solid #bfd7f7;text-align:left;transition:border-color .2s}
      .v36-tc-row.v36-shake{animation:v36Shake .36s ease;border-color:#dc2626!important;background:#fff1f2!important}
      .v36-tc-row input[type="checkbox"]{width:19px!important;height:19px!important;min-width:19px!important;margin:1px 0 0!important;accent-color:#0a4bb8;cursor:pointer;flex:0 0 19px}
      .v36-tc-label{font-size:12.5px!important;line-height:1.45!important;color:#0b2454!important;-webkit-text-fill-color:#0b2454!important;font-weight:700!important;margin:0!important;display:block!important;padding:0!important;background:transparent!important}
      .v36-tc-link{background:transparent!important;border:0!important;padding:0!important;margin:0!important;color:#0b57d0!important;-webkit-text-fill-color:#0b57d0!important;text-decoration:underline!important;font-weight:900!important;font-size:12.5px!important;cursor:pointer;display:inline!important}
      .v36-tc-err{margin:-6px 0 10px;font-size:12px;font-weight:800;color:#b91c1c;text-align:left;padding-left:4px}
      @keyframes v36Shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}50%{transform:translateX(6px)}75%{transform:translateX(-4px)}}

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

      html body #v36SavePwModal{position:fixed!important;inset:0!important;z-index:200150!important;background:rgba(3,12,32,.76)!important;backdrop-filter:blur(5px)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important}
      html body #v36SavePwModal[hidden]{display:none!important}
      html body #v36SavePwModal .v36-savepw-box{width:min(380px,100%)!important;background:#ffffff!important;color:#0b214f!important;border-radius:18px!important;padding:18px!important;border:2px solid #1976d2!important;box-shadow:0 18px 46px rgba(0,0,0,.45)!important}
      html body #v36SavePwModal .v36-savepw-box h3{margin:0 0 8px!important;font-size:16px!important;font-weight:900!important;color:#072a6b!important;-webkit-text-fill-color:#072a6b!important;background:transparent!important;border:0!important;padding:0!important;box-shadow:none!important}
      html body #v36SavePwModal .v36-savepw-box p{margin:0 0 12px!important;font-size:13px!important;line-height:1.45!important;color:#243b63!important;-webkit-text-fill-color:#243b63!important;font-weight:700!important}
      html body #v36SavePwModal .v36-savepw-preview{padding:10px 12px!important;border-radius:11px!important;background:#e8f2ff!important;border:1.5px solid #93c5fd!important;margin-bottom:13px!important}
      html body #v36SavePwModal #v36SpEmail, html body #v36SavePwModal .v36-sp-email-val{display:block!important;font-size:14px!important;font-weight:900!important;color:#0a3d91!important;-webkit-text-fill-color:#0a3d91!important;background:transparent!important;border:0!important;padding:0!important;margin:0 0 3px!important;box-shadow:none!important;word-break:break-all!important;opacity:1!important}
      html body #v36SavePwModal .v36-sp-dots{display:block!important;font-size:12.5px!important;letter-spacing:2.5px!important;color:#334155!important;-webkit-text-fill-color:#334155!important;font-weight:900!important;opacity:1!important}
      html body #v36SavePwModal .v36-savepw-btns{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}
      html body #v36SavePwModal .v36-savepw-btns button{padding:11px!important;border-radius:10px!important;font-size:13px!important;font-weight:800!important;border:0!important}
      html body #v36SavePwModal .v36-btn-save{background:linear-gradient(100deg,#063288,#0a57c7)!important;color:#ffffff!important;-webkit-text-fill-color:#ffffff!important}
      html body #v36SavePwModal .v36-btn-no{background:#e2ecf8!important;color:#1b3661!important;-webkit-text-fill-color:#1b3661!important}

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

      .v36-extra-min{display:block;font-size:12.5px;font-weight:900;color:#22c55e!important;margin-top:2px;letter-spacing:.3px}
      .v36-filter-bar{display:grid;grid-template-columns:1.35fr 0.95fr;gap:8px;margin:0 0 10px}
      .v36-filter-bar input,.v36-filter-bar select{min-height:40px;padding:8px 10px!important;font-size:13px!important;font-weight:700!important;border-radius:10px!important}
      .v36-filter-count{font-size:11.5px;font-weight:800;color:#4ef2c2!important;margin:-4px 0 8px}
      #tpMiniCalc .mini-calc-keys button,#tpMiniCalc .v23-calc-iconbtn{touch-action:manipulation!important;user-select:none!important;-webkit-user-select:none!important;-webkit-tap-highlight-color:transparent!important}
      #tpMiniCalc .v23-ck-eq{grid-column:auto!important}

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

      .v36-sync-switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 13px;border-radius:12px;background:#0c254d;border:1.4px solid #38bdf8;margin:8px 0}
      .v36-sync-pill{padding:4px 10px;border-radius:20px;font-size:11.5px;font-weight:900;white-space:nowrap}
      .v36-sync-pill.on{background:#059669;color:#fff}.v36-sync-pill.off{background:#334155;color:#e2e8f0}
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
    animTab.type = "button"; animTab.id = "tpHdrTabAnim"; animTab.className = "tp-hdr-mode-tab";
    animTab.textContent = "✨ Animation";
    animTab.onclick = () => window.switchHeaderSettingCategory("anim");
    tabsWrap.appendChild(animTab);

    const animPanel = document.createElement("div");
    animPanel.id = "tpHeaderAnimPanel"; animPanel.className = "v36-anim-panel"; animPanel.hidden = true;
    animPanel.innerHTML =
      '<div class="v36-anim-status-bar" id="v36AnimStatusBar">All Animations ON</div>' +
      '<div class="v36-anim-card"><div class="v36-anim-info"><b>Home Page Animation</b><small>Home পেজের ৪টি KPI কার্ড ও নিচের ২টি ডায়াগ্রামের অ্যানিমেশন অন/অফ করুন।</small></div><label class="v36-toggle" aria-label="Home Page Animation"><input type="checkbox" id="v36AnimHomeToggle"><span class="v36-toggle-track"></span></label></div>' +
      '<div class="v36-anim-card"><div class="v36-anim-info"><b>Others Animation</b><small>Home পেজের ৪টি KPI ও ২টি ডায়াগ্রাম বাদে অ্যাপের বাকি সব অ্যানিমেশন অন/অফ করুন।</small></div><label class="v36-toggle" aria-label="Others Animation"><input type="checkbox" id="v36AnimOthersToggle"><span class="v36-toggle-track"></span></label></div>' +
      '<div class="actions" style="margin-top:4px"><button type="button" class="secondary" id="v36AnimAllOffBtn">⚡ Turn Off All (Low CPU)</button><button type="button" class="primary" id="v36AnimAllOnBtn">✨ Reset Default (All ON)</button></div>';
    sizePanel.parentNode.insertBefore(animPanel, sizePanel.nextSibling);

    const homeCb = document.getElementById("v36AnimHomeToggle"), othersCb = document.getElementById("v36AnimOthersToggle"), statusBar = document.getElementById("v36AnimStatusBar");
    function syncAnimUI() {
      const cfg = readAnimSettings();
      homeCb.checked = cfg.home; othersCb.checked = cfg.others;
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
      const iconTab = document.getElementById("tpHdrTabIcon"), sizeTab = document.getElementById("tpHdrTabSize"), designPanel = document.getElementById("tpHeaderDesignPanel");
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
      if (typeof origSwitch === "function") origSwitch(cat);
    };
    syncAnimUI();
  }

  /* ========================================================================
     1C. PRODUCTION PAGE: CIP START/STOP + CIP INCLUDED MINUTE + COUNTER REORDER
     ======================================================================== */
  function calcTimeDiffMins(startStr, stopStr) {
    if (!startStr || !stopStr) return null;
    if (typeof window.mins === "function") return window.mins(startStr, stopStr);
    const p1 = String(startStr).split(":").map(Number), p2 = String(stopStr).split(":").map(Number);
    if (p1.length < 2 || p2.length < 2 || !p1.every(Number.isFinite) || !p2.every(Number.isFinite)) return null;
    let d = p2[0] * 60 + p2[1] - (p1[0] * 60 + p1[1]);
    if (d < 0) d += 1440;
    return Math.max(0, d);
  }

  function patchProductionCipAndGrid() {
    const cipInput = document.getElementById("cipMinutes"), oldInput = document.getElementById("oldCounter"), curInput = document.getElementById("counter");
    if (!cipInput || !oldInput || !curInput || document.getElementById("v36CipTimeCell")) return;
    const grid = cipInput.closest(".grid"), cipCell = cipInput.closest("div"), oldCell = oldInput.closest("div"), curCell = curInput.closest("div"), speedWrap = document.getElementById("speedWrap");
    if (!grid || !cipCell || !oldCell || !curCell) return;
    const cipLabel = cipCell.querySelector("label");
    if (cipLabel) cipLabel.textContent = "CIP Included Minute";
    const cipTimeCell = document.createElement("div");
    cipTimeCell.id = "v36CipTimeCell"; cipTimeCell.className = "v36-cip-time-cell";
    cipTimeCell.innerHTML = '<div class="v36-cip-pair"><div class="v36-cip-field"><label for="v36CipStart">CIP Start</label><input id="v36CipStart" type="time"></div><div class="v36-cip-field"><label for="v36CipStop">CIP Stop</label><input id="v36CipStop" type="time"></div></div>';
    grid.insertBefore(cipTimeCell, cipCell); grid.appendChild(oldCell); grid.appendChild(curCell); if (speedWrap) grid.appendChild(speedWrap);
    const startEl = document.getElementById("v36CipStart"), stopEl = document.getElementById("v36CipStop");
    function onCipTimeChange() {
      try { localStorage.setItem(CIP_TIMES_DRAFT_KEY, JSON.stringify({ start: startEl.value || "", stop: stopEl.value || "" })); } catch (_) {}
      const s = (startEl.value || "").trim(), e = (stopEl.value || "").trim();
      if (s && e) {
        const diff = calcTimeDiffMins(s, e);
        if (diff !== null) { cipInput.value = String(diff); cipInput.dispatchEvent(new Event("input", { bubbles: true })); window.calculate?.(); window.saveProductionDraft?.(); }
      } else if (!s && !e) { cipInput.value = "0"; cipInput.dispatchEvent(new Event("input", { bubbles: true })); window.calculate?.(); window.saveProductionDraft?.(); }
    }
    startEl.addEventListener("input", onCipTimeChange); startEl.addEventListener("change", onCipTimeChange);
    stopEl.addEventListener("input", onCipTimeChange); stopEl.addEventListener("change", onCipTimeChange);
    try {
      const saved = JSON.parse(localStorage.getItem(CIP_TIMES_DRAFT_KEY) || "null");
      if (saved && typeof saved === "object") {
        if (saved.start) startEl.value = saved.start;
        if (saved.stop) stopEl.value = saved.stop;
      }
    } catch (_) {}
    const origReset = window.resetForm;
    if (typeof origReset === "function" && !origReset.__v36CipResetWrapped) {
      const wr = function () { startEl.value = ""; stopEl.value = ""; try { localStorage.removeItem(CIP_TIMES_DRAFT_KEY); } catch (_) {} return origReset.apply(this, arguments); };
      wr.__v36CipResetWrapped = true; window.resetForm = wr;
    }
  }

  /* ========================================================================
     1D. FULLSCREEN PDF PHOTO ZOOM LIGHTBOX
     ======================================================================== */
  let pzScale = 1, pzBaseWidth = 320;
  function ensurePhotoZoomModal() {
    if (document.getElementById("v36PhotoZoomModal")) return;
    const m = document.createElement("div"); m.id = "v36PhotoZoomModal"; m.hidden = true;
    m.innerHTML = '<div class="v36-pz-bar"><div class="v36-pz-controls"><button type="button" class="v36-pz-btn" id="v36PzOut">−</button><button type="button" class="v36-pz-btn v36-pz-val" id="v36PzReset">100%</button><button type="button" class="v36-pz-btn" id="v36PzIn">+</button></div><button type="button" class="v36-pz-btn v36-pz-close" id="v36PzClose">✕ Close</button></div><div class="v36-pz-stage" id="v36PzStage"><div class="v36-pz-inner"><img id="v36PhotoZoomImg" alt="Zoomed photo"></div></div><div class="v36-pz-hint">Pinch, Double-Tap অথবা + / − বাটন দিয়ে Zoom In / Out করুন</div>';
    document.body.appendChild(m);
    const img = document.getElementById("v36PhotoZoomImg"), valBtn = document.getElementById("v36PzReset");
    function applyZoom(nextScale) { pzScale = Math.max(0.5, Math.min(4.5, Number(nextScale) || 1)); img.style.width = Math.round(pzBaseWidth * pzScale) + "px"; img.style.height = "auto"; valBtn.textContent = Math.round(pzScale * 100) + "%"; }
    document.getElementById("v36PzOut").onclick = () => applyZoom(pzScale - 0.35);
    document.getElementById("v36PzIn").onclick = () => applyZoom(pzScale + 0.35);
    valBtn.onclick = () => applyZoom(1);
    document.getElementById("v36PzClose").onclick = () => { m.hidden = true; };
    window.__v36SetPhotoZoom = applyZoom;
  }
  window.v36OpenPhotoZoom = function (src) {
    if (!src) return;
    ensurePhotoZoomModal();
    pzBaseWidth = Math.max(240, Math.min(window.innerWidth - 36, 560));
    document.getElementById("v36PhotoZoomImg").src = src;
    document.getElementById("v36PhotoZoomModal").hidden = false;
    window.__v36SetPhotoZoom?.(1);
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
      return arr.map((x) => ({ email: String(x.e || ""), password: x.p ? decodeURIComponent(escape(atob(x.p))) : "" })).filter((x) => x.email && x.password);
    } catch (_) { return []; }
  }
  function writeSavedCreds(list) {
    try {
      const packed = list.slice(0, 6).map((x) => ({ e: String(x.email || "").trim().toLowerCase(), p: btoa(unescape(encodeURIComponent(String(x.password || "")))) }));
      localStorage.setItem(SAVED_CREDS_KEY, JSON.stringify(packed));
    } catch (_) {}
  }
  function saveCredentialPair(email, password) {
    const clean = String(email || "").trim().toLowerCase();
    if (!clean || !password) return;
    writeSavedCreds([{ email: clean, password }, ...readSavedCreds().filter((x) => x.email !== clean)]);
  }
  function removeCredentialPair(email) {
    const clean = String(email || "").trim().toLowerCase();
    writeSavedCreds(readSavedCreds().filter((x) => x.email !== clean));
  }
  let pendingSaveCred = null;
  function ensureSavePwModal() {
    if (document.getElementById("v36SavePwModal")) return;
    const div = document.createElement("div"); div.id = "v36SavePwModal"; div.hidden = true;
    div.innerHTML = '<div class="v36-savepw-box"><h3>🔑 Save Password?</h3><p>পরের বার লগইন করার সময় জিমেইল বক্সে ক্লিক করলেই যেন অটো-ফিল হয়, তার জন্য পাসওয়ার্ড সেভ করে রাখবেন?</p><div class="v36-savepw-preview"><div id="v36SpEmail" class="v36-sp-email-val"></div><span class="v36-sp-dots">••••••••</span></div><div class="v36-savepw-btns"><button type="button" class="v36-btn-no" id="v36SpNo">Not Now</button><button type="button" class="v36-btn-save" id="v36SpYes">Save Password</button></div></div>';
    document.body.appendChild(div);
    document.getElementById("v36SpNo").onclick = () => { pendingSaveCred = null; div.hidden = true; };
    document.getElementById("v36SpYes").onclick = () => { if (pendingSaveCred) saveCredentialPair(pendingSaveCred.email, pendingSaveCred.password); pendingSaveCred = null; div.hidden = true; };
  }
  function promptSavePasswordIfNew(email, password) {
    const clean = String(email || "").trim().toLowerCase();
    if (!clean || !password) return;
    const existing = readSavedCreds().find((x) => x.email === clean);
    if (existing && existing.password === password) return;
    ensureSavePwModal();
    pendingSaveCred = { email: clean, password };
    const emEl = document.getElementById("v36SpEmail");
    if (emEl) emEl.textContent = clean;
    document.getElementById("v36SavePwModal").hidden = false;
  }
  function setupLoginAutofillDropdown() {
    const emailInput = document.getElementById("loginEmail"), passInput = document.getElementById("loginPassword");
    if (!emailInput || emailInput.dataset.v36AutofillBound) return;
    emailInput.dataset.v36AutofillBound = "1";
    const wrap = emailInput.closest(".welcome-input-wrap");
    if (!wrap) return;
    wrap.classList.add("v36-email-anchor"); wrap.style.overflow = "visible";
    const dd = document.createElement("div"); dd.id = "v36SavedCredsDD"; dd.className = "v36-saved-dd"; dd.hidden = true;
    wrap.appendChild(dd);
    function renderDD() {
      const list = readSavedCreds();
      if (!list.length) { dd.hidden = true; return; }
      dd.innerHTML = '<div class="v36-saved-dd-head"><span>Saved Accounts</span><span>Tap to Auto-fill</span></div>' + list.map((it, idx) => '<div class="v36-saved-item" data-idx="' + idx + '"><div class="v36-saved-main"><span class="v36-saved-mail">' + esc(it.email) + '</span><span class="v36-saved-dots">••••••••</span></div><button type="button" class="v36-saved-del" data-del="' + esc(it.email) + '">×</button></div>').join("");
      dd.hidden = false;
    }
    dd.addEventListener("pointerdown", (e) => {
      e.preventDefault(); e.stopPropagation();
      const delBtn = e.target.closest("[data-del]");
      if (delBtn) { removeCredentialPair(delBtn.getAttribute("data-del")); renderDD(); return; }
      const row = e.target.closest("[data-idx]");
      if (row) { const it = readSavedCreds()[Number(row.getAttribute("data-idx"))]; if (it) { emailInput.value = it.email; if (passInput) passInput.value = it.password; dd.hidden = true; } }
    });
    emailInput.addEventListener("focus", renderDD); emailInput.addEventListener("click", renderDD);
    document.addEventListener("pointerdown", (e) => { if (!wrap.contains(e.target)) dd.hidden = true; });
  }

  /* ========================================================================
     3. TERMS & CONDITIONS + PRIVACY POLICY MODAL
     ======================================================================== */
  let legalState = { type: "terms", source: "settings", lang: localStorage.getItem(LEGAL_LANG_KEY) || "bn" };
  function getLiveLegalData() {
    let meta = {}; try { meta = JSON.parse(localStorage.getItem(META_CACHE_KEY) || "null") || {}; } catch (_) {}
    const lg = meta.legal || {};
    return { termsBn: lg.termsBn?.trim() || DEFAULT_LEGAL.termsBn, termsEn: lg.termsEn?.trim() || DEFAULT_LEGAL.termsEn, privacyBn: lg.privacyBn?.trim() || DEFAULT_LEGAL.privacyBn, privacyEn: lg.privacyEn?.trim() || DEFAULT_LEGAL.privacyEn };
  }
  function ensureLegalModal() {
    if (document.getElementById("v36LegalModal")) return;
    const m = document.createElement("div"); m.id = "v36LegalModal"; m.hidden = true;
    m.innerHTML = '<div class="v36-legal-bar"><button type="button" class="v36-legal-back" id="v36LegalBackBtn">← Back</button><div class="v36-lang-switch"><button type="button" id="v36LangBn">বাংলা</button><button type="button" id="v36LangEn">EN</button></div></div><div class="v36-legal-scroll"><div class="v36-legal-card"><h2 class="v36-legal-title" id="v36LegalTitle">Terms & Conditions</h2><p class="v36-legal-sub">TetraPak Production Analytics • The NAR Technologies</p><div class="v36-legal-body" id="v36LegalBody"></div></div></div><div class="v36-legal-foot" id="v36LegalFoot" hidden><button type="button" class="v36-agree-btn" id="v36AgreeBackBtn">✓ Agree &amp; Go Back</button></div>';
    document.body.appendChild(m);
    document.getElementById("v36LegalBackBtn").onclick = () => { m.hidden = true; };
    document.getElementById("v36LangBn").onclick = () => { legalState.lang = "bn"; localStorage.setItem(LEGAL_LANG_KEY, "bn"); renderV36LegalContent(); };
    document.getElementById("v36LangEn").onclick = () => { legalState.lang = "en"; localStorage.setItem(LEGAL_LANG_KEY, "en"); renderV36LegalContent(); };
    document.getElementById("v36AgreeBackBtn").onclick = () => { const cb = document.getElementById("v36SignupTcCheck"); if (cb) cb.checked = true; m.hidden = true; };
  }
  function renderV36LegalContent() {
    const d = getLiveLegalData(), isBn = legalState.lang !== "en", isT = legalState.type === "terms";
    document.getElementById("v36LangBn")?.classList.toggle("active", isBn);
    document.getElementById("v36LangEn")?.classList.toggle("active", !isBn);
    const t = document.getElementById("v36LegalTitle");
    if (t) t.textContent = isT ? (isBn ? "Terms & Conditions (শর্তাবলী)" : "Terms & Conditions") : (isBn ? "Privacy Policy (গোপনীয়তা নীতিমালা)" : "Privacy Policy");
    const b = document.getElementById("v36LegalBody");
    if (b) b.textContent = isT ? (isBn ? d.termsBn : d.termsEn) : (isBn ? d.privacyBn : d.privacyEn);
    const f = document.getElementById("v36LegalFoot");
    if (f) f.hidden = !(isT && legalState.source === "signup");
  }
  window.openV36Legal = function (type, source) {
    ensureLegalModal(); legalState.type = type === "privacy" ? "privacy" : "terms"; legalState.source = source === "signup" ? "signup" : "settings";
    renderV36LegalContent(); document.getElementById("v36LegalModal").hidden = false;
  };

  /* ========================================================================
     4 & 5. WELCOME & SETTINGS PATCHES
     ======================================================================== */
  function patchWelcomePage() {
    const sv = document.getElementById("welcomeSignupView");
    if (sv && !document.getElementById("v36SignupTcWrap")) {
      const submitBtn = sv.querySelector(".welcome-submit");
      if (submitBtn) {
        const tcWrap = document.createElement("div"); tcWrap.id = "v36SignupTcWrap"; tcWrap.className = "v36-tc-row";
        tcWrap.innerHTML = '<input type="checkbox" id="v36SignupTcCheck"><label class="v36-tc-label" for="v36SignupTcCheck">আমি অ্যাপের <button type="button" class="v36-tc-link" id="v36OpenTcFromSignup">Terms &amp; Conditions</button> পড়েছি এবং মেনে নিচ্ছি।</label>';
        sv.insertBefore(tcWrap, submitBtn);
        document.getElementById("v36OpenTcFromSignup").addEventListener("click", (e) => { e.preventDefault(); window.openV36Legal("terms", "signup"); });
      }
    }
    setupLoginAutofillDropdown();
  }

  function patchSettingsPage() {
    const home = document.getElementById("settingsHome");
    if (home && !document.getElementById("v36BtnTerms")) {
      const aboutBtn = home.querySelector('button[onclick*="aboutPage"]');
      if (aboutBtn) {
        const tc = document.createElement("button"); tc.type = "button"; tc.id = "v36BtnTerms"; tc.className = "settings-option";
        tc.innerHTML = '<b>Terms &amp; Conditions</b><span>অ্যাপ ব্যবহারের শর্তাবলী (বাংলা / EN)</span><span class="chevron">›</span>';
        tc.onclick = () => window.openV36Legal("terms", "settings");
        const pp = document.createElement("button"); pp.type = "button"; pp.id = "v36BtnPrivacy"; pp.className = "settings-option";
        pp.innerHTML = '<b>Privacy Policy</b><span>গোপনীয়তা ও ডেটা নিরাপত্তা নীতিমালা (বাংলা / EN)</span><span class="chevron">›</span>';
        pp.onclick = () => window.openV36Legal("privacy", "settings");
        home.insertBefore(tc, aboutBtn); home.insertBefore(pp, aboutBtn);
      }
    }
  }

  /* ========================================================================
     6–15. ADMIN EXTRA CARDS, APP CONTROL, REALTIME & HARDWARE BACK
     ======================================================================== */
  function injectAdminExtraCards() {
    const ap = document.getElementById("adminPage");
    if (!ap || document.getElementById("v36AdminSyncCard")) return;
    const syncCard = document.createElement("div"); syncCard.id = "v36AdminSyncCard"; syncCard.className = "card";
    syncCard.innerHTML = '<h3>🌐 Cloud Sync Control (Global Online / Offline)</h3><div class="v36-sync-switch-row"><div><b>Global Cloud Sync</b><div id="v36GlobalSyncDesc" class="note">Current: Offline</div></div><label style="display:flex;align-items:center;gap:8px;margin:0"><span id="v36GlobalSyncPill" class="v36-sync-pill off">OFFLINE</span><input type="checkbox" id="v36GlobalSyncCheck" style="width:20px;height:20px"></label></div><button type="button" class="primary" id="v36SaveGlobalSyncBtn" style="width:100%">Save Global Sync Switch</button>';
    const usersCard = document.createElement("div"); usersCard.id = "v36AdminCloudUsersCard"; usersCard.className = "card";
    usersCard.innerHTML = '<h3>👥 Cloud Users — Per-User Sync &amp; PDF</h3><button type="button" class="secondary" id="v36RefreshCloudUsersBtn" style="margin-bottom:8px">↻ Refresh Cloud Users</button><div id="v36CloudUsersHost"><p class="note">Refresh চাপুন।</p></div>';
    const legalCard = document.createElement("div"); legalCard.id = "v36AdminLegalCard"; legalCard.className = "card";
    legalCard.innerHTML = '<h3>📜 Live Terms &amp; Privacy Editor</h3><div class="v36-legal-ed-tabs"><button type="button" class="active" data-ltab="termsBn">Terms (বাংলা)</button><button type="button" data-ltab="termsEn">Terms (EN)</button><button type="button" data-ltab="privacyBn">Privacy (বাংলা)</button><button type="button" data-ltab="privacyEn">Privacy (EN)</button></div><textarea id="v36LegalEditorArea" style="min-height:150px"></textarea><div class="actions" style="margin-top:8px"><button type="button" class="primary" id="v36PublishLegalBtn">☁ Save &amp; Publish Live</button></div>';
    ap.appendChild(syncCard); ap.appendChild(usersCard); ap.appendChild(legalCard);

    const chk = document.getElementById("v36GlobalSyncCheck");
    const paint = (on) => { chk.checked = !!on; const p = document.getElementById("v36GlobalSyncPill"), d = document.getElementById("v36GlobalSyncDesc"); p.textContent = on ? "ONLINE" : "OFFLINE"; p.className = "v36-sync-pill " + (on ? "on" : "off"); d.textContent = on ? "Current: Online" : "Current: Offline"; };
    try { paint(!!(JSON.parse(localStorage.getItem(META_CACHE_KEY) || "{}").globalOnlineSync)); } catch (_) {}
    chk.onchange = () => paint(chk.checked);
    document.getElementById("v36SaveGlobalSyncBtn").onclick = async () => { try { await window.NARFirebaseBridge?.adminSetGlobalSync?.(chk.checked); alert("Saved!"); } catch (e) { alert(e?.message || "Failed"); } };

    let activeTab = "termsBn"; const draft = { ...getLiveLegalData() };
    document.getElementById("v36LegalEditorArea").value = draft[activeTab];
    legalCard.querySelectorAll("[data-ltab]").forEach((b) => {
      b.onclick = () => {
        draft[activeTab] = document.getElementById("v36LegalEditorArea").value;
        activeTab = b.getAttribute("data-ltab");
        legalCard.querySelectorAll("[data-ltab]").forEach((x) => x.classList.toggle("active", x === b));
        document.getElementById("v36LegalEditorArea").value = draft[activeTab] || "";
      };
    });
    document.getElementById("v36PublishLegalBtn").onclick = async () => {
      draft[activeTab] = document.getElementById("v36LegalEditorArea").value;
      try { await window.NARFirebaseBridge?.adminSaveLegalContent?.(draft); alert("✓ Published Live!"); } catch (e) { alert(e?.message || "Failed"); }
    };
    document.getElementById("v36RefreshCloudUsersBtn").onclick = async () => {
      const host = document.getElementById("v36CloudUsersHost");
      const list = await window.NARFirebaseBridge?.adminListUsers?.(true);
      if (!host || !Array.isArray(list)) return;
      host.innerHTML = list.map((u) => '<div class="v36-user-cloud-row"><b>' + esc(u.displayName || u.email) + '</b><div class="note">' + esc(u.email) + '</div></div>').join("");
    };
  }

  function initV36() {
    injectStyles();
    applyAnimSettings();
    patchHeaderAnimationSetting();
    patchProductionCipAndGrid();
    patchWelcomePage();
    patchSettingsPage();
    injectAdminExtraCards();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(initV36, 80));
  else setTimeout(initV36, 80);
})();

/* === V36.3: Sync Installed Version UI Without Hardcoding === */
(function () {
  "use strict";
  const CTRL_KEY = "narAppControl_v2";
  const META_KEY = "nar_remote_meta_cache";

  function compareVer(a, b) {
    const pa = String(a || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    const pb = String(b || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const x = pa[i] || 0, y = pb[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }

  function applyVersionUI() {
    const installedVer = String(window.NAR_APP_VERSION || document.getElementById("v23InstalledVersion")?.textContent || "1.2.0").trim();
    let ctrl = {}, meta = {};
    try { ctrl = JSON.parse(localStorage.getItem(CTRL_KEY) || "{}") || {}; } catch (_) {}
    try { meta = JSON.parse(localStorage.getItem(META_KEY) || "{}") || {}; } catch (_) {}
    const mCtrl = (meta.appControl && typeof meta.appControl === "object") ? meta.appControl : {};
    const remoteVer = String(meta.latestVersion || meta.appVersion || mCtrl.version || ctrl.version || installedVer).trim();
    const box = document.getElementById("v23AppUpdateBox");
    if (!box) return;
    const hasNewer = compareVer(remoteVer, installedVer) > 0;
    box.hidden = !hasNewer;
    if (hasNewer) {
      const badge = document.getElementById("v23UpdateVerBadge");
      if (badge) badge.textContent = "New Version Available: v" + remoteVer;
    }
  }

  setTimeout(applyVersionUI, 600);
  window.addEventListener("nar-meta-updated", applyVersionUI);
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

  let lastUid = null, lastMetaAt = 0, lastMetaVal = null, inflightMeta = null;
  let lastPremAt = 0, lastPremVal = null, inflightPrem = null;
  let lastAdminAt = 0, lastAdminVal = null, inflightAdmin = null;
  let lastUsersAt = 0, lastUsersVal = null, inflightUsers = null;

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
        inflightMeta = origMeta().then((res) => { if (res) { lastMetaVal = res; lastMetaAt = Date.now(); } inflightMeta = null; return res; }).catch((e) => { inflightMeta = null; throw e; });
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
        inflightPrem = origPrem.apply(this, arguments).then((res) => { if (res) { lastPremVal = res; lastPremAt = Date.now(); } inflightPrem = null; return res; }).catch((e) => { inflightPrem = null; throw e; });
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
        inflightAdmin = origHydrate().then((res) => { if (res) { lastAdminVal = res; lastAdminAt = Date.now(); if (Array.isArray(res.users)) { lastUsersVal = res.users; lastUsersAt = Date.now(); } } inflightAdmin = null; return res; }).catch((e) => { inflightAdmin = null; throw e; });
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
        inflightUsers = origUsers().then((res) => { if (Array.isArray(res)) { lastUsersVal = res; lastUsersAt = Date.now(); } inflightUsers = null; return res; }).catch((e) => { inflightUsers = null; throw e; });
        return inflightUsers;
      };
    }
  }

  patchBridge();
  window.addEventListener("nar-firebase-ready", patchBridge);
  setTimeout(patchBridge, 300);
  setTimeout(patchBridge, 1200);
})();

/* ==========================================================================
   V36.11: ONLY 2 TARGETED FIXES (ALL OTHER FEATURES PRESERVED)
   1. Efficiency Setting Default = dec1 (1-decimal, NO rounding) + Reset lock
   2. C-Shift Efficiency Report: Planned Hours = Actual Run Hours (text only)
   ========================================================================== */
(function () {
  "use strict";
  if (window.__v36Point11Loaded) return;
  window.__v36Point11Loaded = true;

  const EFF_DEF_FLAG = "narEffDec1DefaultApplied_v3611";

  function forceEfficiencyDec1Default(isReset) {
    const sel = document.getElementById("effRuleMode");
    if (!sel) return;
    const optFloor = sel.querySelector('option[value="floor"]');
    const optDec1 = sel.querySelector('option[value="dec1"]');
    if (optFloor) optFloor.textContent = "দশমিকের পর সব বাদ (94.87% → 94%)";
    if (optDec1) optDec1.textContent = "দশমিকের পর ১ ঘর, রাউন্ড ছাড়া (Default: 94.87% → 94.8%)";

    if (isReset || !localStorage.getItem(EFF_DEF_FLAG)) {
      sel.value = "dec1";
      localStorage.setItem(EFF_DEF_FLAG, "1");
      if (typeof window.narOnEffQuickControlChange === "function") {
        try { window.narOnEffQuickControlChange(); } catch (_) {}
      }
      const badge = document.getElementById("effActiveBadge");
      if (badge && /floor/i.test(badge.textContent || "")) {
        badge.textContent = badge.textContent.replace(/floor/i, "Dec1 (No Round)");
      }
    }
  }

  function hookEfficiencyReset() {
    const origResetEff = window.narResetEffConfig;
    if (typeof origResetEff === "function" && !origResetEff.__v3611Wrapped) {
      const wr = function () {
        const res = origResetEff.apply(this, arguments);
        setTimeout(() => forceEfficiencyDec1Default(true), 20);
        return res;
      };
      wr.__v3611Wrapped = true;
      window.narResetEffConfig = wr;
    }
  }

  function readActualRunHoursByLine() {
    const map = {};
    const rep = document.getElementById("tpreport");
    if (!rep) return map;
    rep.querySelectorAll("input").forEach((inp) => {
      const val = String(inp.value || "").trim();
      if (!val) return;
      const id = inp.id || "";
      const ph = inp.placeholder || "";
      const row = inp.closest(".tp-data-row, .tp-eff-row, .tp-eff-line, div, tr");
      const lbl = row ? (row.querySelector("label")?.textContent || row.textContent || "") : "";
      const hint = (id + " " + ph + " " + lbl).toLowerCase();
      if (/(actual|run\s*h|run\s*hour|runhr|actrun)/i.test(hint) && !/planned/i.test(id + " " + ph)) {
        const scope = inp.closest("[data-line], .tp-eff-line, .tp-eff-card, .tp-product-card") || row?.parentElement;
        const m = (id + " " + (scope?.getAttribute?.("data-line") || "") + " " + (scope?.textContent || "")).match(/L-\d{2,3}[A-Z]?/i);
        if (m) map[m[0].toUpperCase().replace("L-011F", "L-11F")] = val;
      }
    });
    return map;
  }

  function fixEffReportText(raw) {
    if (!raw || typeof raw !== "string") return raw;
    const boxMap = readActualRunHoursByLine();
    const blocks = raw.split(/\n{2,}/);

    return blocks.map((blk) => {
      const lineMatch = blk.match(/L-\d{2,3}[A-Z]?/i);
      const lineKey = lineMatch ? lineMatch[0].toUpperCase().replace("L-011F", "L-11F") : "";
      const actMatch = blk.match(/Actual\s*Run\s*(?:Hours?|Hrs?|Time)?\s*[:=\-]\s*([0-9]+(?:\.[0-9]+)?)/i);
      const actualVal = (lineKey && boxMap[lineKey]) || (actMatch && actMatch[1]) || "";
      if (!actualVal) return blk;

      return blk.replace(
        /(Planned\s*(?:Hours?|Hrs?|Time(?:\s*\(Auto\))?)\s*[:=\-]\s*)([^\n\r]+)/gi,
        (_, prefix, oldVal) => {
          const unit = /\b(hrs?|hours?|h)\b/i.test(oldVal) ? " " + oldVal.match(/\b(hrs?|hours?|h)\b/i)[1] : "";
          return prefix + actualVal + unit;
        }
      );
    }).join("\n\n");
  }

  function patchEfficiencyReportHooks() {
    const effPre = document.getElementById("tpEffPreviewText");
    if (effPre && typeof MutationObserver !== "undefined") {
      let lock = false;
      const sync = () => {
        if (lock) return;
        const cur = effPre.textContent || "";
        const next = fixEffReportText(cur);
        if (next !== cur) {
          lock = true;
          effPre.textContent = next;
          setTimeout(() => { lock = false; }, 25);
        }
      };
      new MutationObserver(sync).observe(effPre, { childList: true, characterData: true, subtree: true });
    }

    const origToggle = window.toggleTPEffPreview;
    if (typeof origToggle === "function" && !origToggle.__v3611Wrapped) {
      const wr = function () {
        const res = origToggle.apply(this, arguments);
        setTimeout(() => {
          const pre = document.getElementById("tpEffPreviewText");
          if (pre && pre.textContent) pre.textContent = fixEffReportText(pre.textContent);
        }, 30);
        return res;
      };
      wr.__v3611Wrapped = true;
      window.toggleTPEffPreview = wr;
    }

    const origShare = window.shareTPEffReport;
    if (typeof origShare === "function" && !origShare.__v3611Wrapped) {
      const wr = function () {
        const pre = document.getElementById("tpEffPreviewText");
        if (pre && pre.textContent.trim()) {
          const fixed = fixEffReportText(pre.textContent);
          pre.textContent = fixed;
          window.open("https://wa.me/?text=" + encodeURIComponent(fixed), "_blank");
          return;
        }
        return origShare.apply(this, arguments);
      };
      wr.__v3611Wrapped = true;
      window.shareTPEffReport = wr;
    }
  }

  function bootV3611() {
    forceEfficiencyDec1Default(false);
    hookEfficiencyReset();
    patchEfficiencyReportHooks();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(bootV3611, 150));
  else setTimeout(bootV3611, 150);
  setTimeout(bootV3611, 1000);
})();
