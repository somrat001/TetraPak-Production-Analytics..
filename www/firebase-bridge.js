import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  GoogleAuthProvider,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  getRedirectResult,
  sendPasswordResetEmail,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore,
  enableNetwork,
  disableNetwork,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  runTransaction,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

export const ADMIN_EMAIL = "support.nar.tnt@gmail.com";

export const firebaseConfig = {
  apiKey: "AIzaSyDIhBqqGZ3GUQ__KF4bREhyolfdiWEZvQU",
  authDomain: "nar-tetrapak-app.firebaseapp.com",
  projectId: "nar-tetrapak-app",
  storageBucket: "nar-tetrapak-app.firebasestorage.app",
  messagingSenderId: "618454844154",
  appId: "1:618454844154:web:6187042980b6128204bf43"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

const PREMIUM_CACHE_KEY = "nar_premium_status_v1";
const META_CACHE_KEY = "nar_remote_meta_cache";
const USER_DOC_CACHE_KEY = "nar_user_doc_cache_v1";

// ===== ON-DEMAND FIRESTORE CONNECTION MANAGER (0 IDLE CONNECTIONS) =====
let activeOps = 0;
let disconnectTimer = null;
let firestoreConnected = false;

export async function connectFirestore() {
  if (disconnectTimer) {
    clearTimeout(disconnectTimer);
    disconnectTimer = null;
  }
  if (!firestoreConnected) {
    try {
      await enableNetwork(db);
      firestoreConnected = true;
    } catch (_) {}
  }
}

export function scheduleDisconnect(delayMs = 3000) {
  if (disconnectTimer) clearTimeout(disconnectTimer);
  disconnectTimer = setTimeout(async () => {
    if (activeOps > 0) return;
    try {
      await disableNetwork(db);
      firestoreConnected = false;
    } catch (_) {}
  }, delayMs);
}

export async function disconnectFirestoreNow() {
  if (disconnectTimer) {
    clearTimeout(disconnectTimer);
    disconnectTimer = null;
  }
  if (activeOps > 0) return;
  try {
    await disableNetwork(db);
    firestoreConnected = false;
  } catch (_) {}
}

async function withFirestore(fn, disconnectDelayMs = 3000) {
  activeOps++;
  try {
    await connectFirestore();
    return await fn();
  } finally {
    activeOps = Math.max(0, activeOps - 1);
    if (activeOps === 0) {
      scheduleDisconnect(disconnectDelayMs);
    }
  }
}

// Start disconnected by default so Home/Production pages have 0 active connections
disableNetwork(db).catch(() => {});

export function isOnline() {
  return typeof navigator !== "undefined" ? navigator.onLine !== false : true;
}

export function isAdminUser(user) {
  return Boolean(user && user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
}

function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function isCapacitorNative() {
  return Boolean(
    typeof window !== "undefined" &&
      window.Capacitor &&
      typeof window.Capacitor.isNativePlatform === "function" &&
      window.Capacitor.isNativePlatform()
  );
}

function getCachedMeta() {
  try { return JSON.parse(localStorage.getItem(META_CACHE_KEY) || "null") || {}; } catch (_) { return {}; }
}

function getCachedUserDoc() {
  try { return JSON.parse(localStorage.getItem(USER_DOC_CACHE_KEY) || "null") || {}; } catch (_) { return {}; }
}

// Cloud report sync disabled per user preference (local-only reports = 0 writes)
export function resolveUserSyncEnabled() {
  return false;
}

export function isCloudSyncEnabled() {
  return false;
}

function persistAuthSession(user) {
  if (!user) return null;
  let prev = {};
  try { prev = JSON.parse(localStorage.getItem("narSignedInUser_v2") || "{}") || {}; } catch (_) {}
  const adminFlag = isAdminUser(user);
  const userObj = {
    ...prev,
    name: prev.name || user.displayName || (user.email || "").split("@")[0] || "User",
    email: user.email || prev.email || "",
    uid: user.uid || prev.uid || "",
    userId: prev.userId || user.uid || "",
    displayName: user.displayName || prev.displayName || "",
    role: adminFlag ? "Admin" : "User",
    status: "Active",
    isAdmin: adminFlag,
    isAdminVisit: false
  };
  localStorage.setItem("narSignedInUser_v2", JSON.stringify(userObj));
  localStorage.setItem("nar_last_user_email", userObj.email);
  document.documentElement.classList.add("nar-authed");
  document.body.classList.toggle("admin-session", adminFlag);

  const gate = document.getElementById("welcomeGate");
  if (gate) {
    gate.style.display = "none";
    gate.setAttribute("hidden", "");
  }
  const appEl = document.querySelector("main.app");
  if (appEl) {
    appEl.style.display = "block";
    appEl.style.visibility = "visible";
    appEl.style.opacity = "1";
  }
  const navEl = document.querySelector("nav.tp-bottom-nav");
  if (navEl) {
    navEl.style.display = "";
    navEl.style.visibility = "visible";
    navEl.style.opacity = "1";
  }
  return userObj;
}

export async function markDailyActiveOnce(user, forceLoginLog = false) {
  const u = user || auth.currentUser;
  if (!u || !isOnline()) return false;
  const today = todayKey();
  const pingKey = "nar_daily_active_ping_" + u.uid;
  const alreadyToday = localStorage.getItem(pingKey) === today;
  if (alreadyToday && !forceLoginLog) return false;

  return withFirestore(async () => {
    try {
      const email = (u.email || "").trim().toLowerCase();
      const displayName = u.displayName || (email ? email.split("@")[0] : "User");
      await setDoc(
        doc(db, "users", u.uid),
        {
          uid: u.uid,
          email,
          displayName,
          role: isAdminUser(u) ? "Admin" : "User",
          lastActiveDate: today,
          lastActiveMs: Date.now(),
          lastSeenAt: serverTimestamp()
        },
        { merge: true }
      );
      if (email) {
        await setDoc(
          doc(db, "registered_emails", email),
          { email, uid: u.uid, app: "TetraPak Production Analytics", updatedAt: serverTimestamp() },
          { merge: true }
        ).catch(() => {});
      }
      localStorage.setItem(pingKey, today);

      if (forceLoginLog) {
        await setDoc(doc(collection(db, "activity_logs")), {
          action: (isAdminUser(u) ? "Admin Login: " : "User Login: ") + email,
          actorEmail: email,
          createdAtMs: Date.now(),
          createdAt: serverTimestamp()
        });
      }
      return true;
    } catch (_) {
      return false;
    }
  });
}

export async function loginUser(email, password) {
  if (!isOnline()) throw new Error("Login করতে ইন্টারনেট সংযোগ বাধ্যতামূলক।");
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  if (!isAdminUser(cred.user) && !cred.user.emailVerified) {
    await signOut(auth);
    throw new Error("আপনার Gmail এখনো Verify করা হয়নি। Gmail-এর Inbox/Spam চেক করে ভেরিফিকেশন লিংকে ক্লিক করুন।");
  }
  persistAuthSession(cred.user);
  await markDailyActiveOnce(cred.user, true);
  await fetchRemoteMeta().catch(() => null);
  scheduleDisconnect(1500);
  return cred.user;
}

export async function signUpUser(email, password) {
  if (!isOnline()) throw new Error("Sign Up করতে ইন্টারনেট সংযোগ বাধ্যতামূলক।");
  const cleanEmail = email.trim().toLowerCase();
  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  await withFirestore(async () => {
    try {
      await setDoc(
        doc(db, "registered_emails", cleanEmail),
        { email: cleanEmail, uid: cred.user.uid, app: "TetraPak Production Analytics", createdAt: serverTimestamp() },
        { merge: true }
      );
    } catch (_) {}
  });
  await sendEmailVerification(cred.user);
  await signOut(auth);
  return cred.user;
}

export async function loginWithGoogle() {
  throw new Error("Maintenance Work On Going — মেইনটেইন্যান্স এর কাজ চলতেছে।");
}

export async function resetPassword(email) {
  if (!isOnline()) throw new Error("Password reset করতে ইন্টারনেট সংযোগ বাধ্যতামূলক।");
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes("@")) {
    throw new Error("সঠিক রেজিস্টার্ড Gmail ঠিকানা লিখুন।");
  }
  await withFirestore(async () => {
    try {
      const regSnap = await getDoc(doc(db, "registered_emails", cleanEmail));
      if (!regSnap.exists()) {
        throw new Error("এই Gmail দিয়ে TetraPak Production Analytics অ্যাপে কোনো অ্যাকাউন্ট খোলা নেই।");
      }
    } catch (err) {
      if (err && err.message && err.message.includes("TetraPak Production Analytics")) {
        throw err;
      }
    }
  });
  try {
    await sendPasswordResetEmail(auth, cleanEmail);
  } catch (err) {
    const code = err?.code || "";
    if (code === "auth/user-not-found") {
      throw new Error("এই Gmail দিয়ে TetraPak Production Analytics অ্যাপে কোনো অ্যাকাউন্ট খোলা নেই।");
    }
    throw err;
  }
}

export async function changeUserPassword(oldPassword, newPassword) {
  if (!isOnline()) throw new Error("পাসওয়ার্ড পরিবর্তন করতে ইন্টারনেট সংযোগ বাধ্যতামূলক।");
  const user = auth.currentUser;
  if (!user || !user.email) throw new Error("আগে আপনার অ্যাকাউন্টে Login করুন।");
  if (!oldPassword || !newPassword) throw new Error("পুরোনো ও নতুন পাসওয়ার্ড সঠিকভাবে লিখুন।");
  if (String(newPassword).length < 6) throw new Error("নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");

  try {
    const cred = EmailAuthProvider.credential(user.email, oldPassword);
    await reauthenticateWithCredential(user, cred);
    await updatePassword(user, newPassword);
    await pushActivityLog("Password changed by " + user.email);
    return true;
  } catch (err) {
    const code = err?.code || "";
    if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
      throw new Error("বর্তমান (Old) পাসওয়ার্ডটি সঠিক নয়।");
    }
    if (code === "auth/weak-password") {
      throw new Error("নতুন পাসওয়ার্ডটি আরও শক্তিশালী দিন (কমপক্ষে ৬ অক্ষর)।");
    }
    if (code === "auth/requires-recent-login") {
      throw new Error("নিরাপত্তার জন্য একবার Logout করে পুনরায় Login করে চেষ্টা করুন।");
    }
    throw err;
  }
}

