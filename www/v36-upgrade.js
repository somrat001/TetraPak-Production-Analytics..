/* ==========================================================================
   TetraPak Production Analytics — V36.8 Master Upgrade Module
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
    termsBn: "১. অ্যাপের ব্যবহার ও শর্তাবলী\nTetraPak Production Analytics অ্যাপটি মূলত ফ্যাক্টরি প্রোডাকশন হিসাব, লস ট্র্যাকিং, ডেইলি রিপোর্ট তৈরি এবং পারফরম্যান্স বিশ্লেষণের জন্য তৈরি করা হয়েছে।\n\n২. অ্যাকাউন্ট ও নিরাপত্তা\n• সাইন আপের জন্য বৈধ ও নিজস্ব Gmail ঠিকানা ব্যবহার করতে হবে।\n• আপনার পাসওয়ার্ড ও লগইন তথ্য গোপন রাখার দায়িত্ব সম্পূর্ণ আপনার।\n\n৩. মেধাস্বত্ব (Copyright)\n© 2026 The NAR Technologies (A Technology Division of The NAR Group).",
    termsEn: "1. Acceptance of Terms\nTetraPak Production Analytics is designed for industrial production calculation, loss tracking, daily reporting, and efficiency analysis.\n\n2. Account & Security\n• Register using a valid Gmail address.\n• Safeguard your login credentials.\n\n3. Intellectual Property\n© 2026 The NAR Technologies (A Technology Division of The NAR Group).",
    privacyBn: "১. আমরা কী তথ্য সংগ্রহ করি\n• আপনার Gmail ঠিকানা, নাম এবং ইউজার আইডি Firebase Authentication-এ সংরক্ষিত হয়।\n• সাধারণ (Offline) মোডে আপনার রিপোর্ট ও ছবি শুধুমাত্র আপনার ফোনেই সংরক্ষিত থাকে।\n\n২. যোগাযোগ\nsupport.nar.tnt@gmail.com",
    privacyEn: "1. Information We Collect\n• Your Gmail address, display name, and account ID are stored securely through Firebase Authentication.\n• In default Offline mode, reports and photos stay on your local device.\n\n2. Contact Us\nsupport.nar.tnt@gmail.com"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function readAnimSettings() {
    try {
      const raw = JSON.parse(localStorage.getItem(ANIM_SETTINGS_KEY) || "null");
      if (raw && typeof raw === "object") return { home: raw.home !== false, others: raw.others !== false };
    } catch (_) {}
    return { home: false, others: false };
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

  function injectStyles() {
    if (document.getElementById("v36-upgrade-style")) return;
    const st = document.createElement("style");
    st.id = "v36-upgrade-style";
    st.textContent = `
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="time"],
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="date"],
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="month"] { color-scheme: dark !important; }
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="time"]::-webkit-calendar-picker-indicator,
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="date"]::-webkit-calendar-picker-indicator,
      body:not([data-theme="arctic"]):not([data-theme="champagne"]) input[type="month"]::-webkit-calendar-picker-indicator {
        filter: invert(84%) sepia(42%) saturate(950%) hue-rotate(155deg) brightness(115%) contrast(105%) !important; opacity: 1 !important; cursor: pointer !important;
      }
      .v36-cip-time-cell { min-width: 0 !important; display: flex !important; flex-direction: column !important; justify-content: flex-end !important; }
      .v36-cip-pair { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 6px !important; width: 100% !important; }
      .v36-cip-field { min-width: 0 !important; display: flex !important; flex-direction: column !important; }
      html body #production .v36-cip-field label { font-size: 10.5px !important; padding: 3px 6px !important; margin-bottom: 5px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; max-width: 100% !important; }
      html body #production .v36-cip-field input[type="time"] { width: 100% !important; min-width: 0 !important; padding: 9px 4px !important; font-size: 12px !important; box-sizing: border-box !important; }
      #v36PhotoZoomModal { position: fixed !important; inset: 0 !important; z-index: 200350 !important; background: rgba(2,10,26,.96) !important; backdrop-filter: blur(8px) !important; display: flex !important; flex-direction: column !important; }
      #v36PhotoZoomModal[hidden] { display: none !important; }
      .v36-pz-bar { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important; padding: max(12px, env(safe-area-inset-top, 10px)) 12px 10px !important; background: linear-gradient(110deg, #06204e, #0a428f) !important; border-bottom: 1.6px solid #2ef2a9 !important; }
      .v36-pz-controls { display: inline-flex !important; align-items: center !important; gap: 6px !important; }
      .v36-pz-btn { min-width: 38px !important; height: 36px !important; padding: 0 11px !important; border-radius: 9px !important; border: 1.3px solid #38bdf8 !important; background: rgba(8,28,66,.9) !important; color: #fff !important; font-size: 15px !important; font-weight: 900 !important; cursor: pointer !important; }
      .v36-pz-close { background: #b91c1c !important; border-color: #fca5a5 !important; font-size: 13px !important; padding: 0 13px !important; }
      .v36-pz-stage { flex: 1 1 auto !important; overflow: auto !important; display: flex !important; align-items: center !important; justify-content: center !important; padding: 16px !important; }
      #v36PhotoZoomImg { display: block !important; max-width: none !important; border-radius: 8px !important; }
      .v36-pz-hint { text-align: center !important; padding: 7px 10px !important; font-size: 11.5px !important; font-weight: 700 !important; color: #93c5fd !important; background: #04122b !important; }
      #headerSettingPage .tp-hdr-mode-tabs { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 6px !important; }
      #headerSettingPage .tp-hdr-mode-tab { min-width: 0 !important; padding: 9px 4px !important; font-size: 11.5px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }
      .v36-anim-panel { margin-top: 12px; display: grid; gap: 10px; }
      .v36-anim-card { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 13px 14px; border-radius: 13px; background: #0d254e; border: 1.4px solid rgba(56,189,248,.42); }
      .v36-anim-info b { display: block; font-size: 14px; font-weight: 900; color: #fff; margin-bottom: 3px; }
      .v36-anim-info small { display: block; font-size: 11.5px; color: #c6dff8; font-weight: 600; }
      .v36-toggle { position: relative; display: inline-flex; align-items: center; cursor: pointer; margin: 0 !important; padding: 0 !important; background: transparent !important; border: 0 !important; }
      .v36-toggle input { position: absolute; opacity: 0; width: 1px; height: 1px; }
      .v36-toggle-track { width: 50px; height: 28px; border-radius: 28px; background: #334155; border: 1.5px solid #64748b; position: relative; display: block; }
      .v36-toggle-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: 21px; height: 21px; border-radius: 50%; background: #fff; transition: transform .18s ease; }
      .v36-toggle input:checked + .v36-toggle-track { background: linear-gradient(120deg, #059669, #10b981); border-color: #6ee7b7; }
      .v36-toggle input:checked + .v36-toggle-track::after { transform: translateX(22px); }
      .v36-anim-status-bar { padding: 9px 12px; border-radius: 10px; background: rgba(16,185,129,.14); border: 1.2px solid #34d399; color: #6ee7b7 !important; font-size: 12px; font-weight: 800; text-align: center; }
      body.v36-anim-home-off #home .dashboard-kpis *, body.v36-anim-home-off #home .tp-neon-panel *,
      body.v36-anim-others-off header.tp-header *, body.v36-anim-others-off nav.tp-bottom-nav *,
      body.v36-anim-home-off.v36-anim-others-off *, body.v36-anim-home-off.v36-anim-others-off *::before, body.v36-anim-home-off.v36-anim-others-off *::after {
        animation: none !important; animation-play-state: paused !important; transition: none !important;
      }
      .v36-tc-row{display:flex;align-items:flex-start;gap:9px;margin:2px 0 10px;padding:8px 10px;border-radius:11px;background:#f0f7ff;border:1.5px solid #bfd7f7;text-align:left}
      .v36-tc-row input[type="checkbox"]{width:19px!important;height:19px!important;min-width:19px!important;margin:1px 0 0!important;accent-color:#0a4bb8}
      .v36-tc-label{font-size:12.5px!important;line-height:1.45!important;color:#0b2454!important;font-weight:700!important;margin:0!important;padding:0!important;background:transparent!important}
      .v36-tc-link{background:transparent!important;border:0!important;padding:0!important;color:#0b57d0!important;text-decoration:underline!important;font-weight:900!important;font-size:12.5px!important;cursor:pointer}
      .v36-tc-err{margin:-6px 0 10px;font-size:12px;font-weight:800;color:#b91c1c;text-align:left;padding-left:4px}
      .v36-email-anchor{position:relative}
      .v36-saved-dd{position:absolute;left:0;right:0;top:100%;margin-top:-10px;z-index:100080;background:#fff;border:1.8px solid #1d64d4;border-radius:12px;box-shadow:0 12px 28px rgba(4,24,68,.24);overflow:hidden;max-height:210px;overflow-y:auto}
      .v36-saved-dd-head{padding:6px 11px;background:#edf5ff;color:#0a357d!important;font-size:11px;font-weight:800;border-bottom:1px solid #d0e2fb;display:flex;justify-content:space-between}
      .v36-saved-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-bottom:1px solid #eef3fa;cursor:pointer;background:#fff}
      .v36-saved-mail{display:block;font-size:13px;font-weight:800;color:#0a3d91!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .v36-saved-dots{display:block;font-size:12px;letter-spacing:2px;color:#334155!important;font-weight:900}
      .v36-saved-del{flex:0 0 26px;width:26px;height:26px;border-radius:7px;border:0;background:#fee2e2!important;color:#b91c1c!important;font-size:16px;font-weight:900;padding:0}
      #v36SavePwModal{position:fixed!important;inset:0!important;z-index:200150!important;background:rgba(3,12,32,.76)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important}
      #v36SavePwModal[hidden]{display:none!important}
      .v36-savepw-box{width:min(380px,100%)!important;background:#fff!important;color:#0b214f!important;border-radius:18px!important;padding:18px!important;border:2px solid #1976d2!important}
      .v36-savepw-preview{padding:10px 12px!important;border-radius:11px!important;background:#e8f2ff!important;border:1.5px solid #93c5fd!important;margin-bottom:13px!important}
      .v36-savepw-btns{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}
      .v36-btn-save{background:linear-gradient(100deg,#063288,#0a57c7)!important;color:#fff!important;padding:11px!important;border-radius:10px!important;font-weight:800!important}
      .v36-btn-no{background:#e2ecf8!important;color:#1b3661!important;padding:11px!important;border-radius:10px!important;font-weight:800!important}
      #v36LegalModal{position:fixed;inset:0;z-index:200200;background:#05142e;color:#f1f7ff;display:flex;flex-direction:column}
      #v36LegalModal[hidden]{display:none!important}
      .v36-legal-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:max(12px,env(safe-area-inset-top,10px)) 12px 11px;background:linear-gradient(110deg,#062254,#0a4594);border-bottom:2px solid #2ef2a9}
      .v36-legal-back{padding:8px 12px;border-radius:10px;background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.35)!important;color:#fff!important;font-size:12.5px;font-weight:800}
      .v36-lang-switch{display:inline-flex;background:rgba(3,14,36,.65);border:1.4px solid #38bdf8;border-radius:20px;padding:3px;gap:3px}
      .v36-lang-switch button{padding:5px 11px;border-radius:16px;border:0;background:transparent!important;color:#cfe4ff!important;font-size:11.5px;font-weight:800}
      .v36-lang-switch button.active{background:linear-gradient(120deg,#059669,#10b981)!important;color:#fff!important}
      .v36-legal-scroll{flex:1;overflow-y:auto;padding:16px 14px 24px}
      .v36-legal-card{max-width:640px;margin:0 auto;background:linear-gradient(155deg,#0b2149,#071633);border:1.4px solid rgba(56,189,248,.4);border-radius:16px;padding:18px 16px}
      .v36-legal-title{margin:0 0 4px;font-size:19px;font-weight:900;color:#4ef2c2!important}
      .v36-legal-body{white-space:pre-wrap;font-size:13.5px;line-height:1.68;color:#eaf4ff!important;font-weight:600}
      .v36-legal-foot{padding:11px 14px;background:#061a3d;border-top:1.5px solid rgba(56,189,248,.35);display:flex;justify-content:center}
      .v36-legal-foot[hidden]{display:none!important}
      .v36-agree-btn{width:100%;max-width:440px;padding:13px 16px;border-radius:12px;border:1.5px solid #6ee7b7!important;background:linear-gradient(120deg,#047857,#10b981)!important;color:#fff!important;font-size:14.5px;font-weight:900}
      .v36-extra-min{display:block;font-size:12.5px;font-weight:900;color:#22c55e!important;margin-top:2px}
      .v36-filter-bar{display:grid;grid-template-columns:1.35fr 0.95fr;gap:8px;margin:0 0 10px}
      .v36-filter-count{font-size:11.5px;font-weight:800;color:#4ef2c2!important;margin:-4px 0 8px}
      #tpMiniCalc .mini-calc-keys button,#tpMiniCalc .v23-calc-iconbtn{touch-action:manipulation!important;user-select:none!important}
      #tpMiniCalc .v23-ck-eq{grid-column:auto!important}
      .v36-help-head-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
      .v36-formula-btn{padding:8px 14px!important;border-radius:10px!important;background:linear-gradient(120deg,#088a68,#10b981)!important;color:#fff!important;border:1.4px solid #6ee7b7!important;font-size:13px!important;font-weight:900!important}
      .v36-formula-tabs{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:0 0 12px}
      .v36-formula-tab{padding:10px 8px!important;border-radius:10px!important;background:#0e2752!important;color:#cfe4ff!important;border:1.3px solid #38bdf8!important;font-size:12.5px!important;font-weight:800!important}
      .v36-formula-tab.active{background:linear-gradient(120deg,#075985,#0284c7)!important;color:#fff!important}
      .v36-formula-card{background:#0b2248;border:1.3px solid rgba(56,189,248,.38);border-radius:12px;padding:11px 12px;margin:9px 0}
      .v36-formula-card h4{margin:0 0 7px;font-size:14px;font-weight:900;color:#4ef2c2!important;display:flex;justify-content:space-between}
      .v36-formula-card ul{margin:0;padding-left:18px;font-size:12.5px;line-height:1.58;color:#e6f2ff}
      .v36-sync-switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 13px;border-radius:12px;background:#0c254d;border:1.4px solid #38bdf8;margin:8px 0}
      .v36-sync-pill{padding:4px 10px;border-radius:20px;font-size:11.5px;font-weight:900}
      .v36-sync-pill.on{background:#059669;color:#fff}.v36-sync-pill.off{background:#334155;color:#e2e8f0}
      .v36-legal-ed-tabs{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:8px 0}
      .v36-legal-ed-tabs button{padding:8px 6px!important;font-size:11.5px!important;border-radius:9px!important;background:#102a56!important;color:#dbeafe!important;border:1.2px solid #38bdf8!important;font-weight:800!important}
      .v36-legal-ed-tabs button.active{background:linear-gradient(120deg,#059669,#10b981)!important;color:#fff!important}
      .v36-user-cloud-row{padding:11px;border-radius:12px;background:#0c234a;border:1.3px solid rgba(56,189,248,.38);margin:8px 0}
      .v36-user-cloud-controls{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;margin-top:8px}
      #v36AdminReportsModal{position:fixed;inset:0;z-index:200180;background:rgba(3,12,32,.84);display:flex;align-items:center;justify-content:center;padding:14px}
      #v36AdminReportsModal[hidden]{display:none!important}
      .v36-ar-box{width:min(540px,100%);max-height:84vh;display:flex;flex-direction:column;background:#091b3b;border:1.6px solid #38bdf8;border-radius:18px;overflow:hidden;color:#fff}
      .v36-ar-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:linear-gradient(110deg,#07265c,#0a4894);border-bottom:1.5px solid #2ef2a9}
      .v36-ar-list{padding:12px;overflow-y:auto;flex:1}
    `;
    document.head.appendChild(st);
  }

  function patchHeaderAnimationSetting() {
    const hsPage = document.getElementById("headerSettingPage");
    if (!hsPage || document.getElementById("tpHdrTabAnim")) return;
    const tabsWrap = hsPage.querySelector(".tp-hdr-mode-tabs");
    const sizePanel = document.getElementById("tpHeaderSizePanel");
    if (!tabsWrap || !sizePanel) return;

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
      '<div class="v36-anim-status-bar" id="v36AnimStatusBar">⚡ All Animations OFF (Default)</div>' +
      '<div class="v36-anim-card"><div class="v36-anim-info"><b>Home Page Animation</b><small>Home পেজের KPI ও ডায়াগ্রামের অ্যানিমেশন।</small></div><label class="v36-toggle"><input type="checkbox" id="v36AnimHomeToggle"><span class="v36-toggle-track"></span></label></div>' +
      '<div class="v36-anim-card"><div class="v36-anim-info"><b>Others Animation</b><small>অ্যাপের বাকি সব অ্যানিমেশন।</small></div><label class="v36-toggle"><input type="checkbox" id="v36AnimOthersToggle"><span class="v36-toggle-track"></span></label></div>' +
      '<div class="actions" style="margin-top:4px"><button type="button" class="secondary" id="v36AnimAllOffBtn">⚡ Turn Off All</button><button type="button" class="primary" id="v36AnimAllOnBtn">✨ Turn On All</button></div>';
    sizePanel.parentNode.insertBefore(animPanel, sizePanel.nextSibling);

    const homeCb = document.getElementById("v36AnimHomeToggle");
    const othersCb = document.getElementById("v36AnimOthersToggle");
    const statusBar = document.getElementById("v36AnimStatusBar");
    function syncAnimUI() {
      const cfg = readAnimSettings();
      homeCb.checked = cfg.home;
      othersCb.checked = cfg.others;
      statusBar.textContent = cfg.home && cfg.others ? "✨ All Animations ON" : (!cfg.home && !cfg.others ? "⚡ All Animations OFF (Default)" : "🎯 Custom Animation Mode");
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
        iconTab?.classList.remove("active");
        sizeTab?.classList.remove("active");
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
      else {
        const isSize = cat === "size";
        iconTab?.classList.toggle("active", !isSize);
        sizeTab?.classList.toggle("active", isSize);
        if (designPanel) designPanel.hidden = isSize;
        if (sizePanel) sizePanel.hidden = !isSize;
      }
    };
    syncAnimUI();
  }

  function calcTimeDiffMins(s, e) {
    if (!s || !e) return null;
    if (typeof window.mins === "function") return window.mins(s, e);
    const p1 = s.split(":").map(Number), p2 = e.split(":").map(Number);
    if (p1.length < 2 || p2.length < 2) return null;
    let d = p2[0] * 60 + p2[1] - (p1[0] * 60 + p1[1]);
    if (d < 0) d += 1440;
    return Math.max(0, d);
  }

  function patchProductionCipAndGrid() {
    const cipInput = document.getElementById("cipMinutes");
    const oldInput = document.getElementById("oldCounter");
    const curInput = document.getElementById("counter");
    if (!cipInput || !oldInput || !curInput || document.getElementById("v36CipTimeCell")) return;
    const grid = cipInput.closest(".grid"), cipCell = cipInput.closest("div"), oldCell = oldInput.closest("div"), curCell = curInput.closest("div"), speedWrap = document.getElementById("speedWrap");
    if (!grid || !cipCell || !oldCell || !curCell) return;
    const cipLabel = cipCell.querySelector("label");
    if (cipLabel) cipLabel.textContent = "CIP Included Minute";
    const cipTimeCell = document.createElement("div");
    cipTimeCell.id = "v36CipTimeCell";
    cipTimeCell.className = "v36-cip-time-cell";
    cipTimeCell.innerHTML = '<div class="v36-cip-pair"><div class="v36-cip-field"><label for="v36CipStart">CIP Start</label><input id="v36CipStart" type="time"></div><div class="v36-cip-field"><label for="v36CipStop">CIP Stop</label><input id="v36CipStop" type="time"></div></div>';
    grid.insertBefore(cipTimeCell, cipCell);
    grid.appendChild(oldCell);
    grid.appendChild(curCell);
    if (speedWrap) grid.appendChild(speedWrap);
    const startEl = document.getElementById("v36CipStart"), stopEl = document.getElementById("v36CipStop");
    function onCipChange() {
      try { localStorage.setItem(CIP_TIMES_DRAFT_KEY, JSON.stringify({ start: startEl.value || "", stop: stopEl.value || "" })); } catch (_) {}
      const s = startEl.value.trim(), e = stopEl.value.trim();
      if (s && e) {
        const diff = calcTimeDiffMins(s, e);
        if (diff !== null) { cipInput.value = String(diff); cipInput.dispatchEvent(new Event("input", { bubbles: true })); window.calculate?.(); }
      } else if (!s && !e) { cipInput.value = "0"; cipInput.dispatchEvent(new Event("input", { bubbles: true })); window.calculate?.(); }
    }
    startEl.addEventListener("input", onCipChange); startEl.addEventListener("change", onCipChange);
    stopEl.addEventListener("input", onCipChange); stopEl.addEventListener("change", onCipChange);
    try {
      const sv = JSON.parse(localStorage.getItem(CIP_TIMES_DRAFT_KEY) || "null");
      if (sv?.start) startEl.value = sv.start;
      if (sv?.stop) stopEl.value = sv.stop;
    } catch (_) {}
    const origReset = window.resetForm;
    if (typeof origReset === "function" && !origReset.__v36CipResetWrapped) {
      const wr = function () { startEl.value = ""; stopEl.value = ""; localStorage.removeItem(CIP_TIMES_DRAFT_KEY); return origReset.apply(this, arguments); };
      wr.__v36CipResetWrapped = true;
      window.resetForm = wr;
    }
  }

  let pzScale = 1, pzBaseWidth = 320;
  function ensurePhotoZoomModal() {
    if (document.getElementById("v36PhotoZoomModal")) return;
    const m = document.createElement("div");
    m.id = "v36PhotoZoomModal"; m.hidden = true;
    m.innerHTML = '<div class="v36-pz-bar"><div class="v36-pz-controls"><button type="button" class="v36-pz-btn" id="v36PzOut">−</button><button type="button" class="v36-pz-btn" id="v36PzReset">100%</button><button type="button" class="v36-pz-btn" id="v36PzIn">+</button></div><button type="button" class="v36-pz-btn v36-pz-close" id="v36PzClose">✕ Close</button></div><div class="v36-pz-stage" id="v36PzStage"><img id="v36PhotoZoomImg" alt="Zoom"></div><div class="v36-pz-hint">Zoom In / Out করুন</div>';
    document.body.appendChild(m);
    const img = document.getElementById("v36PhotoZoomImg"), valBtn = document.getElementById("v36PzReset");
    const applyZoom = (s) => { pzScale = Math.max(0.5, Math.min(4.5, Number(s) || 1)); img.style.width = Math.round(pzBaseWidth * pzScale) + "px"; valBtn.textContent = Math.round(pzScale * 100) + "%"; };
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

  let legalState = { type: "terms", source: "settings", lang: localStorage.getItem(LEGAL_LANG_KEY) || "bn" };
  function getLiveLegalData() {
    let meta = {};
    try { meta = JSON.parse(localStorage.getItem(META_CACHE_KEY) || "null") || {}; } catch (_) {}
    const lg = meta.legal || {};
    return { termsBn: lg.termsBn?.trim() || DEFAULT_LEGAL.termsBn, termsEn: lg.termsEn?.trim() || DEFAULT_LEGAL.termsEn, privacyBn: lg.privacyBn?.trim() || DEFAULT_LEGAL.privacyBn, privacyEn: lg.privacyEn?.trim() || DEFAULT_LEGAL.privacyEn };
  }
  function ensureLegalModal() {
    if (document.getElementById("v36LegalModal")) return;
    const m = document.createElement("div");
    m.id = "v36LegalModal"; m.hidden = true;
    m.innerHTML = '<div class="v36-legal-bar"><button type="button" class="v36-legal-back" id="v36LegalBackBtn">← Back</button><div class="v36-lang-switch"><button type="button" id="v36LangBn">বাংলা</button><button type="button" id="v36LangEn">EN</button></div></div><div class="v36-legal-scroll"><div class="v36-legal-card"><h2 class="v36-legal-title" id="v36LegalTitle">Terms</h2><div class="v36-legal-body" id="v36LegalBody"></div></div></div><div class="v36-legal-foot" id="v36LegalFoot" hidden><button type="button" class="v36-agree-btn" id="v36AgreeBackBtn">✓ Agree &amp; Go Back</button></div>';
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
    ensureLegalModal();
    legalState.type = type === "privacy" ? "privacy" : "terms";
    legalState.source = source === "signup" ? "signup" : "settings";
    renderV36LegalContent();
    document.getElementById("v36LegalModal").hidden = false;
  };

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
        home.insertBefore(tc, aboutBtn);
        home.insertBefore(pp, aboutBtn);
      }
    }
  }

  function injectAdminExtraCards() {
    const ap = document.getElementById("adminPage");
    if (!ap || document.getElementById("v36AdminSyncCard")) return;

    const syncCard = document.createElement("div");
    syncCard.id = "v36AdminSyncCard"; syncCard.className = "card";
    syncCard.innerHTML = '<h3>🌐 Cloud Sync Control (Global Online / Offline)</h3><div class="v36-sync-switch-row"><div><b>Global Cloud Sync</b><div id="v36GlobalSyncDesc" class="note">Current: Offline</div></div><label style="display:flex;align-items:center;gap:8px;margin:0"><span id="v36GlobalSyncPill" class="v36-sync-pill off">OFFLINE</span><input type="checkbox" id="v36GlobalSyncCheck" style="width:20px;height:20px"></label></div><button type="button" class="primary" id="v36SaveGlobalSyncBtn" style="width:100%">Save Global Sync Switch</button>';

    const usersCard = document.createElement("div");
    usersCard.id = "v36AdminCloudUsersCard"; usersCard.className = "card";
    usersCard.innerHTML = '<h3>👥 Cloud Users — Per-User Sync &amp; PDF</h3><button type="button" class="secondary" id="v36RefreshCloudUsersBtn" style="margin-bottom:8px">↻ Refresh Cloud Users</button><div id="v36CloudUsersHost"><p class="note">Refresh চাপুন।</p></div>';

    const legalCard = document.createElement("div");
    legalCard.id = "v36AdminLegalCard"; legalCard.className = "card";
    legalCard.innerHTML = '<h3>📜 Live Terms &amp; Privacy Editor</h3><div class="v36-legal-ed-tabs"><button type="button" class="active" data-ltab="termsBn">Terms (বাংলা)</button><button type="button" data-ltab="termsEn">Terms (EN)</button><button type="button" data-ltab="privacyBn">Privacy (বাংলা)</button><button type="button" data-ltab="privacyEn">Privacy (EN)</button></div><textarea id="v36LegalEditorArea" style="min-height:150px"></textarea><div class="actions" style="margin-top:8px"><button type="button" class="primary" id="v36PublishLegalBtn">☁ Save &amp; Publish Live</button></div>';

    ap.appendChild(syncCard);
    ap.appendChild(usersCard);
    ap.appendChild(legalCard);

    const chk = document.getElementById("v36GlobalSyncCheck");
    const paint = (on) => {
      chk.checked = !!on;
      const p = document.getElementById("v36GlobalSyncPill"), d = document.getElementById("v36GlobalSyncDesc");
      p.textContent = on ? "ONLINE" : "OFFLINE"; p.className = "v36-sync-pill " + (on ? "on" : "off");
      d.textContent = on ? "Current: Online" : "Current: Offline";
    };
    try { paint(!!(JSON.parse(localStorage.getItem(META_CACHE_KEY) || "{}").globalOnlineSync)); } catch (_) {}
    chk.onchange = () => paint(chk.checked);
    document.getElementById("v36SaveGlobalSyncBtn").onclick = async () => {
      try { await window.NARFirebaseBridge?.adminSetGlobalSync?.(chk.checked); alert("Saved!"); } catch (e) { alert(e?.message || "Failed"); }
    };

    let activeTab = "termsBn";
    const draft = { ...getLiveLegalData() };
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
  }

  function initV36() {
    injectStyles();
    applyAnimSettings();
    patchHeaderAnimationSetting();
    patchProductionCipAndGrid();
    patchSettingsPage();
    injectAdminExtraCards();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(initV36, 60));
  else setTimeout(initV36, 60);
})();

/* ==========================================================================
   V36.8: EXACT DOM FIXES (Matched to clean_index.html)
   1. Live Temperature inside #tpHdrGreetingPill (Good Morning badge)
   2. #productionPage: Efficiency Setting + Every Line (L-05B..L-05F) New-Page List
   3. #adminPage: ALL cards (including Sync, Cloud Users, Terms/Privacy) New-Page List
   4. Daily Production Report C-Shift Efficiency: Planned Hours = Actual Run Hours
   5. Efficiency Default = 1 Decimal (No Rounding / dec1)
   6. Copyright Footer Bottom Gap Fix + DD/MM/YYYY + Reason Persistence + Anim OFF
   ========================================================================== */
