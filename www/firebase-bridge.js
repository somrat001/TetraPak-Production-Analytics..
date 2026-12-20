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
  deleteDoc,
  collection,
  getDocs,
  query,
  orderBy,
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

export async function loginUser(email, password) {
  if (!isOnline()) throw new Error("Login করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  if (!isAdminUser(cred.user) && !cred.user.emailVerified) {
    await signOut(auth);
    throw new Error("আপনার Gmail এখনো Verify করা হয়নি। Gmail-এর Inbox/Spam চেক করে ভেরিফিকেশন লিংকে ক্লিক করুন।");
  }
  persistAuthSession(cred.user);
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
      return cred.user;
    }
    if (result?.user) {
      const fallbackUser = {
        uid: result.user.uid || "",
        email: result.user.email || "",
        displayName: result.user.displayName || ""
      };
      persistAuthSession(fallbackUser);
      return fallbackUser;
    }
    throw new Error("Google অ্যাকাউন্ট পাওয়া যায়নি।");
  }

  try {
    const cred = await signInWithPopup(auth, googleProvider);
    persistAuthSession(cred.user);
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
    try {
      await window.Capacitor?.Plugins?.FirebaseAuthentication?.signOut();
    } catch (_) {}
  }
  if (isOnline()) await signOut(auth);
  localStorage.removeItem("narSignedInUser_v2");
  localStorage.removeItem(PREMIUM_CACHE_KEY);
  document.documentElement.classList.remove("nar-authed");
  document.body.classList.remove("admin-session");
}

// ===== SINGLE-USE PREMIUM COUPON SYSTEM =====