export async function logoutUser() {
  if (isCapacitorNative()) {
    try { await window.Capacitor?.Plugins?.FirebaseAuthentication?.signOut(); } catch (_) {}
  }
  if (isOnline()) {
    try { await signOut(auth); } catch (_) {}
  }
  await disconnectFirestoreNow();
  localStorage.removeItem("narSignedInUser_v2");
  localStorage.removeItem(PREMIUM_CACHE_KEY);
  localStorage.removeItem(USER_DOC_CACHE_KEY);
  localStorage.removeItem("narUserFeatureEnts_v1");
  document.documentElement.classList.remove("nar-authed");
  document.body.classList.remove("admin-session");
}

// ===== ON-DEMAND REPLACEMENT FOR OLD REAL-TIME LISTENERS (NO onSnapshot) =====
let metaSubscribers = [];
let startupMetaChecked = false;

export function subscribeRemoteMeta(callback) {
  if (typeof callback === "function") {
    metaSubscribers.push(callback);
    const cached = getCachedMeta();
    if (cached && Object.keys(cached).length) {
      try { callback(cached); } catch (_) {}
    }
  }
  if (!startupMetaChecked && isOnline()) {
    startupMetaChecked = true;
    fetchRemoteMeta()
      .then((data) => {
        if (data) {
          metaSubscribers.forEach((cb) => { try { cb(data); } catch (_) {} });
        }
      })
      .catch(() => {});
  }
  return () => {
    metaSubscribers = metaSubscribers.filter((cb) => cb !== callback);
  };
}