(function () {
  "use strict";
  if (window.__v36Point8Loaded) return;
  window.__v36Point8Loaded = true;

  const ANIM_KEY = "narAnimSettings_v36";
  const ANIM_DEF_FLAG = "narAnimDefaultOffApplied_v368";
  const EFF_DEF_FLAG = "narEffDec1DefaultApplied_v368";
  const REASON_DRAFT_KEY = "tpReasonDraft_v366";
  const WEATHER_CACHE_KEY = "narLiveWeather_v366";

  function trunc1(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return "0.0";
    return (Math.trunc(n * 10) / 10).toFixed(1);
  }

  /* --- 1. CSS: FOOTER GAP FIX, STRICT HIDING, GOOD MORNING WEATHER PILL --- */
  function injectV368Styles() {
    if (document.getElementById("v368-style")) return;
    const st = document.createElement("style");
    st.id = "v368-style";
    st.textContent = `
      .v368-hidden,
      #tpHeaderAnimPanel[hidden],
      #tpHeaderDesignPanel[hidden],
      #tpHeaderSizePanel[hidden] {
        display: none !important;
      }

      /* Copyright Footer Bottom Gap Fix (Removes double padding from body + main.app) */
      html body {
        padding-bottom: 0 !important;
      }
      html body main.app {
        padding-bottom: calc(74px + env(safe-area-inset-bottom, 0px)) !important;
      }
      html body footer {
        padding: 10px 8px 4px !important;
        margin: 4px 0 0 !important;
      }
      html body section.panel {
        padding-bottom: 4px !important;
      }

      /* Live Temperature inside Good Morning Badge (#tpHdrGreetingPill) */
      #v368WeatherBadge {
        display: inline-flex !important;
        align-items: center !important;
        gap: 3px !important;
        margin-left: 7px !important;
        padding-left: 7px !important;
        border-left: 1.3px solid rgba(125, 211, 252, 0.5) !important;
        color: #7dd3fc !important;
        font-weight: 900 !important;
        font-size: 0.95em !important;
        white-space: nowrap !important;
      }

      /* Settings-style List View for Production Setting & Admin Panel */
      .v368-list-wrap {
        display: grid;
        gap: 8px;
        margin: 8px 0 12px;
      }
      .v368-list-btn {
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
      body[data-theme="arctic"] .v368-list-btn,
      body[data-theme="champagne"] .v368-list-btn {
        background: #f4f8fd !important;
        border-color: #b8cfee !important;
        color: #102a52 !important;
      }
      .v368-list-btn .v368-chev {
        font-size: 18px;
        font-weight: 900;
        color: #38bdf8;
      }
      .v368-back-bar {
        display: flex;
        align-items: center;
        margin: 8px 0 10px;
      }
      .v368-back-btn {
        padding: 9px 14px !important;
        border-radius: 10px !important;
        background: linear-gradient(120deg, #075985, #0284c7) !important;
        color: #ffffff !important;
        border: 1.3px solid #7dd3fc !important;
        font-size: 12.5px !important;
        font-weight: 800 !important;
      }
      .v368-refresh-cloud-btn {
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
    `;
    document.head.appendChild(st);
  }

  /* --- 2. DEFAULT ANIMATIONS OFF --- */
  function enforceAnimDefaultOff() {
    if (!localStorage.getItem(ANIM_DEF_FLAG)) {
      localStorage.setItem(ANIM_KEY, JSON.stringify({ home: false, others: false }));
      localStorage.setItem(ANIM_DEF_FLAG, "1");
    }
    try {
      const cfg = JSON.parse(localStorage.getItem(ANIM_KEY) || '{"home":false,"others":false}');
      document.body?.classList.toggle("v36-anim-home-off", !cfg.home);
      document.body?.classList.toggle("v36-anim-others-off", !cfg.others);
    } catch (_) {}
  }

  /* --- 3. LIVE TEMPERATURE INSIDE #tpHdrGreetingPill (GOOD MORNING BADGE) --- */
  function weatherIcon(code) {
    const c = Number(code);
    if (c === 0) return "☀️";
    if (c <= 3) return "⛅";
    if (c <= 48) return "🌫️";
    if (c <= 67) return "🌧️";
    if (c <= 82) return "🌦️";
    return "⛈️";
  }

  function initGoodMorningWeather() {
    const greetPill = document.getElementById("tpHdrGreetingPill");
    if (!greetPill || document.getElementById("v368WeatherBadge")) return;

    const badge = document.createElement("span");
    badge.id = "v368WeatherBadge";
    badge.textContent = "⛅ --°C";

    try {
      const cached = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || "null");
      if (cached && cached.temp != null) {
        badge.textContent = cached.icon + " " + Math.round(cached.temp) + "°C";
      }
    } catch (_) {}

    greetPill.appendChild(badge);

    async function fetchTemp(lat, lon) {
      if (navigator.onLine === false) return;
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
          "&longitude=" + lon + "&current=temperature_2m,weather_code&timezone=auto"
        );
        if (!res.ok) return;
        const j = await res.json();
        const t = j?.current?.temperature_2m;
        const wc = j?.current?.weather_code;
        if (t != null) {
          const ico = weatherIcon(wc);
          badge.textContent = ico + " " + Math.round(t) + "°C";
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

  /* --- 4. PRODUCTION SETTING (#productionPage): EFFICIENCY + EVERY LINE NEW-PAGE LIST --- */
  function setupProductionSettingList() {
    const page = document.getElementById("productionPage");
    const effCard = document.getElementById("effSettingCard");
    const settingsList = document.getElementById("settingsList");
    if (!page || !effCard || !settingsList) return;

    const machCard = settingsList.closest(".card");
    if (!machCard) return;

    let listWrap = document.getElementById("v368ProdSetList");
    let backBar = document.getElementById("v368ProdSetBackBar");
    const topBackBtn = page.querySelector(":scope > button.back-setting");

    if (!backBar) {
      backBar = document.createElement("div");
      backBar.id = "v368ProdSetBackBar";
      backBar.className = "v368-back-bar v368-hidden";
      backBar.innerHTML = '<button type="button" class="v368-back-btn" id="v368ProdSetBackBtn">← Back to Production Setting</button>';
      page.insertBefore(backBar, effCard);
    }
    if (!listWrap) {
      listWrap = document.createElement("div");
      listWrap.id = "v368ProdSetList";
      listWrap.className = "v368-list-wrap";
      page.insertBefore(listWrap, effCard);
    }

    const lineBoxes = Array.from(settingsList.querySelectorAll(".linebox"));

    function showProdSetList() {
      effCard.classList.add("v368-hidden");
      machCard.classList.add("v368-hidden");
      backBar.classList.add("v368-hidden");
      listWrap.classList.remove("v368-hidden");
      if (topBackBtn) topBackBtn.classList.remove("v368-hidden");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openEffPage() {
      listWrap.classList.add("v368-hidden");
      machCard.classList.add("v368-hidden");
      if (topBackBtn) topBackBtn.classList.add("v368-hidden");
      backBar.classList.remove("v368-hidden");
      effCard.classList.remove("v368-hidden");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openLinePage(targetBox) {
      listWrap.classList.add("v368-hidden");
      effCard.classList.add("v368-hidden");
      if (topBackBtn) topBackBtn.classList.add("v368-hidden");
      backBar.classList.remove("v368-hidden");
      machCard.classList.remove("v368-hidden");
      lineBoxes.forEach((b) => b.classList.toggle("v368-hidden", b !== targetBox));
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    listWrap.innerHTML = "";
    const effBtn = document.createElement("button");
    effBtn.type = "button";
    effBtn.className = "v368-list-btn";
    effBtn.innerHTML = '<span>⚡ Efficiency Setting</span><span class="v368-chev">›</span>';
    effBtn.onclick = openEffPage;
    listWrap.appendChild(effBtn);

    lineBoxes.forEach((box, idx) => {
      const title = box.querySelector("h3")?.textContent?.trim() || "Line #" + (idx + 1);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "v368-list-btn";
      btn.innerHTML = "<span>⚙️ " + title + '</span><span class="v368-chev">›</span>';
      btn.onclick = () => openLinePage(box);
      listWrap.appendChild(btn);
    });

    document.getElementById("v368ProdSetBackBtn").onclick = showProdSetList;
    window.__v368ShowProdSetList = showProdSetList;
    window.__v368CloseProdSetIfOpen = () => {
      if (!backBar.classList.contains("v368-hidden")) {
        showProdSetList();
        return true;
      }
      return false;
    };

    showProdSetList();
  }

  /* --- 5. ADMIN PANEL (#adminPage): ALL CARDS AS TRUE NEW-PAGE LIST --- */
  function setupAdminPanelList() {
    const ap = document.getElementById("adminPage");
    if (!ap) return;

    const topBackBtn = ap.querySelector(":scope > button.back-setting");
    const cards = Array.from(ap.querySelectorAll(":scope > .card"));
    if (cards.length < 2) return;

    let refreshBtn = document.getElementById("v368AdminRefreshBtn");
    let backBar = document.getElementById("v368AdminBackBar");
    let listWrap = document.getElementById("v368AdminListWrap");

    if (!refreshBtn) {
      refreshBtn = document.createElement("button");
      refreshBtn.type = "button";
      refreshBtn.id = "v368AdminRefreshBtn";
      refreshBtn.className = "v368-refresh-cloud-btn";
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
          window.renderAdminPanel?.();
          refreshBtn.textContent = "✓ Cloud Refreshed (Auto-Disconnect)";
          setTimeout(() => { refreshBtn.textContent = "↻ Refresh Cloud (On-Demand Sync)"; }, 2200);
        } catch (e) {
          window.__v366AllowAdminHydrate = false;
          refreshBtn.textContent = "↻ Refresh Cloud (On-Demand Sync)";
          alert(e?.message || "Refresh ব্যর্থ হয়েছে।");
        } finally {
          refreshBtn.disabled = false;
        }
      };
      ap.insertBefore(refreshBtn, cards[0]);
    }

    if (!backBar) {
      backBar = document.createElement("div");
      backBar.id = "v368AdminBackBar";
      backBar.className = "v368-back-bar v368-hidden";
      backBar.innerHTML = '<button type="button" class="v368-back-btn" id="v368AdminBackBtn">← Back to Admin Panel</button>';
      ap.insertBefore(backBar, cards[0]);
    }

    if (!listWrap) {
      listWrap = document.createElement("div");
      listWrap.id = "v368AdminListWrap";
      listWrap.className = "v368-list-wrap";
      ap.insertBefore(listWrap, cards[0]);
    }

    function showAdminList() {
      const allCards = Array.from(ap.querySelectorAll(":scope > .card"));
      allCards.forEach((c) => c.classList.add("v368-hidden"));
      backBar.classList.add("v368-hidden");
      listWrap.classList.remove("v368-hidden");
      refreshBtn.classList.remove("v368-hidden");
      if (topBackBtn) topBackBtn.classList.remove("v368-hidden");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openAdminCard(card) {
      const allCards = Array.from(ap.querySelectorAll(":scope > .card"));
      allCards.forEach((c) => c.classList.toggle("v368-hidden", c !== card));
      listWrap.classList.add("v368-hidden");
      refreshBtn.classList.add("v368-hidden");
      if (topBackBtn) topBackBtn.classList.add("v368-hidden");
      backBar.classList.remove("v368-hidden");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    listWrap.innerHTML = "";
    cards.forEach((card, idx) => {
      card.classList.add("v368-hidden");
      const head = card.querySelector("h2, h3, h4");
      const title = head ? head.textContent.trim() : "Admin Option " + (idx + 1);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "v368-list-btn";
      btn.innerHTML = "<span>" + title + '</span><span class="v368-chev">›</span>';
      btn.onclick = () => openAdminCard(card);
      listWrap.appendChild(btn);
    });

    document.getElementById("v368AdminBackBtn").onclick = showAdminList;
    window.__v368ShowAdminList = showAdminList;
    window.__v368CloseAdminIfOpen = () => {
      if (!backBar.classList.contains("v368-hidden")) {
        showAdminList();
        return true;
      }
      return false;
    };

    showAdminList();
  }

  /* --- 6. C-SHIFT EFFICIENCY REPORT: PLANNED HOURS = ACTUAL RUN HOURS + 1-DECIMAL DEFAULT --- */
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

  function patchEfficiencyDefaultsAndReport() {
    // Set Efficiency Setting default rule to dec1 (1 decimal, no rounding)
    const ruleSel = document.getElementById("effRuleMode");
    if (ruleSel && !localStorage.getItem(EFF_DEF_FLAG)) {
      ruleSel.value = "dec1";
      localStorage.setItem(EFF_DEF_FLAG, "1");
      if (typeof window.narOnEffQuickControlChange === "function") {
        try { window.narOnEffQuickControlChange(); } catch (_) {}
      }
    }

    // Production Entry Efficiency 1-decimal truncated
    const origCalc = window.calculate;
    if (typeof origCalc === "function" && !origCalc.__v368EffWrapped) {
      const wr = function () {
        const r = origCalc.apply(this, arguments);
        if (r && (r.efficiency != null || r.eff != null)) {
          const tVal = trunc1(r.efficiency ?? r.eff);
          document.querySelectorAll("#results .summary-cell").forEach((cell) => {
            const sm = cell.querySelector("small"), st = cell.querySelector("strong");
            if (sm && st && /efficiency/i.test(sm.textContent)) st.textContent = tVal + "%";
          });
        }
        return r;
      };
      wr.__v368EffWrapped = true;
      window.calculate = wr;
    }

    // Intercept #tpEffPreviewText updates (C Shift Efficiency Preview)
    const effPre = null /* handled natively by index.html */;
    if (effPre && typeof MutationObserver !== "undefined") {
      let lock = false;
      const syncPre = () => {
        if (lock) return;
        const cur = effPre.textContent || "";
        const next = fixEffReportText(cur);
        if (next !== cur) {
          lock = true;
          effPre.textContent = next;
          setTimeout(() => { lock = false; }, 20);
        }
      };
      new MutationObserver(syncPre).observe(effPre, { childList: true, characterData: true, subtree: true });
    }

    // Intercept WhatsApp Efficiency Report Share
    const origShareEff = window.shareTPEffReport;
    if (typeof origShareEff === "function" && !origShareEff.__v368Wrapped) {
      const wr = function () {
        const effPreEl = null /* handled natively by index.html */;
        if (effPreEl && effPreEl.textContent.trim()) {
          const fixed = fixEffReportText(effPreEl.textContent);
          effPreEl.textContent = fixed;
          window.open("https://wa.me/?text=" + encodeURIComponent(fixed), "_blank");
          return;
        }
        return origShareEff.apply(this, arguments);
      };
      wr.__v368Wrapped = true;
      /* shareTPEffReport handled natively by index.html */
    }
  }

  /* --- 7. REASON PERSISTENCE UNTIL RESET & DD/MM/YYYY SAVED FILES --- */
  function patchReasonAndDates() {
    const prod = document.getElementById("production");
    if (prod) {
      const fields = () => Array.from(prod.querySelectorAll('textarea, input[type="text"]')).filter((el) => /reason/i.test((el.id || "") + " " + (el.placeholder || "")));
      const saveR = () => { const d = {}; fields().forEach((el, i) => { d[el.id || "r_" + i] = el.value || ""; }); try { localStorage.setItem(REASON_DRAFT_KEY, JSON.stringify(d)); } catch (_) {} };
      try {
        const sv = JSON.parse(localStorage.getItem(REASON_DRAFT_KEY) || "null");
        if (sv) fields().forEach((el, i) => { const k = el.id || "r_" + i; if (sv[k] && !el.value) el.value = sv[k]; });
      } catch (_) {}
      prod.addEventListener("input", (e) => { if (e.target && /reason/i.test((e.target.id || "") + " " + (e.target.placeholder || ""))) saveR(); });
      const origReset = window.resetForm;
      if (typeof origReset === "function" && !origReset.__v368ReasonReset) {
        const wr = function () { fields().forEach((el) => (el.value = "")); localStorage.removeItem(REASON_DRAFT_KEY); return origReset.apply(this, arguments); };
        wr.__v368ReasonReset = true;
        window.resetForm = wr;
      }
    }

    const toDMY = (s) => String(s || "").replace(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, (_, m, d, y) => String(d).padStart(2, "0") + "/" + String(m).padStart(2, "0") + "/" + y);
    const origHist = window.renderHistory;
    if (typeof origHist === "function" && !origHist.__v368DateWrapped) {
      const wr = function () {
        const res = origHist.apply(this, arguments);
        document.querySelectorAll("#historyList .saved-report-info b, #historyList .saved-report-info small").forEach((el) => { el.textContent = toDMY(el.textContent); });
        return res;
      };
      wr.__v368DateWrapped = true;
      window.renderHistory = wr;
      window.renderHistory();
    }
  }

  /* --- 8. HOOK openSettingPage & HARDWARE BACK + ON-DEMAND GUARD --- */
  function hookNavigationAndGuards() {
    const origOpen = window.openSettingPage;
    if (typeof origOpen === "function" && !origOpen.__v368Wrapped) {
      const wr = function (pageId) {
        const res = origOpen.apply(this, arguments);
        if (pageId === "productionPage") setTimeout(setupProductionSettingList, 30);
        if (pageId === "adminPage") setTimeout(setupAdminPanelList, 40);
        else window.NARFirebaseBridge?.scheduleDisconnect?.(3000);
        return res;
      };
      wr.__v368Wrapped = true;
      window.openSettingPage = wr;
    }

    const origBack = window.narHandleHardwareBack;
    if (typeof origBack === "function" && !origBack.__v368BackWrapped) {
      const wr = function () {
        if (window.__v368CloseAdminIfOpen?.()) return;
        if (window.__v368CloseProdSetIfOpen?.()) return;
        return origBack.apply(this, arguments);
      };
      wr.__v368BackWrapped = true;
      window.narHandleHardwareBack = wr;
    }

    const bridge = window.NARFirebaseBridge;
    if (bridge && !bridge.__v368Guard && typeof bridge.adminHydrateAllData === "function") {
      bridge.__v368Guard = true;
      const prev = bridge.adminHydrateAllData.bind(bridge);
      bridge.adminHydrateAllData = async function () {
        if (!window.__v366AllowAdminHydrate) return null;
        return prev.apply(this, arguments);
      };
    }
  }

  function bootV368() {
    injectV368Styles();
    enforceAnimDefaultOff();
    initGoodMorningWeather();
    setupProductionSettingList();
    setupAdminPanelList();
    patchEfficiencyDefaultsAndReport();
    patchReasonAndDates();
    hookNavigationAndGuards();
  }

  setTimeout(bootV368, 200);
  setTimeout(bootV368, 1000);
  window.addEventListener("nar-firebase-ready", hookNavigationAndGuards);
})();
/* === V36.9 Complete Append Patch (Keep Everything Above) === */
(function () {
  "use strict";
  if (window.__v369CompletePatch) return;
  window.__v369CompletePatch = true;

  const SAVED_CREDS_KEY = "narSavedLoginCreds_v36";
  const EFF_RULE_KEY = "narEffRuleMode_v36";
  const EFF_LOCK_KEY = "narEffDec1Locked_v369";

  function trunc1(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return "0.0";
    return (Math.trunc(n * 10) / 10).toFixed(1);
  }

  function normLine(code) {
    return String(code || "").toUpperCase().replace("L-011F", "L-11F").trim();
  }

  /* 1. Missing helper used by V36.8 fixEffReportText */
  function readActualRunHoursByLine() {
    const map = {};
    const root = document.getElementById("tpreport") || document;
    root.querySelectorAll("input").forEach((inp) => {
      const val = String(inp.value || "").trim();
      if (!val || !/^\d+(?:\.\d+)?$/.test(val)) return;
      const id = String(inp.id || "");
      const ph = String(inp.placeholder || "");
      if (/planned/i.test(id + " " + ph)) return;
      const row = inp.closest(".tp-data-row, .tp-eff-row, .tp-eff-line, tr, div");
      const lbl = row ? (row.querySelector("label")?.textContent || row.textContent || "") : "";
      if (!/(actual|run\s*h|run\s*hour|runhr|actrun)/i.test(id + " " + ph + " " + lbl)) return;
      const scope = inp.closest("[data-line], .tp-eff-line, .tp-eff-card, .tp-product-card") || row?.parentElement;
      const m = (id + " " + (scope?.getAttribute?.("data-line") || "") + " " + (scope?.textContent || "")).match(/L-\d{2,3}[A-Z]?/i);
      if (m) map[normLine(m[0])] = val;
    });
    return map;
  }
  window.readActualRunHoursByLine = readActualRunHoursByLine;

  /* 2. Efficiency default = dec1 + reset lock */
  function enforceDec1(force) {
    try {
      if (force || !localStorage.getItem(EFF_LOCK_KEY)) {
        localStorage.setItem(EFF_RULE_KEY, "dec1");
        localStorage.setItem(EFF_LOCK_KEY, "1");
      }
    } catch (_) {}

    const sel = document.getElementById("effRuleMode");
    if (sel) {
      const optFloor = sel.querySelector('option[value="floor"]');
      const optDec1 = sel.querySelector('option[value="dec1"]');
      if (optFloor) optFloor.textContent = "দশমিকের পর সব বাদ (94.87% → 94%)";
      if (optDec1) optDec1.textContent = "দশমিকের পর ১ ঘর, রাউন্ড ছাড়া (Default: 94.87% → 94.8%)";
      if (force || sel.value !== "dec1") {
        sel.value = "dec1";
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (typeof window.narOnEffQuickControlChange === "function") {
        try { window.narOnEffQuickControlChange(); } catch (_) {}
      }
    }
  }

  function hookEffReset() {
    const orig = window.narResetEffConfig;
    if (typeof orig === "function" && !orig.__v369Reset) {
      const w = function () {
        const r = orig.apply(this, arguments);
        setTimeout(() => enforceDec1(true), 30);
        return r;
      };
      w.__v369Reset = true;
      window.narResetEffConfig = w;
    }
  }

  /* 3. Safe C-Shift Efficiency Planned Hours = Actual Run Hours */
  function fixEffReportTextSafe(raw) {
    if (!raw || typeof raw !== "string") return raw;
    const boxMap = readActualRunHoursByLine();
    const isDec1 = (document.getElementById("effRuleMode")?.value || "dec1") === "dec1";

    return raw.split(/\n{2,}/).map((blk) => {
      const lm = blk.match(/L-\d{2,3}[A-Z]?/i);
      const key = lm ? normLine(lm[0]) : "";
      const am = blk.match(/Actual\s*Run\s*(?:Hours?|Hrs?|Time)?\s*[:=\-]\s*([0-9]+(?:\.[0-9]+)?)/i);
      const actualVal = (key && boxMap[key]) || (am && am[1]) || "";
      let out = blk;

      if (actualVal) {
        out = out.replace(
          /(Planned\s*(?:Hours?|Hrs?|Time(?:\s*\(Auto\))?)\s*[:=\-]\s*)([^\n\r]+)/gi,
          (_, pre, oldV) => {
            const u = oldV.match(/\b(hrs?|hours?|h)\b/i);
            return pre + actualVal + (u ? " " + u[1] : "");
          }
        );
      }

      if (isDec1) {
        out = out.replace(/(Efficiency\s*[:=\-]\s*)(\d+(?:\.\d+)?)%/gi, (_, pre, num) => {
          const n = parseFloat(num);
          return Number.isFinite(n) ? pre + trunc1(n) + "%" : _;
        });
      }
      return out;
    }).join("\n\n");
  }

  function hookEffPreviewAndShare() {
    const pre = null /* handled natively by index.html */;
    if (pre && typeof MutationObserver !== "undefined" && !pre.__v369Obs) {
      pre.__v369Obs = true;
      let busy = false;
      new MutationObserver(() => {
        if (busy) return;
        const cur = pre.textContent || "";
        const nxt = fixEffReportTextSafe(cur);
        if (nxt !== cur) {
          busy = true;
          pre.textContent = nxt;
          setTimeout(() => { busy = false; }, 25);
        }
      }).observe(pre, { childList: true, characterData: true, subtree: true });
    }

    const origShare = window.shareTPEffReport;
    if (typeof origShare === "function" && !origShare.__v369Share) {
      const w = function () {
        const el = null /* handled natively by index.html */;
        if (el && el.textContent && el.textContent.trim()) {
          const fixed = fixEffReportTextSafe(el.textContent);
          el.textContent = fixed;
          window.open("https://wa.me/?text=" + encodeURIComponent(fixed), "_blank");
          return;
        }
        return origShare.apply(this, arguments);
      };
      w.__v369Share = true;
      /* shareTPEffReport handled natively by index.html */
    }
  }

  /* 4. Restore #v36SavePwModal popup + save + autofill */
  function ensureSavePwModalDom() {
    let modal = document.getElementById("v36SavePwModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "v36SavePwModal";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="v36-savepw-box">' +
      '<h3 style="margin:0 0 6px;font-size:17px;font-weight:900">🔐 Save Password?</h3>' +
      '<p style="margin:0 0 10px;font-size:12.5px;color:#334155">পরের বার সহজে লগইন করতে এই অ্যাকাউন্ট সেভ করবেন?</p>' +
      '<div class="v36-savepw-preview" id="v36SavePwPreview"></div>' +
      '<div class="v36-savepw-btns">' +
      '<button type="button" class="v36-btn-save" id="v36SavePwYes">Save</button>' +
      '<button type="button" class="v36-btn-no" id="v36SavePwNo">No Thanks</button>' +
      "</div></div>";
    document.body.appendChild(modal);
    return modal;
  }

  function readCreds() {
    try { return JSON.parse(localStorage.getItem(SAVED_CREDS_KEY) || "null"); } catch (_) { return null; }
  }

  function applyAutofill() {
    const saved = readCreds();
    if (!saved || !saved.pass) return;
    document.querySelectorAll('input[type="password"]').forEach((pw) => {
      if (pw.value || pw.id === "v36OldPw" || pw.id === "v36NewPw" || pw.id === "v36ConfirmPw") return;
      const scope = pw.closest("form, .card, .modal, div") || document;
      const userInp = scope.querySelector('input[type="email"], input[type="text"], input[type="tel"]');
      if (userInp && !userInp.value && saved.user) {
        userInp.value = saved.user;
        userInp.dispatchEvent(new Event("input", { bubbles: true }));
      }
      pw.value = saved.pass;
      pw.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  function hookSavePw() {
    const modal = ensureSavePwModalDom();
    if (!modal.__v369Wired) {
      modal.__v369Wired = true;
      modal.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        const id = btn.id || "";
        const txt = (btn.textContent || "").toLowerCase();
        if (id === "v36SavePwYes" || /save|yes|ok|confirm|সেভ|হ্যাঁ/.test(txt)) {
          try {
            localStorage.setItem(SAVED_CREDS_KEY, JSON.stringify({
              user: modal.dataset.v36User || "",
              pass: modal.dataset.v36Pass || ""
            }));
          } catch (_) {}
        }
        modal.hidden = true;
        modal.classList.add("hidden");
        modal.style.display = "none";
      });
    }

    function openFor(passInp, scope) {
      if (!passInp || !passInp.value) return;
      const p = String(passInp.value);
      const userInp = (scope || document).querySelector('input[type="email"], input[type="text"], input[type="tel"]');
      const u = userInp ? String(userInp.value || "").trim() : "";
      const saved = readCreds();
      if (saved && saved.user === u && saved.pass === p) return;
      setTimeout(() => {
        modal.dataset.v36User = u;
        modal.dataset.v36Pass = p;
        const prev = document.getElementById("v36SavePwPreview");
        if (prev) prev.textContent = (u || "Account") + " • " + "•".repeat(Math.min(p.length, 10));
        modal.hidden = false;
        modal.classList.remove("hidden");
        modal.style.display = "flex";
      }, 650);
    }

    if (!document.__v369PwHooked) {
      document.__v369PwHooked = true;
      document.addEventListener("submit", (e) => {
        const form = e.target;
        if (!form || !form.querySelector) return;
        const pw = form.querySelector('input[type="password"]');
        if (pw && pw.value && !/^v36(Old|New|Confirm)Pw$/.test(pw.id || "")) openFor(pw, form);
      }, true);

      document.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        const t = (btn.textContent || "").toLowerCase();
        if (!/login|sign\s*in|লগইন/.test(t)) return;
        const scope = btn.closest("form, .card, .modal, section, div") || document;
        const pw = scope.querySelector('input[type="password"]');
        if (pw && pw.value && !/^v36(Old|New|Confirm)Pw$/.test(pw.id || "")) openFor(pw, scope);
      }, true);
    }

    applyAutofill();
  }

  /* 5. Restore My Account Change Password card & Saved Files filter */
  function ensureAccountAndFilters() {
    const acc = document.getElementById("myAccountPage");
    if (acc && !document.getElementById("v36ChangePwCard") && !acc.querySelector('[id*="changePw" i], [id*="ChangePw" i]')) {
      const card = document.createElement("div");
      card.id = "v36ChangePwCard";
      card.className = "card";
      card.innerHTML =
        "<h2>🔒 Change Password</h2>" +
        '<div style="display:grid;gap:8px">' +
        '<input id="v36OldPw" type="password" placeholder="Old Password" autocomplete="current-password">' +
        '<input id="v36NewPw" type="password" placeholder="New Password" autocomplete="new-password">' +
        '<input id="v36ConfirmPw" type="password" placeholder="Confirm New Password" autocomplete="new-password">' +
        '<button type="button" class="primary" id="v36ChangePwBtn">Update Password</button>' +
        '<p class="note" id="v36ChangePwMsg"></p></div>';
      acc.appendChild(card);

      document.getElementById("v36ChangePwBtn").onclick = async () => {
        const oldEl = document.getElementById("v36OldPw");
        const newEl = document.getElementById("v36NewPw");
        const cnfEl = document.getElementById("v36ConfirmPw");
        const msgEl = document.getElementById("v36ChangePwMsg");
        const o = oldEl.value || "", n = newEl.value || "", c = cnfEl.value || "";
        if (!o || n.length < 6 || n !== c) {
          msgEl.textContent = "পাসওয়ার্ড ঠিকমতো দিন (কমপক্ষে ৬ অক্ষর ও মিল থাকতে হবে)।";
          return;
        }
        try {
          await window.NARFirebaseBridge?.changeUserPassword?.(o, n);
          oldEl.value = newEl.value = cnfEl.value = "";
          msgEl.textContent = "✓ পাসওয়ার্ড আপডেট হয়েছে!";
        } catch (err) {
          msgEl.textContent = err?.message || "পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে।";
        }
      };
    }

    const panel = document.getElementById("savedReportsPanel");
    const list = document.getElementById("historyList");
    if (panel && list && !document.getElementById("v36SavedFilterBar")) {
      const lines = Array.isArray(window.lines) && window.lines.length
        ? window.lines
        : ["L-05B", "L-06B", "L-07B", "L-07", "L-08", "L-09", "L-01F", "L-02F", "L-11F", "L-06F", "L-05F"];
      const bar = document.createElement("div");
      bar.id = "v36SavedFilterBar";
      bar.className = "v36-filter-bar";
      bar.innerHTML =
        '<input id="v36SavedSearch" type="search" placeholder="🔍 Date বা Line সার্চ...">' +
        '<select id="v36SavedMachineFilter"><option value="ALL">All Machines</option>' +
        lines.map((l) => `<option value="${l}">${l}</option>`).join("") +
        "</select>";
      panel.insertBefore(bar, list);

      const run = () => {
        const q = (document.getElementById("v36SavedSearch")?.value || "").trim().toLowerCase();
        const m = document.getElementById("v36SavedMachineFilter")?.value || "ALL";
        list.querySelectorAll(".saved-report-row").forEach((r) => {
          const t = (r.textContent || "").toLowerCase();
          r.style.display = (!q || t.includes(q)) && (m === "ALL" || t.includes(m.toLowerCase())) ? "" : "none";
        });
      };
      document.getElementById("v36SavedSearch").addEventListener("input", run);
      document.getElementById("v36SavedMachineFilter").addEventListener("change", run);
    }
  }

  function boot() {
    enforceDec1(false);
    hookEffReset();
    hookEffPreviewAndShare();
    hookSavePw();
    ensureAccountAndFilters();
  }

  setTimeout(boot, 250);
  setTimeout(boot, 1200);
})();
/* === V36.10 Fix: Planned Hours = Actual Run Hour (Auto) === */
(function () {
  "use strict";
  if (window.__v3610ActualRunFix) return;
  window.__v3610ActualRunFix = true;

  function normLine(code) {
    return String(code || "").toUpperCase().replace("L-011F", "L-11F").trim();
  }

  function extractNum(str) {
    const m = String(str || "").match(/(\d+(?:\.\d+)?|\d{1,2}:\d{2})/);
    return m ? m[1] : "";
  }

  function readActualRunHoursSmart() {
    const map = {};
    const root = document.getElementById("tpreport") || document;

    // 1. Check all inputs (including readonly / with units like "18.5 hrs")
    root.querySelectorAll("input, textarea").forEach((inp) => {
      const num = extractNum(inp.value);
      if (!num) return;
      const id = String(inp.id || "");
      const ph = String(inp.placeholder || "");
      if (/planned/i.test(id + " " + ph)) return;
      const row = inp.closest(".tp-data-row, .tp-eff-row, .tp-eff-line, .tp-field, tr, div");
      const lbl = row ? (row.querySelector("label")?.textContent || row.textContent || "") : "";
      if (!/actual\s*run|run\s*hour|run\s*hr|act\s*run/i.test(id + " " + ph + " " + lbl)) return;

      const scope = inp.closest("[data-line], .tp-eff-line, .tp-eff-card, .tp-product-card, .card") || row?.parentElement;
      const m = (id + " " + (scope?.getAttribute?.("data-line") || "") + " " + (scope?.textContent || "")).match(/L-\d{2,3}[A-Z]?/i);
      if (m) map[normLine(m[0])] = num;
    });

    // 2. Check non-input auto-calculated display elements (span, strong, div, td)
    root.querySelectorAll("[data-line], .tp-eff-line, .tp-eff-card, .tp-product-card, .card").forEach((card) => {
      const txt = card.textContent || "";
      const lm = (card.getAttribute("data-line") || txt).match(/L-\d{2,3}[A-Z]?/i);
      if (!lm) return;
      const key = normLine(lm[0]);
      if (map[key]) return;

      const am = txt.match(/Actual\s*Run\s*(?:Hours?|Hrs?|Time)?\s*(?:\(Auto\))?\s*[:=\-]?\s*(\d+(?:\.\d+)?|\d{1,2}:\d{2})/i);
      if (am) map[key] = am[1];
    });

    return map;
  }

  window.readActualRunHoursByLine = readActualRunHoursSmart;

  function patchEffText(raw) {
    if (!raw || typeof raw !== "string") return raw;
    const boxMap = readActualRunHoursSmart();

    return raw.split(/\n{2,}/).map((blk) => {
      const lm = blk.match(/L-\d{2,3}[A-Z]?/i);
      const key = lm ? normLine(lm[0]) : "";
      const am = blk.match(/Actual\s*Run\s*(?:Hours?|Hrs?|Time)?\s*(?:\(Auto\))?\s*[:=\-]\s*(\d+(?:\.\d+)?|\d{1,2}:\d{2})/i);
      const actualVal = (key && boxMap[key]) || (am && am[1]) || "";
      if (!actualVal) return blk;

      return blk.replace(
        /(Planned\s*(?:Hours?|Hrs?|Time)\s*(?:\(Auto\))?\s*[:=\-]\s*)([^\n\r]+)/gi,
        (_, pre, oldV) => {
          const u = oldV.match(/\b(hrs?|hours?|h)\b/i);
          return pre + actualVal + (u ? " " + u[1] : "");
        }
      );
    }).join("\n\n");
  }

  function applyNow() {
    const pre = null /* handled natively by index.html */;
    if (!pre || !pre.textContent) return;
    const cur = pre.textContent;
    const nxt = patchEffText(cur);
    if (nxt !== cur) pre.textContent = nxt;
  }

  const preEl = null /* handled natively by index.html */;
  if (preEl && typeof MutationObserver !== "undefined") {
    let busy = false;
    new MutationObserver(() => {
      if (busy) return;
      busy = true;
      applyNow();
      setTimeout(() => { busy = false; }, 30);
    }).observe(preEl, { childList: true, characterData: true, subtree: true });
  }

  const origShare = window.shareTPEffReport;
  if (typeof origShare === "function" && !origShare.__v3610Share) {
    const w = function () {
      applyNow();
      const el = null /* handled natively by index.html */;
      if (el && el.textContent && el.textContent.trim()) {
        window.open("https://wa.me/?text=" + encodeURIComponent(patchEffText(el.textContent)), "_blank");
        return;
      }
      return origShare.apply(this, arguments);
    };
    w.__v3610Share = true;
    /* shareTPEffReport handled natively by index.html */
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (/preview|efficiency|share|whatsapp/i.test((btn.id || "") + " " + (btn.textContent || ""))) {
      setTimeout(applyNow, 60);
      setTimeout(applyNow, 250);
    }
  }, true);
})();
/* === V36.12 Final: All-Lines Planned=Actual + Per-Counter Eff & Stop Time === */
(function () {
  "use strict";
  if (window.__v3612MasterEffPatch) return;
  window.__v3612MasterEffPatch = true;

  function normLine(code) {
    let s = String(code || "").toUpperCase().replace(/\s+/g, "");
    if (/^L\d/.test(s)) s = "L-" + s.slice(1);
    return s.replace("L-011F", "L-11F").trim();
  }

  function extractLineCodes(txt) {
    const matches = String(txt || "").match(/L-?\d{2,3}[A-Z]?/gi) || [];
    return Array.from(new Set(matches.map(normLine)));
  }

  function extractNum(str) {
    const m = String(str || "").match(/(\d+(?:\.\d+)?|\d{1,2}:\d{2})/);
    return m ? m[1] : "";
  }

  function formatEff(val) {
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) return "0.0";
    const mode = document.getElementById("effRuleMode")?.value || "dec1";
    if (mode === "floor") return String(Math.floor(n));
    return (Math.trunc(n * 10) / 10).toFixed(1);
  }

  /* --- Read Machine Speed (packs/hour) for a line --- */
  function getLineSpeedPerHour(lineKey) {
    const key = normLine(lineKey);
    // 1. Check global settings objects if available
    const pools = [window.lineSettings, window.settings, window.tpSettings, window.machineSettings];
    for (const p of pools) {
      if (p && p[key]) {
        const sp = Number(p[key].speed || p[key].ratedSpeed || p[key].packsPerHour || p[key]);
        if (Number.isFinite(sp) && sp > 0) return sp;
      }
    }
    // 2. Read from #settingsList .linebox DOM
    const boxes = document.querySelectorAll("#settingsList .linebox");
    for (const box of boxes) {
      const title = box.querySelector("h3")?.textContent || "";
      if (extractLineCodes(title).includes(key)) {
        const inp = box.querySelector('input[id*="speed" i], input[name*="speed" i], input[type="number"]');
        const sp = Number(inp?.value);
        if (Number.isFinite(sp) && sp > 0) return sp;
      }
    }
    return 6000;
  }

  /* --- PART 1: ALL LINES Planned Hours = Actual Run Hour (Auto) --- */
  function findUniqueLineForEl(el) {
    if (!el) return "";
    const own = (el.id || "") + " " + (el.getAttribute?.("data-line") || "") + " " + (el.name || "");
    const ownCodes = extractLineCodes(own);
    if (ownCodes.length === 1) return ownCodes[0];

    let cur = el.parentElement;
    for (let i = 0; i < 6 && cur && cur !== document.body; i++) {
      const dl = cur.getAttribute?.("data-line");
      if (dl) {
        const dc = extractLineCodes(dl);
        if (dc.length === 1) return dc[0];
      }
      const codes = extractLineCodes(cur.textContent || "");
      if (codes.length === 1) return codes[0];
      if (codes.length > 1) break;
      cur = cur.parentElement;
    }
    return "";
  }

  function readAllLinesActualRun() {
    const map = {};
    const root = document.getElementById("tpreport") || document;

    root.querySelectorAll("input, textarea").forEach((inp) => {
      const num = extractNum(inp.value);
      if (!num) return;
      const id = String(inp.id || "");
      const ph = String(inp.placeholder || "");
      if (/planned/i.test(id + " " + ph)) return;
      const row = inp.closest(".tp-data-row, .tp-eff-row, .tp-eff-line, .tp-field, tr, div");
      const lbl = row ? (row.querySelector("label")?.textContent || row.textContent || "") : "";
      if (!/actual\s*run|run\s*hour|run\s*hr|act\s*run/i.test(id + " " + ph + " " + lbl)) return;

      const lineKey = findUniqueLineForEl(inp);
      if (lineKey) map[lineKey] = num;
    });

    root.querySelectorAll("div, tr, li, section, p, span, strong").forEach((el) => {
      if (el.children.length > 4) return;
      const txt = el.textContent || "";
      const am = txt.match(/Actual\s*Run\s*(?:Hours?|Hrs?|Time)?\s*(?:\(Auto\))?\s*[:=\-]?\s*(\d+(?:\.\d+)?|\d{1,2}:\d{2})/i);
      if (!am) return;
      const lineKey = findUniqueLineForEl(el);
      if (lineKey && !map[lineKey]) map[lineKey] = am[1];
    });

    return map;
  }

  window.readActualRunHoursByLine = readAllLinesActualRun;

  function patchAllLinesText(raw) {
    if (!raw || typeof raw !== "string") return raw;
    const boxMap = readAllLinesActualRun();
    const lines = raw.split("\n");

    const inlineMap = {};
    let curLine = "";
    for (let i = 0; i < lines.length; i++) {
      const codes = extractLineCodes(lines[i]);
      if (codes.length === 1) curLine = codes[0];
      const am = lines[i].match(/Actual\s*Run\s*(?:Hours?|Hrs?|Time)?\s*(?:\(Auto\))?\s*[:=\-]\s*(\d+(?:\.\d+)?|\d{1,2}:\d{2})/i);
      if (am && curLine) inlineMap[curLine] = am[1];
    }

    curLine = "";
    return lines.map((ln) => {
      const codes = extractLineCodes(ln);
      if (codes.length === 1) curLine = codes[0];
      const actualVal = (curLine && (boxMap[curLine] || inlineMap[curLine])) || "";
      if (!actualVal) return ln;

      return ln.replace(
        /(Planned\s*(?:Hours?|Hrs?|Time)\s*(?:\(Auto\))?\s*[:=\-]\s*)([^\n\r]+)/gi,
        (_, pre, oldV) => {
          const u = oldV.match(/\b(hrs?|hours?|h)\b/i);
          return pre + actualVal + (u ? " " + u[1] : "");
        }
      );
    }).join("\n");
  }

  function applyReportFixNow() {
    const pre = null /* handled natively by index.html */;
    if (!pre || !pre.textContent) return;
    const cur = pre.textContent;
    const nxt = patchAllLinesText(cur);
    if (nxt !== cur) pre.textContent = nxt;
  }

  const preEl = null /* handled natively by index.html */;
  if (preEl && typeof MutationObserver !== "undefined") {
    let busy = false;
    new MutationObserver(() => {
      if (busy) return;
      busy = true;
      applyReportFixNow();
      setTimeout(() => { busy = false; }, 30);
    }).observe(preEl, { childList: true, characterData: true, subtree: true });
  }

  const origShare = window.shareTPEffReport;
  if (typeof origShare === "function" && !origShare.__v3612Share) {
    const w = function () {
      applyReportFixNow();
      const el = null /* handled natively by index.html */;
      if (el && el.textContent && el.textContent.trim()) {
        window.open("https://wa.me/?text=" + encodeURIComponent(patchAllLinesText(el.textContent)), "_blank");
        return;
      }
      return origShare.apply(this, arguments);
    };
    w.__v3612Share = true;
    /* shareTPEffReport handled natively by index.html */
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (/preview|efficiency|share|whatsapp/i.test((btn.id || "") + " " + (btn.textContent || ""))) {
      setTimeout(applyReportFixNow, 60);
      setTimeout(applyReportFixNow, 250);
    }
  }, true);

  /* --- PART 2: Per-Counter Prod Min + Efficiency % + Stop Time (No Decimals) in Efficiency Box --- */
  function injectEffCounterStyles() {
    if (document.getElementById("v3612-eff-counter-style")) return;
    const st = document.createElement("style");
    st.id = "v3612-eff-counter-style";
    st.textContent = `
      .v3612-eff-chips { display: flex; flex-direction: column; gap: 6px; margin: 0 0 10px; }
      .v3612-eff-chip {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 7px 10px; border-radius: 10px;
        background: rgba(14, 165, 233, 0.14); border: 1.2px solid rgba(56, 189, 248, 0.45);
        font-size: 12px; font-weight: 800; color: #e0f2fe;
      }
      body[data-theme="arctic"] .v3612-eff-chip,
      body[data-theme="champagne"] .v3612-eff-chip {
        background: #eaf4ff; border-color: #93c5fd; color: #0f294d;
      }
      .v3612-eff-chip-vals { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .v3612-eff-tag-min { color: #38bdf8; }
      .v3612-eff-tag-eff { color: #34d399; }
      .v3612-eff-tag-stop { color: #fbbf24; }
      .v3612-eff-del {
        border: 0; background: rgba(239, 68, 68, 0.22); color: #fca5a5;
        width: 22px; height: 22px; border-radius: 6px; font-weight: 900; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto;
      }
      .v3612-prodmin-wrap { margin-top: 6px; display: grid; grid-template-columns: 1fr auto; gap: 6px; align-items: center; }
      .v3612-prodmin-btn {
        padding: 9px 12px; border-radius: 9px; border: 1.2px solid #38bdf8;
        background: linear-gradient(120deg, #075985, #0284c7); color: #fff; font-size: 12px; font-weight: 800; cursor: pointer;
      }
    `;
    document.head.appendChild(st);
  }

  const counterEffStore = {};

  function renderEffChips(lineKey, host) {
    const items = counterEffStore[lineKey] || [];
    host.innerHTML = "";
    items.forEach((it, idx) => {
      const row = document.createElement("div");
      row.className = "v3612-eff-chip";
      row.innerHTML =
        `<div class="v3612-eff-chip-vals">` +
        `<span>#${idx + 1}</span>` +
        `<span class="v3612-eff-tag-min">Prod: ${it.prodMin}m</span>` +
        `<span class="v3612-eff-tag-eff">Eff: ${it.effStr}%</span>` +
        `<span class="v3612-eff-tag-stop">Stop: ${it.stopMin}m</span>` +
        `</div>` +
        `<button type="button" class="v3612-eff-del" title="Remove">×</button>`;
      row.querySelector(".v3612-eff-del").onclick = () => {
        counterEffStore[lineKey].splice(idx, 1);
        renderEffChips(lineKey, host);
      };
      host.appendChild(row);
    });
  }

  function setupPerCounterEfficiencyUI() {
    const rep = document.getElementById("tpreport");
    if (!rep) return;

    const effBoxes = rep.querySelectorAll(".tp-eff-line, .tp-eff-card, [data-eff-line]");
    effBoxes.forEach((box) => {
      if (box.__v3612EffWired) return;
      const lineKey = findUniqueLineForEl(box);
      if (!lineKey) return;
      box.__v3612EffWired = true;

      const chipsHost = document.createElement("div");
      chipsHost.className = "v3612-eff-chips";
      box.insertBefore(chipsHost, box.firstChild);

      // Find existing Production Minute input inside this efficiency box or create one
      let minInp = Array.from(box.querySelectorAll("input")).find((i) =>
        /prod.*min|minute|run.*min/i.test((i.id || "") + " " + (i.placeholder || "") + " " + (i.closest("div")?.textContent || ""))
      );

      let addBtn = null;
      if (!minInp) {
        const wrap = document.createElement("div");
        wrap.className = "v3612-prodmin-wrap";
        wrap.innerHTML =
          `<input type="number" inputmode="decimal" class="v3612-prodmin-inp" placeholder="Production Minute (Enter)">` +
          `<button type="button" class="v3612-prodmin-btn">+ Add</button>`;
        box.appendChild(wrap);
        minInp = wrap.querySelector("input");
        addBtn = wrap.querySelector("button");
      }

      function addEntry() {
        const prodMin = parseFloat(minInp.value);
        if (!Number.isFinite(prodMin) || prodMin <= 0) return;

        // Find matching line's Counter input in #tpreport
        let counterVal = 0;
        const allInputs = rep.querySelectorAll("input");
        for (const inp of allInputs) {
          if (findUniqueLineForEl(inp) !== lineKey) continue;
          const hint = ((inp.id || "") + " " + (inp.placeholder || "") + " " + (inp.closest("div")?.textContent || "")).toLowerCase();
          if (/counter|pack|qty|production/i.test(hint) && !/loss|min|hour|planned|actual/i.test(hint)) {
            const v = parseFloat(inp.value);
            if (Number.isFinite(v) && v > 0) { counterVal = v; break; }
          }
        }

        const speedPerHour = getLineSpeedPerHour(lineKey);
        const speedPerMin = speedPerHour / 60;
        const theoreticalPacks = prodMin * speedPerMin;
        const rawEff = theoreticalPacks > 0 ? (counterVal / theoreticalPacks) * 100 : 0;
        const effectiveRunMin = speedPerMin > 0 ? (counterVal / speedPerMin) : 0;
        const stopMin = Math.max(0, Math.round(prodMin - effectiveRunMin)); // No decimals

        if (!counterEffStore[lineKey]) counterEffStore[lineKey] = [];
        counterEffStore[lineKey].push({
          prodMin: Math.round(prodMin),
          effStr: formatEff(rawEff),
          stopMin: stopMin
        });

        renderEffChips(lineKey, chipsHost);
        minInp.value = "";
      }

      minInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          addEntry();
        }
      });
      if (addBtn) addBtn.onclick = addEntry;
    });
  }

  function bootV3612() {
    injectEffCounterStyles();
    setupPerCounterEfficiencyUI();
    applyReportFixNow();
  }

  setTimeout(bootV3612, 350);
  setTimeout(bootV3612, 1300);
})();
/* === V36.13 Exact-ID Fix: All Products Planned=Actual + Per-Counter Eff Box === */
(function () {
  "use strict";
  if (window.__v3613ExactIdFix) return;
  window.__v3613ExactIdFix = true;

  function cleanNum(str) {
    const m = String(str || "").match(/(\d+(?:\.\d+)?)/);
    return m ? m[1] : "";
  }

  function formatEff(val) {
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) return "0.0";
    const mode = document.getElementById("effRuleMode")?.value || "dec1";
    if (mode === "floor") return String(Math.floor(n));
    return (Math.trunc(n * 10) / 10).toFixed(1);
  }

  function normKey(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  /* 1. Read Actual Run Hour directly from every #tpActualRunHr_<gId> */
  function readAllGroupsActualRun() {
    const list = [];
    document.querySelectorAll('[id^="tpActualRunHr_"]').forEach((el) => {
      const gId = el.id.replace("tpActualRunHr_", "");
      const val = cleanNum(el.textContent || el.value);
      const card = el.closest(".tp-product-card, .tp-eff-card, .card, section, div.tp-card") || el.parentElement?.parentElement;
      const headEl = card ? card.querySelector("h2, h3, h4, .tp-card-title, .tp-prod-title, strong") : null;
      const title = headEl ? headEl.textContent.trim() : gId;
      if (val && Number(val) > 0) {
        list.push({ gId, title, titleKey: normKey(title), idKey: normKey(gId), val });
      }
    });
    return list;
  }

  function rewritePlannedInText(rawText) {
    if (!rawText) return rawText;
    const groups = readAllGroupsActualRun();
    if (!groups.length) return rawText;

    const lines = rawText.split("\n");
    let activeGroup = null;
    let groupIdx = 0;

    return lines.map((ln) => {
      const lnKey = normKey(ln);
      // Match group by title or gId on header lines
      const matched = groups.find((g) => (g.titleKey && lnKey.includes(g.titleKey)) || (g.idKey && lnKey.includes(g.idKey)));
      if (matched) activeGroup = matched;

      if (/Planned\s*hours?\s*[:=\-]/i.test(ln)) {
        const useGrp = activeGroup || groups[groupIdx] || null;
        groupIdx++;
        if (useGrp && useGrp.val) {
          return ln.replace(/(Planned\s*hours?\s*[:=\-]\s*)([^\n\r]+)/i, (_, pre, oldV) => {
            const unit = oldV.match(/\b(hrs?|hours?|h)\b/i);
            return pre + useGrp.val + (unit ? " " + unit[1] : "");
          });
        }
      }
      return ln;
    }).join("\n");
  }

  function patchPreviewDom() {
    const pre = null /* handled natively by index.html */;
    if (!pre) return;
    const groups = readAllGroupsActualRun();
    if (!groups.length) return;

    // Walk text nodes so .tp-eff-bold styling stays intact
    const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT, null);
    let node;
    let activeGroup = null;
    let fallbackIdx = 0;

    while ((node = walker.nextNode())) {
      const txt = node.nodeValue || "";
      const txtKey = normKey(txt);
      const matched = groups.find((g) => (g.titleKey && txtKey.includes(g.titleKey)) || (g.idKey && txtKey.includes(g.idKey)));
      if (matched) activeGroup = matched;

      if (/Planned\s*hours?\s*[:=\-]/i.test(txt)) {
        const useGrp = activeGroup || groups[fallbackIdx] || null;
        fallbackIdx++;
        if (useGrp && useGrp.val) {
          const next = txt.replace(/(Planned\s*hours?\s*[:=\-]\s*)([^\n\r]+)/i, (_, preStr, oldV) => {
            const unit = oldV.match(/\b(hrs?|hours?|h)\b/i);
            return preStr + useGrp.val + (unit ? " " + unit[1] : "");
          });
          if (next !== txt) node.nodeValue = next;
        }
      }
    }
  }

  const preEl = null /* handled natively by index.html */;
  if (preEl && typeof MutationObserver !== "undefined") {
    let busy = false;
    new MutationObserver(() => {
      if (busy) return;
      busy = true;
      patchPreviewDom();
      setTimeout(() => { busy = false; }, 35);
    }).observe(preEl, { childList: true, characterData: true, subtree: true });
  }

  const origShare = window.shareTPEffReport;
  if (typeof origShare === "function" && !origShare.__v3613Share) {
    const w = function () {
      patchPreviewDom();
      const el = null /* handled natively by index.html */;
      if (el && el.textContent && el.textContent.trim()) {
        const fixed = rewritePlannedInText(el.textContent);
        window.open("https://wa.me/?text=" + encodeURIComponent(fixed), "_blank");
        return;
      }
      return origShare.apply(this, arguments);
    };
    w.__v3613Share = true;
    /* shareTPEffReport handled natively by index.html */
  }

  const origToggle = window.toggleTPEffPreview;
  if (typeof origToggle === "function" && !origToggle.__v3613Toggle) {
    const w = function () {
      const r = origToggle.apply(this, arguments);
      setTimeout(patchPreviewDom, 40);
      setTimeout(patchPreviewDom, 200);
      return r;
    };
    w.__v3613Toggle = true;
    window.toggleTPEffPreview = w;
  }

  /* 2. Per-Counter Production Minute, Planned Time, Efficiency & Stop Time (No Decimals) in Efficiency Box */
  function injectChipStyles() {
    if (document.getElementById("v3613-chip-style")) return;
    const st = document.createElement("style");
    st.id = "v3613-chip-style";
    st.textContent = `
      .v3613-eff-list { display: flex; flex-direction: column; gap: 6px; margin: 0 0 10px; }
      .v3613-eff-item {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 7px 9px; border-radius: 9px;
        background: rgba(14, 165, 233, 0.14); border: 1.2px solid rgba(56, 189, 248, 0.45);
        font-size: 11.5px; font-weight: 800; color: #e0f2fe;
      }
      body[data-theme="arctic"] .v3613-eff-item,
      body[data-theme="champagne"] .v3613-eff-item {
        background: #eaf4ff; border-color: #93c5fd; color: #0f294d;
      }
      .v3613-eff-vals { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
      .v3613-c-min { color: #38bdf8; }
      .v3613-c-plan { color: #c084fc; }
      .v3613-c-eff { color: #34d399; }
      .v3613-c-stop { color: #fbbf24; }
      .v3613-del {
        border: 0; background: rgba(239, 68, 68, 0.25); color: #fca5a5;
        width: 22px; height: 22px; border-radius: 6px; font-weight: 900; cursor: pointer;
      }
    `;
    document.head.appendChild(st);
  }

  const effEntriesByGroup = {};

  function renderGroupChips(gId, host) {
    const arr = effEntriesByGroup[gId] || [];
    host.innerHTML = "";
    arr.forEach((it, idx) => {
      const div = document.createElement("div");
      div.className = "v3613-eff-item";
      div.innerHTML =
        `<div class="v3613-eff-vals">` +
        `<span>#${idx + 1}</span>` +
        `<span class="v3613-c-min">Prod: ${it.prodMin}m</span>` +
        `<span class="v3613-c-plan">Plan: ${it.planMin}m</span>` +
        `<span class="v3613-c-eff">Eff: ${it.eff}%</span>` +
        `<span class="v3613-c-stop">Stop: ${it.stopMin}m</span>` +
        `</div>` +
        `<button type="button" class="v3613-del">×</button>`;
      div.querySelector(".v3613-del").onclick = () => {
        effEntriesByGroup[gId].splice(idx, 1);
        renderGroupChips(gId, host);
      };
      host.appendChild(div);
    });
  }

  function wireEfficiencyBoxes() {
    document.querySelectorAll('[id^="tpActualRunHr_"]').forEach((actEl) => {
      const gId = actEl.id.replace("tpActualRunHr_", "");
      const card = actEl.closest(".tp-product-card, .tp-eff-card, .card, section") || actEl.parentElement?.parentElement;
      if (!card || card.__v3613BoxWired) return;
      card.__v3613BoxWired = true;

      const host = document.createElement("div");
      host.className = "v3613-eff-list";
      const firstRow = card.querySelector(".tp-data-row") || card.firstChild;
      card.insertBefore(host, firstRow);

      function recordCurrentEntry() {
        const planEl = document.getElementById("tpPlannedMin_" + gId);
        const planMin = Math.round(Number(cleanNum(planEl?.textContent || planEl?.value)) || 0);
        const actualHr = Number(cleanNum(actEl.textContent || actEl.value)) || 0;
        const actualMin = actualHr * 60;

        // Read Production Minute input in this card
        const prodInp = Array.from(card.querySelectorAll("input")).find((i) =>
          /prod.*min|minute|time/i.test((i.id || "") + " " + (i.placeholder || "") + " " + (i.closest(".tp-data-row, div")?.textContent || ""))
        );
        const prodMin = Math.round(Number(cleanNum(prodInp?.value)) || actualMin || 0);
        if (prodMin <= 0 && planMin <= 0) return;

        // Read Efficiency % if already shown in card, else compute from actualMin / prodMin
        const effEl = card.querySelector('[id*="Eff" i], [id*="eff" i]');
        let effVal = Number(cleanNum(effEl?.textContent));
        if (!Number.isFinite(effVal) || effVal <= 0) {
          effVal = prodMin > 0 ? (actualMin / prodMin) * 100 : 0;
        }

        // Stop time (no decimals)
        const baseMin = planMin > 0 ? planMin : prodMin;
        const stopMin = Math.max(0, Math.round(baseMin - actualMin));

        if (!effEntriesByGroup[gId]) effEntriesByGroup[gId] = [];
        effEntriesByGroup[gId].push({
          prodMin,
          planMin,
          eff: formatEff(effVal),
          stopMin
        });
        renderGroupChips(gId, host);
      }

      // Trigger on Enter in any input (Counter, Loss, or Production Minute) inside this card
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target && e.target.tagName === "INPUT") {
          setTimeout(recordCurrentEntry, 80);
        }
      }, true);
    });
  }

  function boot() {
    injectChipStyles();
    wireEfficiencyBoxes();
    patchPreviewDom();
  }

  setTimeout(boot, 300);
  setTimeout(boot, 1300);
})();








