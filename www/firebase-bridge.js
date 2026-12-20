import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  sendPasswordResetEmail,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore,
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

export function isOnline() {
  return typeof navigator !== "undefined" ? navigator.onLine : true;
}

export function isAdminUser(user) {
  return Boolean(user && user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
}

function isCapacitorNative() {
  return Boolean(
    typeof window !== "undefined" &&
      window.Capacitor &&
      typeof window.Capacitor.isNativePlatform === "function" &&
      window.Capacitor.isNativePlatform()
  );
}

function persistAuthSession(user) {
  if (!user) return null;
  const userObj = {
    email: user.email || "",
    uid: user.uid || "",
    displayName: user.displayName || "",
    status: "Active",
    isAdmin: isAdminUser(user)
  };
  localStorage.setItem("narSignedInUser_v2", JSON.stringify(userObj));
  localStorage.setItem("nar_last_user_email", user.email || "");
  document.documentElement.classList.add("nar-authed");
  if (userObj.isAdmin) document.body.classList.add("admin-session");
  else document.body.classList.remove("admin-session");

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

async function syncUserProfileDoc(user) {
  if (!user || !isOnline()) return;
  try {
    const email = (user.email || "").toLowerCase();
    const displayName =
      user.displayName ||
      localStorage.getItem("narUserName_v2") ||
      (email ? email.split("@")[0] : "User");
    await setDoc(
      doc(db, "users", user.uid),
      {
        uid: user.uid,
        email,
        displayName,
        role: isAdminUser(user) ? "Admin" : "User",
        lastSeenAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch (_) {}
}

export async function loginUser(email, password) {
  if (!isOnline()) throw new Error("Login করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  if (!isAdminUser(cred.user) && !cred.user.emailVerified) {
    await signOut(auth);
    throw new Error("আপনার Gmail এখনো Verify করা হয়নি। Gmail-এর Inbox/Spam চেক করে ভেরিফিকেশন লিংকে ক্লিক করুন।");
  }
  persistAuthSession(cred.user);
  await syncUserProfileDoc(cred.user);
  return cred.user;
}

export async function signUpUser(email, password) {
  if (!isOnline()) throw new Error("Sign up করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await sendEmailVerification(cred.user);
  await signOut(auth);
  return cred.user;
}

export async function loginWithGoogle() {
  if (!isOnline()) throw new Error("Google Sign-In করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  if (isCapacitorNative()) {
    const nativeAuth = window.Capacitor?.Plugins?.FirebaseAuthentication;
    if (!nativeAuth || typeof nativeAuth.signInWithGoogle !== "function") {
      throw new Error("Native Google Auth plugin লোড হয়নি। নতুন APK বিল্ড করুন।");
    }
    const result = await nativeAuth.signInWithGoogle();
    const idToken = result?.credential?.idToken;
    if (idToken) {
      const credential = GoogleAuthProvider.credential(idToken);
      const cred = await signInWithCredential(auth, credential);
      persistAuthSession(cred.user);
      await syncUserProfileDoc(cred.user);
      return cred.user;
    }
    throw new Error("Google অ্যাকাউন্ট পাওয়া যায়নি।");
  }
  try {
    const cred = await signInWithPopup(auth, googleProvider);
    persistAuthSession(cred.user);
    await syncUserProfileDoc(cred.user);
    return cred.user;
  } catch (err) {
    const code = (err && err.code) || "";
    if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
      await signInWithRedirect(auth, googleProvider);
      return null;
    }
    throw err;
  }
}

export async function resetPassword(email) {
  if (!isOnline()) throw new Error("Password reset করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  await sendPasswordResetEmail(auth, email.trim());
}

export async function logoutUser() {
  if (isCapacitorNative()) {
    try { await window.Capacitor?.Plugins?.FirebaseAuthentication?.signOut(); } catch (_) {}
  }
  if (isOnline()) await signOut(auth);
  localStorage.removeItem("narSignedInUser_v2");
  localStorage.removeItem(PREMIUM_CACHE_KEY);
  document.documentElement.classList.remove("nar-authed");
  document.body.classList.remove("admin-session");
}

// ===== COUPONS (SINGLE-USE + ACTIVE / BLOCKED / EXPIRED) =====
export async function adminSaveCoupon(code, opts = {}) {
  if (!isOnline()) throw new Error("কুপন তৈরি করতে ইন্টারনেট চালু রাখুন।");
  const user = auth.currentUser;
  if (!isAdminUser(user)) throw new Error("শুধুমাত্র Admin কুপন তৈরি করতে পারবে।");

  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  if (cleanCode.length < 4) throw new Error("কুপন কোড কমপক্ষে ৪ অক্ষরের হতে হবে।");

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
    createdBy: user.email,
    createdAt: serverTimestamp()
  };
  await setDoc(ref, payload);
  return payload;
}

export async function adminListCoupons() {
  if (!isOnline()) throw new Error("কুপন লিস্ট দেখতে ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin কুপন লিস্ট দেখতে পারবে।");
  const q = query(collection(db, "coupons"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function adminSetCouponStatus(code, status) {
  if (!isOnline()) throw new Error("ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin কুপন স্ট্যাটাস বদলাতে পারবে।");
  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  const cleanStatus = ["active", "blocked", "expired"].includes(status) ? status : "active";
  await updateDoc(doc(db, "coupons", cleanCode), {
    status: cleanStatus,
    updatedAt: serverTimestamp()
  });
  return cleanStatus;
}

export async function adminDeleteCoupon(code) {
  if (!isOnline()) throw new Error("ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin কুপন ডিলিট করতে পারবে।");
  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  await deleteDoc(doc(db, "coupons", cleanCode));
  return true;
}

export async function redeemCoupon(code) {
  if (!isOnline()) throw new Error("Coupon redeem করতে ইন্টারনেট চালু রাখুন।");
  const user = auth.currentUser;
  if (!user) throw new Error("আগে Login করুন।");
  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!cleanCode) throw new Error("সঠিক কুপন কোড লিখুন।");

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
      premiumUntil = baseTime + (addDays > 0 ? addDays : 30) * 24 * 60 * 60 * 1000;
    }

    const mergedFeats = Array.from(new Set([...(uData.features || []), ...(cData.features || [])]));
    const addedStorage = Number(cData.storageMB || 0);

    tx.update(couponRef, {
      used: true,
      status: "used",
      usedBy: user.uid,
      usedByEmail: user.email || "",
      usedAt: serverTimestamp()
    });
    tx.set(
      userRef,
      {
        email: user.email || "",
        isPremium: true,
        premiumUnlimited: isUnlimited,
        unlimitedDays: isUnlimited,
        premiumUntil,
        features: mergedFeats,
        storageMB: Number(uData.storageMB || 0) + addedStorage,
        lastCoupon: cleanCode,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );

    return {
      ok: true,
      code: cleanCode,
      unlimited: isUnlimited,
      unlimitedDays: isUnlimited,
      days: isUnlimited ? 0 : addDays > 0 ? addDays : 30,
      premiumUntil,
      features: mergedFeats,
      storageMB: addedStorage
    };
  });

  localStorage.setItem(PREMIUM_CACHE_KEY, JSON.stringify({ uid: user.uid, isPremium: true, ...result }));
  return result;
}

// ===== TRIAL & STORAGE BY GMAIL =====
export async function adminGrantTrialByGmail(email, days) {
  if (!isOnline()) throw new Error("ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin ট্রায়াল দিতে পারবে।");
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail.includes("@")) throw new Error("সঠিক Gmail লিখুন।");
  const d = Math.max(1, parseInt(days, 10) || 7);
  const expiresAtMs = Date.now() + d * 86400000;
  await setDoc(doc(db, "trials", encodeURIComponent(cleanEmail)), {
    email: cleanEmail,
    days: d,
    expiresAtMs,
    expiresAt: new Date(expiresAtMs).toISOString(),
    grantedBy: auth.currentUser.email,
    updatedAt: serverTimestamp()
  });
  return { email: cleanEmail, days: d, expiresAtMs };
}

export async function adminListTrials() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  try {
    const snap = await getDocs(collection(db, "trials"));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (_) { return []; }
}

export async function getActiveTrialForUser(user) {
  const u = user || auth.currentUser;
  if (!u || !u.email || !isOnline()) return null;
  try {
    const snap = await getDoc(doc(db, "trials", encodeURIComponent(u.email.toLowerCase())));
    if (!snap.exists()) return null;
    const t = snap.data();
    if (Number(t.expiresAtMs || 0) > Date.now()) return t;
  } catch (_) {}
  return null;
}

export async function adminSetStorageByGmail(email, storageMB) {
  if (!isOnline()) throw new Error("ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin Storage সেট করতে পারবে।");
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail.includes("@")) throw new Error("সঠিক Gmail লিখুন।");
  const mb = Math.max(0, parseInt(storageMB, 10) || 0);
  await setDoc(
    doc(db, "storages", encodeURIComponent(cleanEmail)),
    { email: cleanEmail, storageMB: mb, updatedBy: auth.currentUser.email, updatedAt: serverTimestamp() },
    { merge: true }
  );
  return { email: cleanEmail, storageMB: mb };
}

export async function getStorageByGmail(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail || !isOnline()) return null;
  try {
    const snap = await getDoc(doc(db, "storages", encodeURIComponent(cleanEmail)));
    return snap.exists() ? snap.data() : null;
  } catch (_) { return null; }
}

// ===== USERS, LIVE SESSIONS, CONFIG & LOGS =====
export async function adminListUsers() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  try {
    const snap = await getDocs(collection(db, "users"));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (_) { return []; }
}

export async function touchLiveSession(pageName = "active") {
  const u = auth.currentUser;
  if (!u || !isOnline()) return;
  try {
    await setDoc(
      doc(db, "live_sessions", u.uid),
      {
        uid: u.uid,
        email: u.email || "",
        displayName: u.displayName || localStorage.getItem("narUserName_v2") || (u.email || "").split("@")[0],
        role: isAdminUser(u) ? "Admin" : "User",
        page: pageName,
        lastActiveMs: Date.now(),
        lastActiveAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch (_) {}
}

export async function adminListLiveSessions(windowMs = 15 * 60 * 1000) {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  try {
    const snap = await getDocs(collection(db, "live_sessions"));
    const now = Date.now();
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((s) => now - Number(s.lastActiveMs || 0) <= windowMs)
      .sort((a, b) => Number(b.lastActiveMs || 0) - Number(a.lastActiveMs || 0));
  } catch (_) { return []; }
}

export async function adminSaveAppConfig(patch) {
  if (!isOnline()) throw new Error("ইন্টারনেট চালু রাখুন।");
  if (!isAdminUser(auth.currentUser)) throw new Error("শুধুমাত্র Admin সেটিং সেভ করতে পারবে।");
  await setDoc(
    doc(db, "app_meta", "config"),
    { ...(patch || {}), updatedAt: serverTimestamp(), updatedBy: auth.currentUser.email },
    { merge: true }
  );
  return true;
}

export async function fetchRemoteMeta() {
  if (!isOnline()) {
    try { return JSON.parse(localStorage.getItem(META_CACHE_KEY) || "null"); } catch (_) { return null; }
  }
  const snap = await getDoc(doc(db, "app_meta", "config"));
  if (!snap.exists()) return null;
  const payload = snap.data();
  localStorage.setItem(META_CACHE_KEY, JSON.stringify(payload));
  return payload;
}

export async function pushActivityLog(action) {
  const u = auth.currentUser;
  if (!u || !isOnline()) return;
  try {
    await setDoc(doc(collection(db, "activity_logs")), {
      action: String(action || ""),
      actorEmail: u.email || "",
      createdAt: serverTimestamp()
    });
  } catch (_) {}
}

export async function adminListActivityLogs() {
  if (!isOnline() || !isAdminUser(auth.currentUser)) return [];
  try {
    const q = query(collection(db, "activity_logs"), orderBy("createdAt", "desc"), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (_) { return []; }
}

export async function getPremiumStatus() {
  const user = auth.currentUser;
  if (user && isAdminUser(user)) {
    return { isPremium: true, unlimited: true, unlimitedDays: true, daysLeft: Infinity, features: [], storageMB: 0 };
  }
  if (!user || !isOnline()) {
    try {
      const c = JSON.parse(localStorage.getItem(PREMIUM_CACHE_KEY) || "null");
      if (c && (!user || c.uid === user.uid)) return c;
    } catch (_) {}
    return { isPremium: false, unlimited: false, unlimitedDays: false, daysLeft: 0, features: [], storageMB: 0 };
  }

  const uSnap = await getDoc(doc(db, "users", user.uid));
  const d = uSnap.exists() ? uSnap.data() : {};
  const trial = await getActiveTrialForUser(user);
  const now = Date.now();
  const hasPaidUntil = d.premiumUntil && Number(d.premiumUntil) > now;
  const hasTrial = Boolean(trial && Number(trial.expiresAtMs) > now);

  if (d.premiumUnlimited || d.unlimitedDays || hasPaidUntil || hasTrial) {
    const maxExp = Math.max(Number(d.premiumUntil || 0), Number(trial?.expiresAtMs || 0));
    const status = {
      uid: user.uid,
      isPremium: true,
      unlimited: Boolean(d.premiumUnlimited || d.unlimitedDays),
      unlimitedDays: Boolean(d.premiumUnlimited || d.unlimitedDays),
      premiumUntil: (d.premiumUnlimited || d.unlimitedDays) ? null : maxExp,
      daysLeft: (d.premiumUnlimited || d.unlimitedDays) ? Infinity : Math.ceil((maxExp - now) / 86400000),
      features: Array.isArray(d.features) ? d.features : [],
      storageMB: Number(d.storageMB || 0)
    };
    localStorage.setItem(PREMIUM_CACHE_KEY, JSON.stringify(status));
    return status;
  }

  localStorage.removeItem(PREMIUM_CACHE_KEY);
  return { isPremium: false, unlimited: false, unlimitedDays: false, daysLeft: 0, features: [], storageMB: 0 };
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
  isOnline,
  isAdminUser,
  loginUser,
  signUpUser,
  loginWithGoogle,
  resetPassword,
  logoutUser,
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
  getStorageByGmail,
  adminListUsers,
  touchLiveSession,
  adminListLiveSessions,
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
      syncUserProfileDoc(cred.user);
    }
  })
  .catch(() => {});