// No continuous background listeners for user/trial/storage
export function subscribeUserAccess(user, callbacks = {}) {
  const cachedDoc = getCachedUserDoc();
  if (cachedDoc && Object.keys(cachedDoc).length && typeof callbacks.onUserDoc === "function") {
    try { callbacks.onUserDoc(cachedDoc); } catch (_) {}
  }
  return () => {};
}

// Re-check admin updates (1 read) when internet comes back online, then disconnect
if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    setTimeout(() => {
      if (!isOnline()) return;
      fetchRemoteMeta()
        .then((data) => {
          if (data) {
            metaSubscribers.forEach((cb) => { try { cb(data); } catch (_) {} });
            window.dispatchEvent(new CustomEvent("nar-meta-updated", { detail: data }));
          }
        })
        .catch(() => {});
    }, 1200);
  });
}

// ===== REPORT SYNC (DISABLED / LOCAL-ONLY) =====
export async function adminSetGlobalSync(enabled) {
  return adminSaveAppConfig({ globalOnlineSync: Boolean(enabled) });
}

export async function adminSetUserSyncMode(uid, mode) {
  if (!isOnline()) throw new Error("ইন্টারনেট সংযোগ ছাড়া সিংক মোড বদলানো যাবে না।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin এটি পরিবর্তন করতে পারবে।");
  const cleanMode = ["default", "online", "offline"].includes(String(mode)) ? String(mode) : "default";
  return withFirestore(async () => {
    await setDoc(
      doc(db, "users", String(uid)),
      { syncMode: cleanMode, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return cleanMode;
  });
}

export async function syncUserReportToCloud() {
  return { synced: false, reason: "local_only_mode" };
}

export async function deleteUserReportFromCloud() {
  return false;
}

export async function adminListUserReports(uid) {
  if (!isOnline()) throw new Error("রিপোর্ট দেখতে ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin ইউজারের রিপোর্ট দেখতে পারবে।");
  if (!uid) return [];
  return withFirestore(async () => {
    try {
      const q = query(collection(db, "users", String(uid), "reports"), orderBy("syncedAtMs", "desc"), limit(100));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (_) {
      const snap = await getDocs(collection(db, "users", String(uid), "reports"));
      return snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => Number(b.syncedAtMs || 0) - Number(a.syncedAtMs || 0));
    }
  });
}

// ===== LIVE LEGAL DOCS =====
export async function adminSaveLegalContent({ termsBn, termsEn, privacyBn, privacyEn }) {
  return adminSaveAppConfig({
    legal: {
      termsBn: String(termsBn || ""),
      termsEn: String(termsEn || ""),
      privacyBn: String(privacyBn || ""),
      privacyEn: String(privacyEn || ""),
      updatedAtMs: Date.now()
    }
  });
}

// ===== SUPPORT COMPLAINTS =====
export async function submitSupportComplaintToCloud(complaintObj) {
  const u = auth.currentUser;
  if (!u || !isOnline()) return false;
  return withFirestore(async () => {
    try {
      const cid = "cmp_" + Date.now();
      await setDoc(doc(db, "support_complaints", cid), {
        id: cid,
        uid: u.uid,
        email: (u.email || "").toLowerCase(),
        name: String(complaintObj?.name || u.displayName || "User"),
        userId: String(complaintObj?.userId || u.uid || ""),
        message: String(complaintObj?.message || ""),
        photo: String(complaintObj?.photo || "").slice(0, 650000),
        time: complaintObj?.time || new Date().toLocaleString(),
        status: "New",
        createdAtMs: Date.now(),
        createdAt: serverTimestamp()
      });
      return true;
    } catch (_) {
      return false;
    }
  });
}

export async function adminListSupportComplaints() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  return withFirestore(async () => {
    try {
      const snap = await getDocs(collection(db, "support_complaints"));
      return snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0));
    } catch (_) {
      return [];
    }
  });
}