/* === V36.24 COMPLETE PRECISION FIX === */
(function () {
  "use strict";
  if (window.__v3624Fix) return;
  window.__v3624Fix = true;
  window.__fmtEffV36 = function (pct) {
    const n = Number(pct);
    if (!isFinite(n) || n <= 0) return "0%";
    const t = Math.floor(n * 10 + 1e-9);
    const whole = Math.floor(t / 10);
    const dec = t % 10;
    return dec <= 1 ? (whole + "%") : (whole + "." + dec + "%");
  };


  const LOGIN_KEY = "narSavedCreds_v3623";
  const NOTES_KEY = "narPdfNotes_v3620";
  const PHOTOS_KEY = "narPdfPhotos_v3620";
  const EFF_KEY = "narCShiftEff_v3624";
  const backStack = [];
  let effState = loadMap(EFF_KEY);
  let bypassEnter = false;

  function loadMap(k) { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (_) { return {}; } }
  function saveMap(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (_) {} }
  function num(v) { const m = String(v || "").match(/(\d+(?:\.\d+)?)/); return m ? Number(m[1]) : 0; }
  function parseProdMinSum(str) {
    return String(str || "").split(/[+, ]+/).reduce((a, b) => a + (parseFloat(b) || 0), 0);
  }

  /* Expose combined prodMin to native report generator */
  window.__getV3624ProdMin = function (gId) {
    effState = loadMap(EFF_KEY);
    const pInp = document.getElementById("tpProdMin_" + gId);
    const card = pInp ? pInp.closest(".tp-product-card, .tp-card, .card, section") : null;
    const line = card ? getActiveLineName(card) : "";
    const key = gId + "::" + line;
    const st = effState[key];
    if (st && st.items && st.items.length) {
      return st.items.map((x) => x.planMin).join("+");
    }
    return "";
  };

  /* 1. CSS */
  function injectStyles() {
    if (document.getElementById("v3624-style")) return;
    const st = document.createElement("style");
    st.id = "v3624-style";
    st.textContent =
      "#tpreport .tp-reason-wrap textarea, textarea[id*=reason i], input[id*=reason i], textarea[placeholder*=reason i]{font-size:17px !important;line-height:1.35 !important;min-height:42px !important;}" +
      ".v36-extra-min{display:block;color:#22c55e;font-size:12px;font-weight:800;margin-top:2px;}" +
      ".v3624-btn-pair{display:flex;gap:6px;flex:1 1 auto;align-items:stretch;width:100%;}" +
      ".v3624-next-btn{flex:1 1 auto;}" +
      ".v3624-back-btn{flex:0 0 auto;min-width:56px;padding:8px 10px !important;font-size:12px !important;}" +
      ".v3624-eff-chips{display:flex;flex-direction:column;gap:5px;margin:6px 0 8px;}" +
      ".v3624-chip{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 9px;border-radius:9px;background:rgba(14,165,233,.15);border:1.2px solid rgba(56,189,248,.45);font-size:11.5px;font-weight:800;color:#e0f2fe;}" +
      "body[data-theme=arctic] .v3624-chip,body[data-theme=champagne] .v3624-chip{background:#eaf4ff;border-color:#93c5fd;color:#0f294d;}" +
      ".v3624-vals{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}" +
      ".v3624-del{border:0;background:rgba(239,68,68,.25);color:#fca5a5;width:20px;height:20px;border-radius:6px;font-weight:900;cursor:pointer;padding:0;}" +
      ".v3624-eff-undo{display:none !important;margin-left:auto;border:1px solid rgba(56,189,248,.5);background:rgba(14,165,233,.2);color:#38bdf8;border-radius:7px;padding:2px 8px;font-size:12px;font-weight:800;cursor:pointer;}";
    document.head.appendChild(st);
  }

  /* 2. SignUp Terms Checkbox Guard */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest('button[onclick*="submitEmailSignUp"]');
    if (!btn) return;
    const chk = document.getElementById("signupTermsCheck");
    if (chk && !chk.checked) {
      e.preventDefault();
      e.stopImmediatePropagation();
      alert("Please check the Terms & Conditions box before signing up.");
    }
  }, true);

  /* 3. Stop Time +XX min (Works on #results AND #homeStopTime) */
  function updateStopExtra() {
    const extra = Number(window.__lastExtraStopMin || 0);
    document.querySelectorAll(".v36-extra-min").forEach((x) => x.remove());
    if (extra <= 0) return;

    const addTag = (el) => {
      if (!el) return;
      const tag = document.createElement("span");
      tag.className = "v36-extra-min";
      tag.textContent = "+" + extra + " min";
      el.appendChild(tag);
    };

    const res = document.getElementById("results");
    if (res) {
      const target = Array.from(res.querySelectorAll(".result, .summary-cell, .stat, div")).find((el) =>
        el.children.length <= 3 && /stop/i.test(el.textContent || "")
      );
      addTag(target);
    }
    const homeStop = document.getElementById("homeStopTime");
    if (homeStop) addTag(homeStop.parentElement || homeStop);
  }

  function wrapCalculate() {
    const orig = window.calculate;
    if (typeof orig !== "function" || orig.__v3624Wrapped) return;
    const w = function () {
      const r = orig.apply(this, arguments);
      setTimeout(updateStopExtra, 20);
      return r;
    };
    w.__v3624Wrapped = true;
    window.calculate = w;
  }

  /* 4. Login Save BOTH Email & Password */
  function bindLoginSave() {
    const em = document.getElementById("loginEmail");
    const pw = document.getElementById("loginPassword");
    if (!em || !pw) return;
    const saved = loadMap(LOGIN_KEY);
    if (saved.email && !em.value) { em.value = saved.email; em.dispatchEvent(new Event("input", { bubbles: true })); }
    if (saved.pass && !pw.value) { pw.value = saved.pass; pw.dispatchEvent(new Event("input", { bubbles: true })); }
    if (em.__v3624Bound) return;
    em.__v3624Bound = true;
    const saveBoth = () => saveMap(LOGIN_KEY, { email: em.value.trim(), pass: pw.value });
    em.addEventListener("input", saveBoth);
    pw.addEventListener("input", saveBoth);
    const btn = document.querySelector('#welcomeLoginView button[onclick*="submitEmailLogin"]');
    if (btn) btn.addEventListener("click", saveBoth, true);
  }

  /* 5. Bottom Reset -> Next/Enter + Small Back */
  function setVal(el, val) {
    if (!el || val === undefined || val === null || val === "") return;
    el.value = val;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function getShiftDefaultStop() {
    const sh = document.getElementById("shift") || document.querySelector("select[id*=shift i]");
    const v = String(sh?.value || "").toUpperCase();
    if (v.includes("A")) return "14:00";
    if (v.includes("B")) return "22:00";
    if (v.includes("C")) return "06:00";
    return "";
  }

  function upgradeBottomReset() {
    const actions = Array.from(document.querySelectorAll(".actions")).find((div) =>
      (div.textContent || "").toLowerCase().includes("calculate summary")
    );
    if (!actions || actions.querySelector(".v3624-btn-pair")) return;
    const resetBtn = Array.from(actions.querySelectorAll("button")).find((b) =>
      (b.textContent || "").toLowerCase().includes("reset")
    );
    if (!resetBtn) return;

    const pair = document.createElement("div");
    pair.className = "v3624-btn-pair";
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = resetBtn.className + " v3624-next-btn";
    nextBtn.textContent = "Next / Enter";
    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "secondary v3624-back-btn";
    backBtn.textContent = "Back";

    resetBtn.style.display = "none";
    resetBtn.insertAdjacentElement("afterend", pair);
    pair.appendChild(nextBtn);
    pair.appendChild(backBtn);

    nextBtn.onclick = () => {
      const startEl = document.getElementById("start") || document.getElementById("startTime");
      const stopEl = document.getElementById("stop") || document.getElementById("stopTime");
      const oldCEl = document.getElementById("oldCounter");
      const curCEl = document.getElementById("counter");
      const mStartEl = document.getElementById("machineHrsStart") || document.querySelector("input[id*=machineHrsStart i]");
      const mStopEl = document.getElementById("machineHrsStop") || document.querySelector("input[id*=machineHrsStop i]");

      const snap = {};
      document.querySelectorAll("input, select, textarea").forEach((el) => {
        if (el.id && !["file","button","submit"].includes(el.type)) snap[el.id] = el.type === "checkbox" ? el.checked : el.value;
      });
      backStack.push(snap);

      const prevStop = stopEl?.value || "";
      const prevCounter = curCEl?.value || "";
      const prevMStop = mStopEl?.value || "";
      const defStop = getShiftDefaultStop();

      resetBtn.click();
      setTimeout(() => {
        if (prevStop) setVal(startEl, prevStop);
        if (defStop) setVal(stopEl, defStop);
        if (prevCounter) setVal(oldCEl, prevCounter);
        if (prevMStop) setVal(mStartEl, prevMStop);
      }, 60);
    };

    backBtn.onclick = () => {
      const snap = backStack.pop();
      if (!snap) return;
      Object.keys(snap).forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.type === "checkbox") el.checked = !!snap[id];
        else el.value = snap[id];
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      });
    };
  }

  /* 6. Working PDF Add Note + Photo Modal */
  function openPdfNoteModal(key) {
    document.getElementById("v3624-note-modal")?.remove();
    const notes = loadMap(NOTES_KEY);
    const photos = loadMap(PHOTOS_KEY);
    const curPhotos = Array.isArray(photos[key]) ? photos[key].slice() : [];

    const ov = document.createElement("div");
    ov.id = "v3624-note-modal";
    ov.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,.68);display:flex;align-items:center;justify-content:center;padding:14px;";
    ov.innerHTML =
      '<div style="background:#0f172a;color:#f8fafc;border:1.5px solid #38bdf8;border-radius:14px;max-width:420px;width:100%;padding:14px;font-family:sans-serif">' +
      '<div style="font-size:15px;font-weight:800;margin-bottom:10px;color:#38bdf8">📝 Add Note &amp; Photo</div>' +
      '<div style="display:flex;gap:8px;align-items:flex-start">' +
      '<textarea id="v3624-note-ta" rows="4" placeholder="Write note here..." style="flex:1;padding:10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:15px;resize:vertical"></textarea>' +
      '<button type="button" id="v3624-photo-btn" title="Add Photo" style="width:46px;height:46px;border-radius:10px;border:1.5px solid #38bdf8;background:#1e293b;color:#38bdf8;font-size:20px;cursor:pointer;flex-shrink:0">📷</button>' +
      "</div>" +
      '<div id="v3624-photo-preview" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"></div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">' +
      '<button type="button" id="v3624-cancel" style="padding:8px 14px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#e2e8f0;font-weight:700">Close</button>' +
      '<button type="button" id="v3624-save" style="padding:8px 16px;border-radius:8px;border:0;background:#0284c7;color:#fff;font-weight:800">Save</button>' +
      "</div></div>";
    document.body.appendChild(ov);

    const ta = ov.querySelector("#v3624-note-ta");
    const prevBox = ov.querySelector("#v3624-photo-preview");
    ta.value = notes[key] || "";

    function renderPrevs() {
      prevBox.innerHTML = "";
      curPhotos.forEach((src, i) => {
        const w = document.createElement("div");
        w.style.cssText = "position:relative;width:62px;height:62px;";
        w.innerHTML = '<img src="' + src + '" style="width:62px;height:62px;object-fit:cover;border-radius:8px;border:1px solid #38bdf8">' +
          '<button type="button" style="position:absolute;top:-5px;right:-5px;width:18px;height:18px;border-radius:50%;border:0;background:#ef4444;color:#fff;font-size:11px;font-weight:900;cursor:pointer">×</button>';
        w.querySelector("button").onclick = () => { curPhotos.splice(i, 1); renderPrevs(); };
        prevBox.appendChild(w);
      });
    }
    renderPrevs();

    ov.querySelector("#v3624-photo-btn").onclick = () => {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = "image/*";
      inp.onchange = (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => { curPhotos.push(r.result); renderPrevs(); };
        r.readAsDataURL(f);
      };
      inp.click();
    };

    ov.querySelector("#v3624-cancel").onclick = () => ov.remove();
    ov.querySelector("#v3624-save").onclick = () => {
      notes[key] = ta.value.trim();
      photos[key] = curPhotos;
      saveMap(NOTES_KEY, notes);
      saveMap(PHOTOS_KEY, photos);
      ov.remove();
      if (window.__v3624LastPdf) window.openPdfViewer(window.__v3624LastPdf.title, window.__v3624LastPdf.rawHtml);
    };
  }

  function wrapPdfViewer() {
    const orig = window.openPdfViewer;
    if (typeof orig !== "function" || orig.__v3624Wrapped) return;
    const w = function (title, htmlDoc) {
      const key = String(title || "pdf").trim();
      const notes = loadMap(NOTES_KEY);
      const photos = loadMap(PHOTOS_KEY);
      const noteHtml = notes[key]
        ? '<div style="margin-top:8px;font-size:13px;font-weight:700;white-space:pre-wrap;color:#0f172a">Note: ' + notes[key].replace(/</g, "&lt;") + "</div>"
        : "";
      const photoHtml = (photos[key] || [])
        .map((src) => '<img src="' + src + '" style="width:92px;height:92px;object-fit:cover;border-radius:8px;border:1.5px solid #0284c7;margin:4px">')
        .join("");

      const singleBtnBlock =
        '<div id="v3624-pdf-note-wrap" style="margin:16px 0 8px;padding-top:10px;border-top:1.5px dashed #94a3b8;font-family:sans-serif">' +
        '<button type="button" id="v3624-add-note-btn" style="padding:7px 14px;border-radius:9px;border:1.2px solid #0284c7;background:#e0f2fe;color:#0369a1;font-weight:800;font-size:13px;cursor:pointer">📝 Add Note</button>' +
        noteHtml + '<div style="margin-top:6px">' + photoHtml + "</div></div>";

      let doc = String(htmlDoc || "");
      if (doc.includes("</body>")) doc = doc.replace("</body>", singleBtnBlock + "</body>");
      else doc += singleBtnBlock;

      window.__v3624LastPdf = { title, rawHtml: htmlDoc };
      const frame = orig.call(this, title, doc);

      setTimeout(() => {
        try {
          const f = frame || document.getElementById("tpPdfViewerFrame");
          const d = f?.contentDocument || f?.contentWindow?.document;
          const btn = d?.getElementById("v3624-add-note-btn");
          if (btn) btn.addEventListener("click", () => openPdfNoteModal(key));
        } catch (_) {}
      }, 60);

      return frame;
    };
    w.__v3624Wrapped = true;
    window.openPdfViewer = w;
  }

  /* 7. C-Shift Efficiency: Persisted in localStorage + Clears on Machine Switch + Exact Report Sync */
  function getActiveLineName(card) {
    const m = (card?.textContent || "").match(/c[\s-]*shift\s*efficiency\s*\(([^)]+)\)/i);
    return m ? m[1].trim() : "DEFAULT";
  }

  function getEffKey(gId, card) { return gId + "::" + getActiveLineName(card); }

  function syncEffSummaryBoxes(gId, card) {
    effState = loadMap(EFF_KEY);
    const key = getEffKey(gId, card);
    const st = effState[key];
    const planEl = document.getElementById("tpPlannedMin_" + gId);
    const actEl = document.getElementById("tpActualRunHr_" + gId);
    const effEl =
      document.getElementById("tpEffPct_" + gId) ||
      document.getElementById("tpEff_" + gId) ||
      document.getElementById("tpEfficiency_" + gId) ||
      document.getElementById("tpEffVal_" + gId);

    if (!st || !st.items || !st.items.length) {
      // Clear boxes when switching to a machine with no entries!
      if (planEl) planEl.textContent = "0 min";
      if (actEl) actEl.textContent = "0 hr";
      if (effEl) effEl.textContent = "0%";
      return;
    }

    const totalPlan = st.items.reduce((a, b) => a + b.planMin, 0);
    const totalActHr = st.items.reduce((a, b) => a + b.actualHr, 0);
    const combinedEff = totalPlan > 0 ? window.__fmtEffV36(((totalActHr * 60) / totalPlan) * 100) : "0%";

    if (planEl) planEl.textContent = totalPlan + " min";
    if (actEl) actEl.textContent = totalActHr.toFixed(2) + " hr";
    if (effEl) effEl.textContent = combinedEff;
  }

  function ensureEffHeaderAndHost(gId, card) {
    const effHeader = Array.from(card.querySelectorAll("div, h3, h4, span, b, strong")).find((el) => {
      const txt = (el.textContent || "").toLowerCase();
      return (txt.includes("c-shift efficiency") || txt.includes("c shift efficiency")) && el.children.length <= 3;
    });
    if (!effHeader) return null;

    effHeader.style.display = "flex";
    effHeader.style.alignItems = "center";
    if (!effHeader.querySelector(".v3624-eff-undo")) {
      const uBtn = document.createElement("button");
      uBtn.type = "button";
      uBtn.className = "v3624-eff-undo";
      uBtn.textContent = "↩";
      uBtn.onclick = () => {
        const key = getEffKey(gId, card);
        const st = effState[key];
        if (!st || !st.items.length) return;
        const removed = st.items.pop();
        st.totalActualHr = Math.max(0, st.totalActualHr - removed.actualHr);
        saveMap(EFF_KEY, effState);
        renderEffForCard(gId, card);
        syncEffSummaryBoxes(gId, card);
      };
      effHeader.appendChild(uBtn);
    }

    let host = card.querySelector('.v3624-eff-chips[data-gid="' + gId + '"]');
    if (!host) {
      host = document.createElement("div");
      host.className = "v3624-eff-chips";
      host.setAttribute("data-gid", gId);
      effHeader.insertAdjacentElement("afterend", host);
    }
    return host;
  }

  function renderEffForCard(gId, card) {
    effState = loadMap(EFF_KEY);
    const host = ensureEffHeaderAndHost(gId, card);
    if (!host) return;
    const key = getEffKey(gId, card);
    const list = (effState[key] && effState[key].items) || [];
    host.innerHTML = "";
    list.forEach((it, idx) => {
      const row = document.createElement("div");
      row.className = "v3624-chip";
      row.innerHTML =
        '<div class="v3624-vals">' +
        "<span>#" + (idx + 1) + "</span>" +
        '<span style="color:#c084fc">Plan: ' + it.planMin + "m</span>" +
        '<span style="color:#38bdf8">Actual: ' + it.actualHr.toFixed(2) + " hr</span>" +
        '<span style="color:#fbbf24">Stop: ' + it.stopMin + "m</span>" +
        '<span style="color:#34d399">Eff: ' + it.effText + "</span>" +
        '</div><button type="button" class="v3624-del">×</button>';
      row.querySelector(".v3624-del").onclick = () => {
        const removed = effState[key].items.splice(idx, 1)[0];
        effState[key].totalActualHr = Math.max(0, effState[key].totalActualHr - (removed?.actualHr || 0));
        saveMap(EFF_KEY, effState);
        renderEffForCard(gId, card);
        syncEffSummaryBoxes(gId, card);
      };
      host.appendChild(row);
    });
  }

  function commitEfficiencyEntry(card) {
    effState = loadMap(EFF_KEY);
    const pInp = card.querySelector('input[id^="tpProdMin_"]');
    if (!pInp || !pInp.value.trim()) return;
    const gId = pInp.id.replace("tpProdMin_", "");
    const key = getEffKey(gId, card);
    if (!effState[key]) effState[key] = { items: [], totalActualHr: 0 };

    const planMin = Math.round(parseProdMinSum(pInp.value));
    const actEl = document.getElementById("tpActualRunHr_" + gId);
    const curTotalActHr = num(actEl?.textContent || actEl?.value);
    const deltaActHr = Math.max(0, +(curTotalActHr - effState[key].totalActualHr).toFixed(2));
    const entryActHr = deltaActHr > 0 ? deltaActHr : curTotalActHr;
    effState[key].totalActualHr = curTotalActHr > 0 ? curTotalActHr : (effState[key].totalActualHr + entryActHr);

    const entryActMin = Math.round(entryActHr * 60);
    const stopMin = Math.max(0, Math.round(planMin - entryActMin));
    const effText = planMin > 0 ? window.__fmtEffV36(((entryActHr * 60) / planMin) * 100) : "0%";

    if (planMin > 0 || entryActHr > 0) {
      effState[key].items.push({ planMin, actualHr: entryActHr, stopMin, effText });
      saveMap(EFF_KEY, effState);
      renderEffForCard(gId, card);
    }

    pInp.value = "";
    pInp.dispatchEvent(new Event("input", { bubbles: true }));
    setTimeout(() => syncEffSummaryBoxes(gId, card), 40);
  }

  function restoreAllEffCards() {
    document.querySelectorAll('input[id^="tpProdMin_"]').forEach((pInp) => {
      const card = pInp.closest(".tp-product-card, .tp-card, .card, section");
      if (!card) return;
      const gId = pInp.id.replace("tpProdMin_", "");
      renderEffForCard(gId, card);
      syncEffSummaryBoxes(gId, card);
    });
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const card = btn.closest(".tp-product-card, .tp-card, .card, section");
    if (!card) return;
    const pInp = card.querySelector('input[id^="tpProdMin_"]');
    if (!pInp) return;
    const gId = pInp.id.replace("tpProdMin_", "");
    setTimeout(() => {
      renderEffForCard(gId, card);
      syncEffSummaryBoxes(gId, card);
    }, 90);
  }, true);

  document.addEventListener("keydown", (e) => {
    if (bypassEnter || e.key !== "Enter") return;
    const t = e.target;
    if (!t || (t.tagName !== "INPUT" && t.tagName !== "TEXTAREA")) return;

    const card = t.closest(".tp-product-card, .tp-card, .card, section");
    if (!card) return;

    const inputs = Array.from(card.querySelectorAll("input, textarea")).filter((el) => el.offsetParent !== null && !el.readOnly && !el.disabled);
    const counterInp = inputs.find((i) => i.tagName === "INPUT" && /counter|prod/i.test((i.id || "") + " " + (i.placeholder || "")) && !(i.id || "").startsWith("tpProdMin_"));
    const lossInp = inputs.find((i) => i.tagName === "INPUT" && /loss/i.test((i.id || "") + " " + (i.placeholder || "")));
    const prodMinInp = inputs.find((i) => i.id && i.id.startsWith("tpProdMin_"));
    const reasonInp = inputs.find((i) => i.tagName === "TEXTAREA" || /reason/i.test((i.id || "") + " " + (i.placeholder || "")));

    if (t === counterInp && lossInp) {
      e.preventDefault(); e.stopImmediatePropagation(); lossInp.focus(); return;
    }
    if (t === lossInp) {
      if (prodMinInp) { e.preventDefault(); e.stopImmediatePropagation(); prodMinInp.focus(); return; }
      if (reasonInp) { e.preventDefault(); e.stopImmediatePropagation(); reasonInp.focus(); return; }
    }
    if (t === prodMinInp && reasonInp) {
      e.preventDefault(); e.stopImmediatePropagation(); reasonInp.focus(); return;
    }
    if (t === reasonInp) {
      const _pos = typeof t.selectionStart === "number" ? t.selectionStart : (t.value || "").length;
      if ((t.value || "").slice(0, _pos).trimEnd().endsWith(".")) { return; }
      e.preventDefault(); e.stopImmediatePropagation();
      bypassEnter = true;
      try {
        const trig = lossInp || counterInp;
        if (trig) {
          trig.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
          trig.dispatchEvent(new KeyboardEvent("keypress", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
        }
      } finally {
        bypassEnter = false;
      }
      setTimeout(() => {
        commitEfficiencyEntry(card);
        if (counterInp) { counterInp.scrollIntoView({ behavior: "smooth", block: "center" }); counterInp.focus(); }
      }, 90);
    }
  }, true);

  function boot() {
    injectStyles();
    wrapCalculate();
    bindLoginSave();
    upgradeBottomReset();
    wrapPdfViewer();
    updateStopExtra();
    restoreAllEffCards();
  }
  setTimeout(boot, 300);
  setTimeout(boot, 1300);
})();