export async function adminSaveCoupon(code, days = 30, unlimited = false) {
  if (!isOnline()) throw new Error("কুপন তৈরি করতে ইন্টারনেট চালু রাখুন।");
  const user = auth.currentUser;
  if (!isAdminUser(user)) throw new Error("শুধুমাত্র Admin কুপন তৈরি করতে পারবে।");

  const cleanCode = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
  if (cleanCode.length < 4) throw new Error("কুপন কোড কমপক্ষে ৪ অক্ষরের হতে হবে।");

  let isUnlimited = Boolean(unlimited);
  let validDays = 30;
  let unlimitedFeatures = false;
  let features = [];
  let storageMB = 0;

  if (typeof days === "object" && days !== null) {
    isUnlimited = Boolean(days.unlimitedDays || days.unlimited);
    validDays = isUnlimited ? 0 : Math.max(1, parseInt(days.days, 10) || 30);
    unlimitedFeatures = Boolean(days.unlimitedFeatures);
    features = Array.isArray(days.features) ? days.features : [];
    storageMB = Number(days.storageMB) > 0 ? Math.floor(Number(days.storageMB)) : 0;
  } else if (String(days).toLowerCase() === "unlimited") {
    isUnlimited = true;
    validDays = 0;
  } else {
    validDays = isUnlimited ? 0 : Math.max(1, parseInt(days, 10) || 30);
  }

  const ref = doc(db, "coupons", cleanCode);
  const existing = await getDoc(ref);
  if (existing.exists()) throw new Error("এই কুপন কোডটি আগে থেকেই তৈরি করা আছে!");

  const payload = {
    code: cleanCode,
    days: validDays,
    unlimited: isUnlimited,
    unlimitedDays: isUnlimited,
    unlimitedFeatures,
    features,
    storageMB,
    maxUses: 1,
    reward: isUnlimited ? "premium_unlimited" : `premium_${validDays}d`,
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
  const user = auth.currentUser;
  if (!isAdminUser(user)) throw new Error("শুধুমাত্র Admin কুপন লিস্ট দেখতে পারবে।");

  const q = query(collection(db, "coupons"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function adminDeleteCoupon(code) {
  if (!isOnline()) throw new Error("কুপন ডিলিট করতে ইন্টারনেট চালু রাখুন।");
  const user = auth.currentUser;
  if (!isAdminUser(user)) throw new Error("শুধুমাত্র Admin কুপন ডিলিট করতে পারবে।");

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

    const prevFeats = Array.isArray(uData.features) ? uData.features : [];
    const newFeats = Array.isArray(cData.features) ? cData.features : [];
    const mergedFeats = Array.from(new Set([...prevFeats, ...newFeats]));
    const addedStorage = Number(cData.storageMB || 0);
    const totalStorageMB = Number(uData.storageMB || 0) + addedStorage;

    tx.update(couponRef, {
      used: true,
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
        premiumUntil: premiumUntil,
        features: mergedFeats,
        storageMB: totalStorageMB,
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
      storageMB: addedStorage,
      reward: cData.reward || "pro_access"
    };
  });

  const localEntitlements = JSON.parse(localStorage.getItem("nar_coupons_redeemed") || "[]");
  if (!localEntitlements.includes(cleanCode)) {
    localEntitlements.push(cleanCode);
    localStorage.setItem("nar_coupons_redeemed", JSON.stringify(localEntitlements));
  }
  localStorage.setItem(
    PREMIUM_CACHE_KEY,
    JSON.stringify({
      uid: user.uid,
      isPremium: true,
      unlimited: result.unlimited,
      unlimitedDays: result.unlimitedDays,
      premiumUntil: result.premiumUntil,
      features: result.features,
      storageMB: result.storageMB
    })
  );

  return result;
}

export async function getPremiumStatus() {
  const user = auth.currentUser;
  if (user && isAdminUser(user)) {
    return { isPremium: true, unlimited: true, unlimitedDays: true, daysLeft: Infinity, premiumUntil: null, features: [], storageMB: 0 };
  }

  if (!isOnline() || !user) {
    try {
      const cached = JSON.parse(localStorage.getItem(PREMIUM_CACHE_KEY) || "null");
      if (cached && (!user || cached.uid === user.uid)) {
        if (cached.unlimited || cached.unlimitedDays) {
          return {
            isPremium: true,
            unlimited: true,
            unlimitedDays: true,
            daysLeft: Infinity,
            premiumUntil: null,
            features: Array.isArray(cached.features) ? cached.features : [],
            storageMB: Number(cached.storageMB || 0)
          };
        }
        if (cached.premiumUntil && cached.premiumUntil > Date.now()) {
          const daysLeft = Math.ceil((cached.premiumUntil - Date.now()) / (24 * 60 * 60 * 1000));
          return {
            isPremium: true,
            unlimited: false,
            unlimitedDays: false,
            daysLeft,
            premiumUntil: cached.premiumUntil,
            features: Array.isArray(cached.features) ? cached.features : [],
            storageMB: Number(cached.storageMB || 0)
          };
        }
      }
    } catch (_) {}
    return { isPremium: false, unlimited: false, unlimitedDays: false, daysLeft: 0, premiumUntil: null, features: [], storageMB: 0 };
  }

  const uSnap = await getDoc(doc(db, "users", user.uid));
  if (!uSnap.exists()) {
    localStorage.removeItem(PREMIUM_CACHE_KEY);
    return { isPremium: false, unlimited: false, unlimitedDays: false, daysLeft: 0, premiumUntil: null, features: [], storageMB: 0 };
  }

  const d = uSnap.data();
  const feats = Array.isArray(d.features) ? d.features : [];
  const stor = Number(d.storageMB || 0);

  if (d.premiumUnlimited || d.unlimitedDays) {
    const status = { isPremium: true, unlimited: true, unlimitedDays: true, daysLeft: Infinity, premiumUntil: null, features: feats, storageMB: stor };
    localStorage.setItem(PREMIUM_CACHE_KEY, JSON.stringify({ uid: user.uid, ...status }));
    return status;
  }

  const now = Date.now();
  if (d.premiumUntil && d.premiumUntil > now) {
    const daysLeft = Math.ceil((d.premiumUntil - now) / (24 * 60 * 60 * 1000));
    const status = { isPremium: true, unlimited: false, unlimitedDays: false, daysLeft, premiumUntil: d.premiumUntil, features: feats, storageMB: stor };
    localStorage.setItem(PREMIUM_CACHE_KEY, JSON.stringify({ uid: user.uid, ...status }));
    return status;
  }

  localStorage.removeItem(PREMIUM_CACHE_KEY);
  return { isPremium: false, unlimited: false, unlimitedDays: false, daysLeft: 0, premiumUntil: null, features: [], storageMB: 0 };
}

export async function fetchRemoteMeta() {
  const cacheKey = "nar_remote_meta_cache";
  if (!isOnline()) return JSON.parse(localStorage.getItem(cacheKey) || "null");
  const snap = await getDoc(doc(db, "app_meta", "config"));
  if (!snap.exists()) return JSON.parse(localStorage.getItem(cacheKey) || "null");
  const payload = snap.data();
  localStorage.setItem(cacheKey, JSON.stringify(payload));
  return payload;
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
  adminDeleteCoupon,
  watchAuth
};

if (typeof window !== "undefined") {
  window.NARFirebaseBridge = bridgeApi;
  window.NARCoupon = {
    create: (opts) => adminSaveCoupon(opts.code, opts),
    listAll: adminListCoupons,
    remove: adminDeleteCoupon,
    redeem: redeemCoupon,
    getStatus: getPremiumStatus
  };
  window.firebaseBridgeReady = true;
  window.dispatchEvent(new CustomEvent("nar-firebase-ready", { detail: bridgeApi }));
}

getRedirectResult(auth)
  .then((cred) => {
    if (cred && cred.user) {
      persistAuthSession(cred.user);
    }
  })
  .catch(() => {});