export async function adminUpdateSupportComplaint(id, status) {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return false;
  return withFirestore(async () => {
    await updateDoc(doc(db, "support_complaints", String(id)), { status: String(status || "Resolved"), updatedAt: serverTimestamp() });
    return true;
  });
}

export async function adminDeleteSupportComplaint(id) {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return false;
  return withFirestore(async () => {
    await deleteDoc(doc(db, "support_complaints", String(id)));
    return true;
  });
}

// ===== ADMIN FULL CLOUD HYDRATION (ONLY ON EXPLICIT REFRESH) =====
export async function adminHydrateAllData() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return null;
  return withFirestore(async () => {
    const [meta, priv, users, coupons, trials, storages, logs, complaints] = await Promise.all([
      fetchRemoteMeta().catch(() => null),
      adminGetPrivateSettings().catch(() => null),
      adminListUsers().catch(() => []),
      adminListCoupons().catch(() => []),
      adminListTrials().catch(() => []),
      adminListStorages().catch(() => []),
      adminListActivityLogs().catch(() => []),
      adminListSupportComplaints().catch(() => [])
    ]);
    return { meta, priv, users, coupons, trials, storages, logs, complaints };
  }, 4000);
}

// ===== COUPONS =====
export async function adminSaveCoupon(code, opts = {}) {
  if (!isOnline()) throw new Error("ইন্টারনেট সংযোগ ছাড়া কুপন তৈরি হবে না। নেট চালু করুন।");
  const user = auth.currentUser;
  if (!isAdminUser(user)) throw new Error("শুধুমাত্র Admin কুপন তৈরি করতে পারবে।");

  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  if (cleanCode.length < 4) throw new Error("কুপন কোড কমপক্ষে ৪ অক্ষরের হতে হবে।");

  return withFirestore(async () => {
    const isUnlimited = Boolean(opts.unlimitedDays || opts.unlimited);
    const validDays = isUnlimited ? 0 : Math.max(1, parseInt(opts.days, 10) || 30);
    const ref = doc(db, "coupons", cleanCode);
    const existing = await getDoc(ref);
    if (existing.exists()) throw new Error("এই কুপন কোডটি আগে থেকেই তৈরি করা আছে!");

    const payload = {
      code: cleanCode,
      days: validDays,
      unlimited: isUnlimited,
      unlimitedDays: isUnlimited,
      unlimitedFeatures: Boolean(opts.unlimitedFeatures),
      features: Array.isArray(opts.features) ? opts.features : [],
      storageMB: Number(opts.storageMB) > 0 ? Math.floor(Number(opts.storageMB)) : 0,
      maxUses: 1,
      status: "active",
      used: false,
      usedBy: null,
      usedByEmail: null,
      usedAt: null,
      grantedUntilMs: null,
      createdBy: user.email,
      createdAtMs: Date.now(),
      createdAt: serverTimestamp()
    };
    await setDoc(ref, payload);
    return payload;
  });
}