/* === V36.26 CLEAN EFF LINE-SWITCH, AVG EFF & RESET FIX === */
(function () {
  "use strict";
  if (window.__v3626Fix) return;
  window.__v3626Fix = true;

  const EFF_KEY = "narCShiftEff_v3624";
  function loadEff() { try { return JSON.parse(localStorage.getItem(EFF_KEY) || "{}") || {}; } catch (_) { return {}; } }
  function saveEff(o) { try { localStorage.setItem(EFF_KEY, JSON.stringify(o)); } catch (_) {} }

  function getActiveLine(card) {
    const m = (card?.textContent || "").match(/c[\s-]*shift\s*efficiency\s*\(([^)]+)\)/i);
    return m ? m[1].trim() : "";
  }

  function syncCardForActiveLine(card) {
    const pInp = card.querySelector('input[id^="tpProdMin_"]');
    if (!pInp) return;
    const gId = pInp.id.replace("tpProdMin_", "");
    const line = getActiveLine(card);
    const key = gId + "::" + line;
    const effState = loadEff();
    const st = effState[key];
    const items = (st && Array.isArray(st.items)) ? st.items : [];

    const planEl = document.getElementById("tpPlannedMin_" + gId);
    const actEl = document.getElementById("tpActualRunHr_" + gId);
    const effEl = document.getElementById("tpEffPct_" + gId);
    const host = card.querySelector('.v3624-eff-chips[data-gid="' + gId + '"]');

    if (!items.length) {
      pInp.value = "";
      if (planEl) planEl.textContent = "0 min";
      if (actEl) actEl.textContent = "0 hr";
      if (effEl) effEl.textContent = "0%";
      if (host) host.innerHTML = "";
      return;
    }

    // Cumulative total Plan, total Actual Hr, and overall Average Efficiency % across ALL entries of this line
    const totalPlan = items.reduce((a, b) => a + (Number(b.planMin) || 0), 0);
    const totalActHr = items.reduce((a, b) => a + (Number(b.actualHr) || 0), 0);
    const avgEff = totalPlan > 0 ? window.__fmtEffV36(((totalActHr * 60) / totalPlan) * 100) : "0%";

    if (planEl) planEl.textContent = totalPlan + " min";
    if (actEl) actEl.textContent = totalActHr.toFixed(2) + " hr";
    if (effEl) effEl.textContent = avgEff;
  }

  // 1. Hook native window.resetTPGroup (the exact X reset button beside machine name)
  function wrapResetTPGroup() {
    const orig = window.resetTPGroup;
    if (typeof orig !== "function" || orig.__v3626Wrapped) return;
    const w = function (gId) {
      const effState = loadEff();
      Object.keys(effState).forEach((k) => {
        if (k.startsWith(gId + "::")) delete effState[k];
      });
      saveEff(effState);
      const res = orig.apply(this, arguments);
      setTimeout(() => {
        const pInp = document.getElementById("tpProdMin_" + gId);
        const card = pInp ? pInp.closest(".tp-product-card, .tp-card, .card, section") : null;
        if (card) syncCardForActiveLine(card);
      }, 60);
      return res;
    };
    w.__v3626Wrapped = true;
    window.resetTPGroup = w;
  }

  // 2. Watch Line Switch (when C Shift Efficiency (Line) changes)
  function watchLineSwitches() {
    document.querySelectorAll('input[id^="tpProdMin_"]').forEach((pInp) => {
      const card = pInp.closest(".tp-product-card, .tp-card, .card, section");
      if (!card || card.__v3626Watched) return;
      card.__v3626Watched = true;
      let lastLine = getActiveLine(card);

      new MutationObserver(() => {
        const curLine = getActiveLine(card);
        if (curLine && curLine !== lastLine) {
          lastLine = curLine;
          syncCardForActiveLine(card);
          setTimeout(() => syncCardForActiveLine(card), 120);
        }
      }).observe(card, { childList: true, subtree: true, characterData: true });
    });
  }

  setTimeout(() => { wrapResetTPGroup(); watchLineSwitches(); }, 400);
  setTimeout(() => { wrapResetTPGroup(); watchLineSwitches(); }, 1500);
})();

