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
  document.documentElement.classList.remove("nar-authed");
  document.body.classList.remove("admin-session");
}

export async function redeemCoupon(code) {
  if (!isOnline()) throw new Error("Coupon redeem করতে ইন্টারনেট চালু রাখুন।");
  const user = auth.currentUser;
  if (!user) throw new Error("আগে Login করুন।");

  const cleanCode = code.trim().toUpperCase();
  const couponRef = doc(db, "coupons", cleanCode);
  const snap = await getDoc(couponRef);

  if (!snap.exists()) throw new Error("এই Coupon কোডটি সঠিক নয়।");
  const data = snap.data();
  if (data.used === true) throw new Error("এই Coupon কোডটি আগেই ব্যবহার করা হয়েছে।");

  await updateDoc(couponRef, {
    used: true,
    redeemedByUid: user.uid,
    redeemedByEmail: user.email,
    redeemedAt: serverTimestamp()
  });

  const localEntitlements = JSON.parse(localStorage.getItem("nar_coupons_redeemed") || "[]");
  if (!localEntitlements.includes(cleanCode)) {
    localEntitlements.push(cleanCode);
    localStorage.setItem("nar_coupons_redeemed", JSON.stringify(localEntitlements));
  }
  return { code: cleanCode, reward: data.reward || "unlocked" };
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

export async function adminSaveCoupon(code, reward = "pro_access") {
  const user = auth.currentUser;
  if (!isAdminUser(user)) throw new Error("শুধুমাত্র Admin এই কাজ করতে পারবে।");
  const cleanCode = code.trim().toUpperCase();
  await setDoc(doc(db, "coupons", cleanCode), {
    code: cleanCode,
    reward,
    used: false,
    createdAt: serverTimestamp()
  });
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
  fetchRemoteMeta,
  adminSaveCoupon,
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
    }
  })
  .catch(() => {});