export async function adminListCoupons() {
  if (!isOnline()) throw new Error("কুপন লিস্ট দেখতে ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin কুপন লিস্ট দেখতে পারবে।");
  return withFirestore(async () => {
    const snap = await getDocs(collection(db, "coupons"));
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0));
  });
}

export async function adminSetCouponStatus(code, status) {
  if (!isOnline()) throw new Error("ইন্টারনেট সংযোগ ছাড়া কুপন স্ট্যাটাস বদলানো যাবে না।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin কুপন স্ট্যাটাস বদলাতে পারবে।");

  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  const cleanStatus = ["active", "blocked", "expired"].includes(status) ? status : "active";

  return withFirestore(async () => {
    const cRef = doc(db, "coupons", cleanCode);
    const cSnap = await getDoc(cRef);
    if (!cSnap.exists()) throw new Error("কুপনটি পাওয়া যায়নি।");
    const cData = cSnap.data();

    await updateDoc(cRef, { status: cleanStatus, updatedAt: serverTimestamp() });

    if (cData.usedBy) {
      const uRef = doc(db, "users", cData.usedBy);
      if (cleanStatus === "blocked" || cleanStatus === "expired") {
        await setDoc(
          uRef,
          {
            isPremium: false,
            premiumUnlimited: false,
            unlimitedDays: false,
            unlimitedFeatures: false,
            premiumUntil: 0,
            features: [],
            couponRevokedReason: cleanStatus,
            updatedAt: serverTimestamp()
          },
          { merge: true }
        );
      } else if (cleanStatus === "active") {
        const isUnl = Boolean(cData.unlimitedDays || cData.unlimited);
        const restoreUntil = isUnl
          ? null
          : (cData.grantedUntilMs && Number(cData.grantedUntilMs) > Date.now()
              ? Number(cData.grantedUntilMs)
              : Date.now() + Math.max(1, Number(cData.days || 30)) * 86400000);
        await setDoc(
          uRef,
          {
            isPremium: true,
            premiumUnlimited: isUnl,
            unlimitedDays: isUnl,
            unlimitedFeatures: Boolean(cData.unlimitedFeatures),
            premiumUntil: restoreUntil,
            features: Array.isArray(cData.features) ? cData.features : [],
            couponRevokedReason: null,
            updatedAt: serverTimestamp()
          },
          { merge: true }
        );
      }
    }
    return cleanStatus;
  });
}

export async function adminDeleteCoupon(code) {
  if (!isOnline()) throw new Error("ইন্টারনেট সংযোগ ছাড়া কুপন ডিলিট করা যাবে না।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin কুপন ডিলিট করতে পারবে।");
  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  return withFirestore(async () => {
    await deleteDoc(doc(db, "coupons", cleanCode));
    return true;
  });
}