/* === V36.27 LIVE CUMULATIVE EFF & STRICT LINE-SWITCH CLEAR === */
(function () {
  "use strict";
  if (window.__v3627Fix) return;
  window.__v3627Fix = true;

  const EFF_KEY = "narCShiftEff_v3624";
  function loadEff() { try { return JSON.parse(localStorage.getItem(EFF_KEY) || "{}") || {}; } catch (_) { return {}; } }
  function num(v) { const m = String(v || "").match(/(\d+(?:\.\d+)?)/); return m ? Number(m[1]) : 0; }
  function parseProdMinSum(str) {
    return String(str || "").split(/[+, ]+/).reduce((a, b) => a + (parseFloat(b) || 0), 0);
  }
  function getActiveLine(card) {
    const m = (card?.textContent || "").match(/c[\s-]*shift\s*efficiency\s*\(([^)]+)\)/i);
    return m ? m[1].trim() : "";
  }

  // 1. Live Efficiency update while typing Counter or Production Minute (prevents 52% doubling)
  function updateLiveCumulativeEff(card) {
    const pInp = card.querySelector('input[id^="tpProdMin_"]');
    if (!pInp) return;
    const gId = pInp.id.replace("tpProdMin_", "");
    const line = getActiveLine(card);
    const key = gId + "::" + line;
    const effState = loadEff();
    const items = (effState[key] && Array.isArray(effState[key].items)) ? effState[key].items : [];

    const prevPlan = items.reduce((a, b) => a + (Number(b.planMin) || 0), 0);
    const curPlan = Math.round(parseProdMinSum(pInp.value));
    const totalPlan = prevPlan + curPlan;

    const planEl = document.getElementById("tpPlannedMin_" + gId);
    const actEl = document.getElementById("tpActualRunHr_" + gId);
    const effEl = document.getElementById("tpEffPct_" + gId);
    const host = card.querySelector('.v3624-eff-chips[data-gid="' + gId + '"]');

    // If no saved items and nothing typed, keep completely cleared
    if (totalPlan <= 0 && !items.length) {
      if (planEl) planEl.textContent = "0 min";
      if (actEl) actEl.textContent = "0 hr";
      if (effEl) effEl.textContent = "0%";
      if (host) host.innerHTML = "";
      return;
    }

    const liveActHr = num(actEl?.textContent || actEl?.value);
    if (planEl) planEl.textContent = totalPlan + " min";
    if (effEl && totalPlan > 0) {
      const pct = ((liveActHr * 60) / totalPlan) * 100;
      effEl.textContent = window.__fmtEffV36 ? window.__fmtEffV36(pct) : (Math.floor(pct * 10) / 10 + "%");
    }
  }

  // Trigger live calculation on any input inside card (Counter / Production Minute)
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!t || t.tagName !== "INPUT") return;
    const card = t.closest(".tp-product-card, .tp-card, .card, section");
    if (!card || !card.querySelector('input[id^="tpProdMin_"]')) return;
    setTimeout(() => updateLiveCumulativeEff(card), 30);
    setTimeout(() => updateLiveCumulativeEff(card), 120);
  }, true);

  // 2. Strict clear/sync on line pill button click (beats native overwrite)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const card = btn.closest(".tp-product-card, .tp-card, .card, section");
    if (!card || !card.querySelector('input[id^="tpProdMin_"]')) return;
    setTimeout(() => updateLiveCumulativeEff(card), 60);
    setTimeout(() => updateLiveCumulativeEff(card), 180);
    setTimeout(() => updateLiveCumulativeEff(card), 320);
  }, true);
})();

