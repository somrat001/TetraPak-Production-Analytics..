import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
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

export function isOnline() {
  return typeof navigator !== "undefined" ? navigator.onLine : true;
}

export function isAdminUser(user) {
  return Boolean(user && user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
}

// Normal User Login / SignUp (Online required)
export async function loginUser(email, password) {
  if (!isOnline()) throw new Error("Login করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  localStorage.setItem("nar_last_user_email", cred.user.email || "");
  return cred.user;
}

export async function signUpUser(email, password) {
  if (!isOnline()) throw new Error("Sign up করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  localStorage.setItem("nar_last_user_email", cred.user.email || "");
  return cred.user;
}

export async function logoutUser() {
  if (isOnline()) {
    await signOut(auth);
  }
}

// Coupon Redeem (Online required, single-use check via Firestore)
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

  // Offline/local entitlement cache so calculations keep working offline
  const localEntitlements = JSON.parse(localStorage.getItem("nar_coupons_redeemed") || "[]");
  if (!localEntitlements.includes(cleanCode)) {
    localEntitlements.push(cleanCode);
    localStorage.setItem("nar_coupons_redeemed", JSON.stringify(localEntitlements));
  }

  return { code: cleanCode, reward: data.reward || "unlocked" };
}

// Notice & App Update fetch (Cached for offline reading)
export async function fetchRemoteMeta() {
  const cacheKey = "nar_remote_meta_cache";
  if (!isOnline()) {
    return JSON.parse(localStorage.getItem(cacheKey) || "null");
  }
  const snap = await getDoc(doc(db, "app_meta", "config"));
  if (!snap.exists()) return JSON.parse(localStorage.getItem(cacheKey) || "null");

  const payload = snap.data();
  localStorage.setItem(cacheKey, JSON.stringify(payload));
  return payload;
}

// Admin-only helper to publish Notice / Update / Coupon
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
    callback({
      user,
      isAdmin: isAdminUser(user),
      online: isOnline()
    });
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

// Auto-hook login form to bypass the old "Firebase যুক্ত করা নেই" check
function hookNarLoginForm() {
  const submitBtn = document.querySelector("#welcomeGate .welcome-submit");
  if (!submitBtn || submitBtn.dataset.narFirebaseHooked === "1") return;
  submitBtn.dataset.narFirebaseHooked = "1";

  submitBtn.addEventListener("click", async (e) => {
    const emailInput = document.querySelector('#welcomeGate input[type="email"]');
    const passInput = document.querySelector('#welcomeGate input[type="password"]');
    const msgEl = document.querySelector("#welcomeGate .welcome-message");

    if (!emailInput || !passInput) return;
    const email = emailInput.value.trim();
    const pass = passInput.value;
    if (!email || !pass) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    if (msgEl) {
      msgEl.className = "welcome-message";
      msgEl.textContent = "Login হচ্ছে...";
    }

    try {
      const user = await loginUser(email, pass);
      const userObj = {
        email: user.email,
        uid: user.uid,
        status: "Active",
        isAdmin: isAdminUser(user)
      };
      localStorage.setItem("narSignedInUser_v2", JSON.stringify(userObj));
      document.documentElement.classList.add("nar-authed");
      if (userObj.isAdmin) document.body.classList.add("admin-session");

      const gate = document.getElementById("welcomeGate");
      if (gate) { gate.style.display = "none"; gate.setAttribute("hidden", ""); }
      const appEl = document.querySelector("main.app");
      if (appEl) { appEl.style.display = "block"; appEl.style.visibility = "visible"; appEl.style.opacity = "1"; }
      const navEl = document.querySelector("nav.tp-bottom-nav");
      if (navEl) { navEl.style.display = ""; navEl.style.visibility = "visible"; navEl.style.opacity = "1"; }
    } catch (err) {
      if (msgEl) {
        msgEl.className = "welcome-message is-error";
        msgEl.textContent = "Login ব্যর্থ: " + (err.message || err.code || "Error");
      }
    }
  }, true);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", hookNarLoginForm);
} else {
  hookNarLoginForm();
}
setTimeout(hookNarLoginForm, 1000);