export async function redeemCoupon(code) {
  if (!isOnline()) throw new Error("কুপন রিডিম করতে ইন্টারনেট সংযোগ বাধ্যতামূলক। অফলাইনে রিডিম হবে না।");
  const user = auth.currentUser;
  if (!user) throw new Error("আগে Firebase অ্যাকাউন্টে Login করুন।");
  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!cleanCode) throw new Error("সঠিক কুপন কোড লিখুন।");

  return withFirestore(async () => {
    const couponRef = doc(db, "coupons", cleanCode);
    const userRef = doc(db, "users", user.uid);

    const result = await runTransaction(db, async (tx) => {
      const cSnap = await tx.get(couponRef);
      if (!cSnap.exists()) throw new Error("এই Coupon কোডটি সঠিক নয়।");
      const cData = cSnap.data();
      const st = cData.status || "active";
      if (st === "blocked") throw new Error("এই Coupon কোডটি Admin দ্বারা Block করা হয়েছে।");
      if (st === "expired") throw new Error("এই Coupon কোডটির মেয়াদ শেষ (Expired)।");
      if (cData.used === true) throw new Error("এই Coupon কোডটি আগেই ব্যবহার করা হয়েছে।");

      const uSnap = await tx.get(userRef);
      const uData = uSnap.exists() ? uSnap.data() : {};
      const now = Date.now();
      const isUnlimited = Boolean(uData.premiumUnlimited || cData.unlimitedDays || cData.unlimited);
      const addDays = Math.max(0, parseInt(cData.days, 10) || 0);
      let premiumUntil = null;
      if (!isUnlimited) {
        const baseTime = uData.premiumUntil && uData.premiumUntil > now ? uData.premiumUntil : now;
        premiumUntil = baseTime + (addDays > 0 ? addDays : 30) * 86400000;
      }

      const mergedFeats = Array.from(new Set([...(uData.features || []), ...(cData.features || [])]));
      const addedStorage = Number(cData.storageMB || 0);

      tx.update(couponRef, {
        used: true,
        status: "active",
        usedBy: user.uid,
        usedByEmail: user.email || "",
        usedAt: serverTimestamp(),
        grantedUntilMs: premiumUntil
      });
      tx.set(
        userRef,
        {
          email: (user.email || "").toLowerCase(),
          isPremium: true,
          premiumUnlimited: isUnlimited,
          unlimitedDays: isUnlimited,
          unlimitedFeatures: Boolean(uData.unlimitedFeatures || cData.unlimitedFeatures),
          premiumUntil,
          features: mergedFeats,
          storageMB: Number(uData.storageMB || 0) + addedStorage,
          lastCoupon: cleanCode,
          couponRevokedReason: null,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );

      return {
        ok: true,
        code: cleanCode,
        unlimited: isUnlimited,
        unlimitedDays: isUnlimited,
        unlimitedFeatures: Boolean(cData.unlimitedFeatures),
        days: isUnlimited ? 0 : addDays > 0 ? addDays : 30,
        premiumUntil,
        features: mergedFeats,
        storageMB: addedStorage
      };
    });

    localStorage.setItem(PREMIUM_CACHE_KEY, JSON.stringify({ uid: user.uid, isPremium: true, ...result }));
    await pushActivityLog("Coupon redeemed: " + cleanCode + " by " + (user.email || ""));
    return result;
  }, 1500);
}

// ===== TRIAL & STORAGE BY GMAIL =====
export async function adminGrantTrialByGmail(email, days) {
  if (!isOnline()) throw new Error("ইন্টারনেট সংযোগ ছাড়া Trial সেভ হবে না।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin ট্রায়াল দিতে পারবে।");
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail.includes("@")) throw new Error("সঠিক Gmail লিখুন।");
  const d = Math.max(1, parseInt(days, 10) || 7);

  return withFirestore(async () => {
    const tRef = doc(db, "trials", cleanEmail);
    const prevSnap = await getDoc(tRef);
    const prevExp = prevSnap.exists() ? Number(prevSnap.data().expiresAtMs || 0) : 0;
    const expiresAtMs = Math.max(Date.now(), prevExp) + d * 86400000;
    await setDoc(tRef, {
      email: cleanEmail,
      gmail: cleanEmail,
      days: d,
      expiresAtMs,
      expiresAt: new Date(expiresAtMs).toISOString(),
      grantedBy: auth.currentUser.email,
      updatedAt: serverTimestamp()
    });
    return { email: cleanEmail, gmail: cleanEmail, days: d, expiresAtMs, expiresAt: new Date(expiresAtMs).toISOString() };
  });
}

export async function adminListTrials() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  return withFirestore(async () => {
    try {
      const snap = await getDocs(collection(db, "trials"));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (_) { return []; }
  });
}

export async function getActiveTrialForUser(user) {
  const u = user || auth.currentUser;
  if (!u || !u.email || !isOnline()) return null;
  return withFirestore(async () => {
    try {
      const snap = await getDoc(doc(db, "trials", u.email.trim().toLowerCase()));
      if (!snap.exists()) return null;
      const t = snap.data();
      if (Number(t.expiresAtMs || 0) > Date.now()) return t;
    } catch (_) {}
    return null;
  });
}

export async function adminSetStorageByGmail(email, storageMB) {
  if (!isOnline()) throw new Error("ইন্টারনেট সংযোগ ছাড়া Storage সেভ হবে না।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin Storage সেট করতে পারবে।");
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail.includes("@")) throw new Error("সঠিক Gmail লিখুন।");
  const mb = Math.max(0, parseInt(storageMB, 10) || 0);

  return withFirestore(async () => {
    await setDoc(
      doc(db, "storages", cleanEmail),
      { email: cleanEmail, gmail: cleanEmail, storageMB: mb, updatedBy: auth.currentUser.email, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return { email: cleanEmail, gmail: cleanEmail, storageMB: mb };
  });
}

export async function adminListStorages() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  return withFirestore(async () => {
    try {
      const snap = await getDocs(collection(db, "storages"));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (_) { return []; }
  });
}

export async function getStorageByGmail(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail || !isOnline()) return null;
  return withFirestore(async () => {
    try {
      const snap = await getDoc(doc(db, "storages", cleanEmail));
      return snap.exists() ? snap.data() : null;
    } catch (_) { return null; }
  });
}