/* === V36.28 SINGLE BACK BUTTON (COUNTER + EFF) === */
(function () {
  "use strict";
  if (window.__v3628Fix) return;
  window.__v3628Fix = true;

  const EFF_KEY = "narCShiftEff_v3624";
  function loadEff() { try { return JSON.parse(localStorage.getItem(EFF_KEY) || "{}") || {}; } catch (_) { return {}; } }
  function saveEff(o) { try { localStorage.setItem(EFF_KEY, JSON.stringify(o)); } catch (_) {} }
  function getActiveLine(card) {
    const m = (card?.textContent || "").match(/c[\s-]*shift\s*efficiency\s*\(([^)]+)\)/i);
    return m ? m[1].trim() : "DEFAULT";
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn.classList.contains("v3624-eff-undo")) return;
    const card = btn.closest(".tp-product-card, .tp-card, .card, section");
    if (!card) return;
    const pInp = card.querySelector('input[id^="tpProdMin_"]');
    if (!pInp) return;

    const txt = (btn.textContent || "").trim();
    const meta = ((btn.getAttribute("onclick") || "") + " " + (btn.title || "") + " " + (btn.className || "")).toLowerCase();
    const isOrigBack = meta.includes("undo") || meta.includes("back") || /^[↩↶↺⤶]$/.test(txt);
    if (!isOrigBack) return;

    const gId = pInp.id.replace("tpProdMin_", "");
    const key = gId + "::" + getActiveLine(card);
    const effState = loadEff();
    if (effState[key] && Array.isArray(effState[key].items) && effState[key].items.length) {
      const removed = effState[key].items.pop();
      effState[key].totalActualHr = Math.max(0, (effState[key].totalActualHr || 0) - (removed?.actualHr || 0));
      saveEff(effState);
    }

    // Re-sync chips and boxes after native undo finishes
    setTimeout(() => {
      const fresh = loadEff();
      const items = (fresh[key] && fresh[key].items) || [];
      const host = card.querySelector('.v3624-eff-chips[data-gid="' + gId + '"]');
      if (host) {
        host.innerHTML = "";
        items.forEach((it, idx) => {
          const row = document.createElement("div");
          row.className = "v3624-chip";
          row.innerHTML =
            '<div class="v3624-vals"><span>#' + (idx + 1) + "</span>" +
            '<span style="color:#c084fc">Plan: ' + it.planMin + "m</span>" +
            '<span style="color:#38bdf8">Actual: ' + Number(it.actualHr).toFixed(2) + " hr</span>" +
            '<span style="color:#fbbf24">Stop: ' + it.stopMin + "m</span>" +
            '<span style="color:#34d399">Eff: ' + it.effText + "</span></div>";
          host.appendChild(row);
        });
      }
      const planEl = document.getElementById("tpPlannedMin_" + gId);
      const actEl = document.getElementById("tpActualRunHr_" + gId);
      const effEl = document.getElementById("tpEffPct_" + gId);
      if (!items.length) {
        if (planEl) planEl.textContent = "0 min";
        if (actEl) actEl.textContent = "0 hr";
        if (effEl) effEl.textContent = "0%";
      } else {
        const totalPlan = items.reduce((a, b) => a + (Number(b.planMin) || 0), 0);
        const totalActHr = items.reduce((a, b) => a + (Number(b.actualHr) || 0), 0);
        const pct = totalPlan > 0 ? ((totalActHr * 60) / totalPlan) * 100 : 0;
        if (planEl) planEl.textContent = totalPlan + " min";
        if (actEl) actEl.textContent = totalActHr.toFixed(2) + " hr";
        if (effEl) effEl.textContent = window.__fmtEffV36 ? window.__fmtEffV36(pct) : (Math.floor(pct * 10) / 10 + "%");
      }
    }, 80);
  }, true);
})();


/* === V36.30 GUARANTEED STOP TIME +XX MIN === */
(function () {
  "use strict";
  if (window.__v3630Fix) return;
  window.__v3630Fix = true;

  function num(s) {
    const m = String(s || "").replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
    return m ? Number(m[1]) : 0;
  }

  function applyStopExtra() {
    const res = document.getElementById("results");
    if (!res) return;

    const cells = Array.from(res.querySelectorAll(".summary-cell"));
    let prodMin = 0, packets = 0, cap = 0, stopCell = null;

    cells.forEach((c) => {
      const lbl = (c.querySelector("small")?.textContent || "").trim().toLowerCase();
      const val = c.querySelector("strong")?.textContent || "";
      if (lbl === "production minute") prodMin = num(val);
      else if (lbl === "packet prod") packets = num(val);
      else if (lbl === "capacity") cap = num(val);
      else if (lbl === "total stop time") stopCell = c;
    });

    if (!stopCell) return;
    const strong = stopCell.querySelector("strong");
    if (!strong) return;

    strong.querySelectorAll(".v3630-extra").forEach((el) => el.remove());

    const runMin = cap > 0 ? (packets / cap) : 0;
    const extra = Math.max(0, Math.round(runMin - prodMin));
    if (extra > 0) {
      const sp = document.createElement("span");
      sp.className = "v3630-extra";
      sp.style.cssText = "display:block;color:#22c55e;font-size:11.5px;font-weight:800;line-height:1.2;margin-top:2px;text-align:right;";
      sp.textContent = "+" + extra + " min";
      strong.appendChild(sp);
    }
  }

  function start() {
    const res = document.getElementById("results");
    if (res && !res.__v3630Obs) {
      res.__v3630Obs = true;
      new MutationObserver(() => setTimeout(applyStopExtra, 20)).observe(res, { childList: true, subtree: true });
    }
    applyStopExtra();
  }

  setTimeout(start, 300);
  setTimeout(start, 1200);
})();