// ===== ADMIN PRIVATE SETTINGS & BACKUP =====
export async function adminSavePrivateSettings(patch) {
  if (!isOnline()) throw new Error("ইন্টারনেট সংযোগ ছাড়া সেভ হবে না।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin এটি সেভ করতে পারবে।");
  return withFirestore(async () => {
    await setDoc(
      doc(db, "admin_private", "settings"),
      { ...(patch || {}), updatedAt: serverTimestamp(), updatedBy: auth.currentUser.email },
      { merge: true }
    );
    return true;
  });
}

export async function adminGetPrivateSettings() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return null;
  return withFirestore(async () => {
    try {
      const snap = await getDoc(doc(db, "admin_private", "settings"));
      return snap.exists() ? snap.data() : null;
    } catch (_) { return null; }
  });
}

export async function adminUploadCloudBackup(backupData) {
  if (!isOnline()) throw new Error("ব্যাকআপ আপলোড করতে ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin Cloud Backup করতে পারবে।");
  const jsonStr = JSON.stringify(backupData || {});
  if (jsonStr.length > 900000) {
    throw new Error("ব্যাকআপ সাইজ ১ MB-এর কাছাকাছি বা বেশি। অনুগ্রহ করে লোকাল Download Backup ব্যবহার করুন।");
  }
  return withFirestore(async () => {
    await setDoc(doc(db, "admin_backups", "latest"), {
      payloadJson: jsonStr,
      sizeBytes: jsonStr.length,
      savedBy: auth.currentUser.email,
      savedAtMs: Date.now(),
      savedAt: serverTimestamp()
    });
    return { sizeBytes: jsonStr.length, savedAtMs: Date.now() };
  });
}

export async function adminRestoreCloudBackup() {
  if (!isOnline()) throw new Error("ব্যাকআপ রিস্টোর করতে ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin Cloud Restore করতে পারবে।");
  return withFirestore(async () => {
    const snap = await getDoc(doc(db, "admin_backups", "latest"));
    if (!snap.exists()) throw new Error("Firebase Cloud-এ এখনো কোনো ব্যাকআপ নেই।");
    const d = snap.data();
    return { data: JSON.parse(d.payloadJson || "{}"), savedAtMs: d.savedAtMs || 0, sizeBytes: d.sizeBytes || 0 };
  });
}

// ===== USERS, CONFIG & ACTIVITY LOGS =====
export async function adminListUsers() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  return withFirestore(async () => {
    try {
      const snap = await getDocs(collection(db, "users"));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (_) { return []; }
  });
}

export async function adminSaveAppConfig(patch) {
  if (!isOnline()) throw new Error("ইন্টারনেট সংযোগ ছাড়া আপডেট সেভ হবে না।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin সেটিং সেভ করতে পারবে।");
  return withFirestore(async () => {
    await setDoc(
      doc(db, "app_meta", "config"),
      { ...(patch || {}), updatedAt: serverTimestamp(), updatedBy: auth.currentUser.email },
      { merge: true }
    );
    return true;
  });
}

export async function fetchRemoteMeta() {
  if (!isOnline()) {
    try { return JSON.parse(localStorage.getItem(META_CACHE_KEY) || "null"); } catch (_) { return null; }
  }
  return withFirestore(async () => {
    const snap = await getDoc(doc(db, "app_meta", "config"));
    if (!snap.exists()) return null;
    const payload = snap.data();
    localStorage.setItem(META_CACHE_KEY, JSON.stringify(payload));
    return payload;
  }, 1500);
}

export async function pushActivityLog(action) {
  const u = auth.currentUser;
  if (!u || !isOnline()) return;
  return withFirestore(async () => {
    try {
      await setDoc(doc(collection(db, "activity_logs")), {
        action: String(action || ""),
        actorEmail: (u.email || "").toLowerCase(),
        createdAtMs: Date.now(),
        createdAt: serverTimestamp()
      });
    } catch (_) {}
  });
}

export async function adminListActivityLogs() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  return withFirestore(async () => {
    try {
      const q = query(collection(db, "activity_logs"), orderBy("createdAtMs", "desc"), limit(50));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (_) {
      try {
        const snap = await getDocs(collection(db, "activity_logs"));
        return snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0))
          .slice(0, 50);
      } catch (__) { return []; }
    }
  });
}