/* === V36.31 WELCOME TERMS & CONDITIONS (BN/EN + LEFT CHECKBOX + ADMIN SYNC) === */
(function () {
  "use strict";
  if (window.__v3631Terms) return;
  window.__v3631Terms = true;

  const STORAGE_KEY = "narTermsConfig_v3631";
  const DEFAULT_BN = "১. অ্যাপের ব্যবহার ও শর্তাবলী\nTetraPak Production Analytics অ্যাপটি মূলত ফ্যাক্টরি প্রোডাকশন হিসাব, লস ট্র্যাকিং, ডেইলি রিপোর্ট তৈরি এবং পারফরম্যান্স বিশ্লেষণের জন্য তৈরি করা হয়েছে। এই অ্যাপ ব্যবহার করার মাধ্যমে আপনি নিচের সব শর্তাবলীতে সম্মতি প্রদান করছেন।\n\n২. অ্যাকাউন্ট ও নিরাপত্তা\n• সাইন আপের জন্য বৈধ ও নিজস্ব Gmail ঠিকানা ব্যবহার করতে হবে।\n• আপনার পাসওয়ার্ড ও লগইন তথ্য গোপন রাখার দায়িত্ব সম্পূর্ণ আপনার।\n• অননুমোদিত অ্যাক্সেস, কুপন অপব্যবহার বা সিস্টেম ম্যানিপুলেশনের চেষ্টা করলে অ্যাডমিন যেকোনো সময় অ্যাকাউন্ট স্থগিত বা ব্লক করার অধিকার রাখেন।\n\n৩. প্রোডাকশন ডেটা ও রিপোর্ট\nঅ্যাপের সব ক্যালকুলেশন আপনার দেওয়া ইনপুট ও সেটিংসের ওপর ভিত্তি করে তৈরি হয়। ফ্যাক্টরি অফিশিয়াল রিপোর্ট জমা দেওয়ার আগে সংখ্যাগুলো যাচাই করে নেওয়া আপনার দায়িত্ব।\n\n৪. ফ্রি ও পেইড ফিচার\nঅ্যাডমিন যেকোনো সময় ফিচার লক, ফ্রি লিমিট, ট্রায়াল বা পেইড এক্সেস নীতিমালা হালনাগাদ করতে পারবেন। ইন্টারনেট চালু থাকা অবস্থায় এই পরিবর্তনগুলো তাৎক্ষণিকভাবে কার্যকর হবে।\n\n৫. মেধাস্বত্ব (Copyright)\n© 2026 The NAR Technologies (A Technology Division of The NAR Group). অ্যাপের ডিজাইন, কোড ও ব্র্যান্ডিং অনুমতি ছাড়া কপি বা পুনর্বিতরণ করা নিষিদ্ধ।";
  const DEFAULT_EN = "1. App Usage & Terms\nTetraPak Production Analytics is designed for factory production calculation, loss tracking, daily report generation, and performance analysis. By using this app, you agree to all terms listed below.\n\n2. Account & Security\n• You must use a valid, personal Gmail address to sign up.\n• Keeping your password and login credentials confidential is solely your responsibility.\n• Any attempt at unauthorized access, coupon misuse, or system manipulation may result in immediate account suspension or blocking by the Admin.\n\n3. Production Data & Reports\nAll calculations are generated based on your inputs and settings. You are responsible for verifying all figures before submitting official factory reports.\n\n4. Free & Paid Features\nThe Admin may update feature locks, free limits, trials, or paid access policies at any time. Changes take effect immediately when connected to the internet.\n\n5. Copyright\n© 2026 The NAR Technologies (A Technology Division of The NAR Group). Copying or redistributing the app\'s design, code, or branding without permission is strictly prohibited.";

  function loadTerms() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && (saved.bn || saved.en)) return { bn: saved.bn || DEFAULT_BN, en: saved.en || DEFAULT_EN };
    } catch (_) {}
    for (const k of ["narTermsText", "appTermsText", "nar_terms", "termsText"]) {
      const v = localStorage.getItem(k);
      if (v && v.trim().length > 10) return { bn: v.trim(), en: DEFAULT_EN };
    }
    return { bn: DEFAULT_BN, en: DEFAULT_EN };
  }

  function saveTermsLocal(bn, en) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ bn: bn || DEFAULT_BN, en: en || DEFAULT_EN, updatedAt: Date.now() })); } catch (_) {}
  }

  async function pullTermsFromCloud() {
    try {
      const br = window.NARFirebaseBridge;
      if (br && typeof br.getTerms === "function") {
        const d = await br.getTerms();
        if (d && (d.bn || d.en || d.text)) saveTermsLocal(d.bn || d.text || DEFAULT_BN, d.en || DEFAULT_EN);
      } else if (br && br.db && typeof br.getDoc === "function" && typeof br.doc === "function") {
        const snap = await br.getDoc(br.doc(br.db, "appConfig", "terms"));
        if (snap && snap.exists && snap.exists()) {
          const d = snap.data();
          if (d && (d.bn || d.en || d.text)) saveTermsLocal(d.bn || d.text || DEFAULT_BN, d.en || DEFAULT_EN);
        }
      }
    } catch (_) {}
  }

  const st = document.createElement("style");
  st.textContent = "#v3631TermsModal{position:fixed;inset:0;z-index:250000;background:#071426;color:#e2e8f0;display:none;flex-direction:column;font-family:inherit;}#v3631TermsModal.open{display:flex;}.v3631-tm-hdr{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:#0b1e38;border-bottom:1px solid rgba(56,189,248,0.22);}.v3631-tm-title{font-size:15px;font-weight:800;color:#fff;}.v3631-lang-wrap{display:flex;background:#071426;border:1px solid rgba(56,189,248,0.35);border-radius:999px;overflow:hidden;}.v3631-lang-btn{border:none;background:transparent;color:#94a3b8;font-size:12px;font-weight:800;padding:5px 12px;cursor:pointer;}.v3631-lang-btn.active{background:#0284c7;color:#fff;}.v3631-tm-body{flex:1;overflow-y:auto;padding:16px;font-size:13.5px;line-height:1.7;white-space:pre-wrap;color:#e2e8f0;}.v3631-tm-ftr{display:flex;gap:10px;padding:12px 16px;background:#0b1e38;border-top:1px solid rgba(56,189,248,0.22);}.v3631-tm-back{flex:1;padding:11px;border-radius:10px;border:1px solid rgba(148,163,184,0.45);background:transparent;color:#e2e8f0;font-weight:700;cursor:pointer;}.v3631-tm-agree{flex:1.4;padding:11px;border-radius:10px;border:none;background:linear-gradient(135deg,#0284c7,#10b981);color:#fff;font-weight:800;cursor:pointer;}";
  document.head.appendChild(st);

  let curLang = "bn";
  function ensureModal() {
    let m = document.getElementById("v3631TermsModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "v3631TermsModal";
    m.innerHTML = '<div class="v3631-tm-hdr"><div class="v3631-tm-title" id="v3631TmTitle">Terms & Conditions (শর্তাবলী)</div><div class="v3631-lang-wrap"><button type="button" class="v3631-lang-btn active" data-lang="bn">BN</button><button type="button" class="v3631-lang-btn" data-lang="en">EN</button></div></div><div class="v3631-tm-body" id="v3631TmBody"></div><div class="v3631-tm-ftr"><button type="button" class="v3631-tm-back" id="v3631TmBack">Go Back</button><button type="button" class="v3631-tm-agree" id="v3631TmAgree">Agree & Signup</button></div>';
    document.body.appendChild(m);
    m.querySelectorAll(".v3631-lang-btn").forEach((b) => { b.addEventListener("click", () => { curLang = b.dataset.lang; renderModalText(); }); });
    document.getElementById("v3631TmBack").addEventListener("click", () => m.classList.remove("open"));
    document.getElementById("v3631TmAgree").addEventListener("click", () => { const cb = document.getElementById("signupTermsCheck"); if (cb) cb.checked = true; m.classList.remove("open"); });
    return m;
  }

  function renderModalText() {
    const t = loadTerms();
    const title = document.getElementById("v3631TmTitle");
    const body = document.getElementById("v3631TmBody");
    if (title) title.textContent = curLang === "bn" ? "Terms & Conditions (শর্তাবলী)" : "Terms & Conditions";
    if (body) body.textContent = curLang === "bn" ? t.bn : t.en;
    document.querySelectorAll(".v3631-lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === curLang));
  }

  window.openV3631Terms = function () {
    ensureModal();
    renderModalText();
    document.getElementById("v3631TermsModal").classList.add("open");
  };

  function wrapSignup() {
    const orig = window.submitEmailSignUp;
    if (typeof orig !== "function" || orig.__v3631Wrapped) return;
    const w = function () {
      const cb = document.getElementById("signupTermsCheck");
      if (cb && !cb.checked) {
        alert("সাইন আপ করতে Terms & Conditions বক্সে টিক (✓) দিন।");
        return;
      }
      return orig.apply(this, arguments);
    };
    w.__v3631Wrapped = true;
    window.submitEmailSignUp = w;
  }

  function hookExistingAdminTerms() {
    const admin = document.getElementById("adminPage");
    if (!admin || admin.__v3631TermsHooked) return;
    const ta = Array.from(admin.querySelectorAll("textarea")).find((el) => /term|শর্ত/i.test((el.id || "") + " " + (el.placeholder || "") + " " + (el.previousElementSibling?.textContent || "")));
    if (!ta) return;
    admin.__v3631TermsHooked = true;
    if (!ta.value.trim()) ta.value = loadTerms().bn;
    const saveBtn = ta.closest(".card, div")?.querySelector("button");
    if (saveBtn) saveBtn.addEventListener("click", () => { const val = ta.value.trim(); if (val) saveTermsLocal(val, loadTerms().en); });
  }

  function init() { pullTermsFromCloud(); wrapSignup(); hookExistingAdminTerms(); }
  setTimeout(init, 300);
  setTimeout(init, 1200);
})();


/* === V36.32 GLOBAL SMART KEYBOARD (PRE-TAP + LABEL AWARE) + AUTO-SCROLL === */
(function () {
  "use strict";
  if (window.__v3632Fix) return;
  window.__v3632Fix = true;

  const st = document.createElement("style");
  st.textContent = ".tp-product-card input, .tp-product-card textarea { scroll-margin-top: 95px; scroll-margin-bottom: 160px; }";
  document.head.appendChild(st);

  const SKIP_TYPES = new Set(["checkbox", "radio", "button", "submit", "reset", "file", "hidden", "date", "time", "datetime-local", "month", "week", "color", "range", "email", "password", "url"]);
  const TEXT_RE = /reason|note|name|email|mail|pass|user|coupon|code|search|title|desc|msg|message|term|remark|comment|address|label|formula|brand|company|shift\s*name/i;
  const NUM_RE = /counter|loss|carton|packet|pack|min|minute|hour|hr|speed|cap|capacity|cip|limit|day|days|qty|count|num|number|pct|percent|eff|target|total|empty|full|test|store|reprocess|leakage|damage|price|amount|rate|weight|ml|ltr|prod/i;

  function getLabelText(el) {
    const prev = el.previousElementSibling ? el.previousElementSibling.textContent : "";
    const parent = el.parentElement ? el.parentElement.textContent : "";
    return (prev + " " + (parent.length < 80 ? parent : "")).trim();
  }

  function applyInputMode(el) {
    if (!el || el.tagName !== "INPUT") return;
    const type = (el.getAttribute("type") || "text").toLowerCase();
    if (SKIP_TYPES.has(type)) return;

    const id = el.id || "";
    const ph = el.getAttribute("placeholder") || "";
    const lbl = getLabelText(el);
    const meta = id + " " + (el.name || "") + " " + ph + " " + lbl;

    if (/tpProdMin_/i.test(id)) {
      el.setAttribute("inputmode", "tel");
      return;
    }
    if (TEXT_RE.test(meta)) {
      el.setAttribute("inputmode", "text");
      return;
    }
    if (type === "number" || NUM_RE.test(meta) || /^\s*\d+(\.\d+)?\s*$/.test(ph) || /^\s*\d+(\.\d+)?\s*$/.test(el.value || "")) {
      el.setAttribute("inputmode", "decimal");
      return;
    }
    if (!el.hasAttribute("inputmode")) el.setAttribute("inputmode", "text");
  }

  function scanAll(root) {
    (root || document).querySelectorAll("input").forEach(applyInputMode);
  }

  function scrollFocusedIntoView(el) {
    if (!el || (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA")) return;
    if (!el.closest(".tp-product-card, .tp-card")) return;
    const doScroll = () => {
      try {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (_) {
        el.scrollIntoView(true);
      }
    };
    setTimeout(doScroll, 260);
    setTimeout(doScroll, 520);
  }

  document.addEventListener("pointerdown", (e) => { applyInputMode(e.target); }, true);
  document.addEventListener("touchstart", (e) => { applyInputMode(e.target); }, true);
  document.addEventListener("focusin", (e) => {
    applyInputMode(e.target);
    scrollFocusedIntoView(e.target);
  }, true);

  const obs = new MutationObserver(() => scanAll());
  obs.observe(document.body, { childList: true, subtree: true });

  setTimeout(scanAll, 200);
  setTimeout(scanAll, 1200);
})();

/* === V36.33 LOCK PRODUCT CARD VERTICAL LAYOUT === */
(function () {
  "use strict";
  if (window.__v3633LayoutFix) return;
  window.__v3633LayoutFix = true;
  const st = document.createElement("style");
  st.textContent = ".tp-product-card, .tp-card { flex-direction: column !important; align-items: stretch !important; } .tp-product-card > *, .tp-card > * { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }";
  document.head.appendChild(st);
})();