export async function getPremiumStatus(forceRemote = false) {
  const user = auth.currentUser;
  if (user && isAdminUser(user)) {
    return { isPremium: true, unlimited: true, unlimitedDays: true, unlimitedFeatures: true, daysLeft: Infinity, features: [], storageMB: 0 };
  }
  // Use local cache by default to avoid background reads; only hit Firestore if forceRemote === true
  if (!user || !isOnline() || !forceRemote) {
    try {
      const c = JSON.parse(localStorage.getItem(PREMIUM_CACHE_KEY) || "null");
      if (c && (!user || c.uid === user.uid)) return c;
    } catch (_) {}
    if (!user || !isOnline()) {
      return { isPremium: false, unlimited: false, unlimitedDays: false, daysLeft: 0, features: [], storageMB: 0 };
    }
  }

  return withFirestore(async () => {
    const uSnap = await getDoc(doc(db, "users", user.uid));
    const d = uSnap.exists() ? uSnap.data() : {};
    try { localStorage.setItem(USER_DOC_CACHE_KEY, JSON.stringify(d)); } catch (_) {}
    const trial = await getActiveTrialForUser(user);
    const now = Date.now();

    const isRevoked = Boolean(d.couponRevokedReason === "blocked" || d.couponRevokedReason === "expired");
    const hasPaidUntil = !isRevoked && d.premiumUntil && Number(d.premiumUntil) > now;
    const hasUnl = !isRevoked && Boolean(d.premiumUnlimited || d.unlimitedDays);
    const hasTrial = Boolean(trial && Number(trial.expiresAtMs) > now);

    if (hasUnl || hasPaidUntil || hasTrial) {
      const maxExp = Math.max(hasPaidUntil ? Number(d.premiumUntil || 0) : 0, hasTrial ? Number(trial?.expiresAtMs || 0) : 0);
      const status = {
        uid: user.uid,
        isPremium: true,
        unlimited: hasUnl,
        unlimitedDays: hasUnl,
        unlimitedFeatures: Boolean(d.unlimitedFeatures && !isRevoked),
        premiumUntil: hasUnl ? null : maxExp,
        daysLeft: hasUnl ? Infinity : Math.ceil((maxExp - now) / 86400000),
        features: (hasUnl || hasPaidUntil) ? (Array.isArray(d.features) ? d.features : []) : [],
        storageMB: Number(d.storageMB || 0),
        trial: trial || null
      };
      localStorage.setItem(PREMIUM_CACHE_KEY, JSON.stringify(status));
      return status;
    }

    localStorage.removeItem(PREMIUM_CACHE_KEY);
    return { isPremium: false, unlimited: false, unlimitedDays: false, daysLeft: 0, features: [], storageMB: 0, revoked: isRevoked, trial: null };
  }, 1500);
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, (user) => {
    callback({ user, isAdmin: isAdminUser(user), online: isOnline() });
  });
}

const bridgeApi = {
  ready: true,
  app,
  ADMIN_EMAIL,
  auth,
  db,
  connectFirestore,
  disconnectFirestoreNow,
  scheduleDisconnect,
  isOnline,
  isAdminUser,
  resolveUserSyncEnabled,
  isCloudSyncEnabled,
  markDailyActiveOnce,
  loginUser,
  signUpUser,
  loginWithGoogle,
  resetPassword,
  changeUserPassword,
  logoutUser,
  subscribeRemoteMeta,
  subscribeUserAccess,
  adminSetGlobalSync,
  adminSetUserSyncMode,
  syncUserReportToCloud,
  deleteUserReportFromCloud,
  adminListUserReports,
  adminSaveLegalContent,
  submitSupportComplaintToCloud,
  adminListSupportComplaints,
  adminUpdateSupportComplaint,
  adminDeleteSupportComplaint,
  adminHydrateAllData,
  redeemCoupon,
  getPremiumStatus,
  fetchRemoteMeta,
  adminSaveCoupon,
  adminListCoupons,
  adminSetCouponStatus,
  adminDeleteCoupon,
  adminGrantTrialByGmail,
  adminListTrials,
  adminSetStorageByGmail,
  adminListStorages,
  getStorageByGmail,
  adminSavePrivateSettings,
  adminGetPrivateSettings,
  adminUploadCloudBackup,
  adminRestoreCloudBackup,
  adminListUsers,
  adminSaveAppConfig,
  pushActivityLog,
  adminListActivityLogs,
  watchAuth
};

if (typeof window !== "undefined") {
  window.NARFirebaseBridge = bridgeApi;
  window.firebaseBridgeReady = true;
  window.dispatchEvent(new CustomEvent("nar-firebase-ready", { detail: bridgeApi }));
}

getRedirectResult(auth)
  .then((cred) => {
    if (cred && cred.user) {
      persistAuthSession(cred.user);
      markDailyActiveOnce(cred.user, true);
    }
  })
  .catch(() => {});
