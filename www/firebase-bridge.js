import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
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
    uid: user.uid,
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

function formatAuthError(err, fallback = "Error") {
  const code = (err && err.code) || "";
  if (code === "auth/email-already-in-use") return "এই Gmail দিয়ে আগে থেকেই অ্যাকাউন্ট আছে। Login করুন।";
  if (code === "auth/invalid-email") return "Gmail/Email ঠিকানা সঠিক নয়।";
  if (code === "auth/weak-password") return "Password অন্তত ৬ অক্ষরের হতে হবে।";
  if (code === "auth/invalid-credential") return "Email বা Password সঠিক নয়।";
  if (code === "auth/network-request-failed") return "ইন্টারনেট সংযোগে সমস্যা হয়েছে।";
  return (err && err.message) || code || fallback;
}

export async function loginUser(email, password) {
  if (!isOnline()) throw new Error("Login করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  persistAuthSession(cred.user);
  return cred.user;
}

export async function signUpUser(email, password) {
  if (!isOnline()) throw new Error("Sign up করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  persistAuthSession(cred.user);
  return cred.user;
}

export async function loginWithGoogle() {
  if (!isOnline()) throw new Error("Google Sign-In করতে ইন্টারনেট সংযোগ প্রয়োজন।");
  if (isCapacitorNative()) {
    throw new Error(
      "APK-এর ভেতরে Browser Google redirect আটকে যায়। Email/Password দিয়ে Sign up বা Login করুন (অথবা Native Google Auth plugin যুক্ত করতে হবে)।"
    );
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

function getAuthInputs() {
  const root = document.getElementById("welcomeGate") || document;
  const emailInput =
    root.querySelector('input[type="email"]') ||
    root.querySelector('input[name*="email" i], input[id*="email" i], input[placeholder*="email" i], input[placeholder*="ইমেইল"]');
  const passInput =
    root.querySelector('input[type="password"]') ||
    root.querySelector('input[name*="pass" i], input[id*="pass" i], input[placeholder*="password" i], input[placeholder*="পাসওয়ার্ড"]');
  let msgEl = root.querySelector(".welcome-message, .auth-message, [data-auth-message]") || document.querySelector("#authMessage");
  if (!msgEl && root.querySelector(".welcome-auth-card, .welcome-form")) {
    msgEl = document.createElement("div");
    msgEl.id = "narBridgeAuthMessage";
    msgEl.className = "welcome-message";
    (root.querySelector(".welcome-auth-card") || root.querySelector(".welcome-form")).appendChild(msgEl);
  }
  return { emailInput, passInput, msgEl };
}

function setAuthMessage(msgEl, text, type = "") {
  if (!msgEl) return;
  msgEl.removeAttribute("hidden");
  msgEl.style.display = "block";
  msgEl.className = "welcome-message" + (type ? " " + type : "");
  msgEl.textContent = text;
}

function isSignupModeActive() {
  const activeTab = document.querySelector("#welcomeGate .welcome-auth-tab.active, #welcomeGate [data-auth-mode].active");
  const modeAttr = activeTab && (activeTab.dataset.authMode || activeTab.dataset.mode || activeTab.textContent || "");
  if (/sign\s*up|register|রেজিস্টার|সাইন\s*আপ/i.test(modeAttr)) return true;
  const submitBtn = document.querySelector("#welcomeGate .welcome-submit");
  if (submitBtn && /sign\s*up|register|সাইন\s*আপ|অ্যাকাউন্ট তৈরি/i.test(submitBtn.textContent || "")) return true;
  return false;
}

function hideLocalGoogleSheetIfOpen() {
  document.querySelectorAll(".welcome-google-sheet, #welcomeGoogleSheet, [data-google-sheet]").forEach((sheet) => {
    sheet.setAttribute("hidden", "");
    sheet.style.display = "none";
  });
}

function scrubOldNoFirebaseText() {
  const root = document.getElementById("welcomeGate");
  if (!root) return;
  root.querySelectorAll(".welcome-message, .auth-message, [data-auth-message]").forEach((el) => {
    if (/firebase যুক্ত করা নেই|firebase add nai|ফায়ারব্যাস এড নাই/i.test(el.textContent || "")) {
      el.textContent = "";
      el.className = "welcome-message";
    }
  });
}

function bindAuthButtons() {
  const root = document.getElementById("welcomeGate");
  if (!root) return;
  scrubOldNoFirebaseText();

  const formEl = root.querySelector("form");
  if (formEl && formEl.dataset.narFormBound !== "1") {
    formEl.dataset.narFormBound = "1";
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
  }

  const submitBtn = root.querySelector(".welcome-submit");
  if (submitBtn && submitBtn.dataset.narAuthBound !== "1") {
    submitBtn.dataset.narAuthBound = "1";
    submitBtn.addEventListener("click", async (e) => {
      const { emailInput, passInput, msgEl } = getAuthInputs();
      const email = emailInput ? emailInput.value.trim() : "";
      const pass = passInput ? passInput.value : "";
      if (!email || !pass) {
        setAuthMessage(msgEl, "আগে সঠিক Gmail এবং Password লিখুন।", "is-error");
        return;
      }

      e.preventDefault();
      e.stopImmediatePropagation();

      const signup = isSignupModeActive();
      setAuthMessage(msgEl, signup ? "নতুন অ্যাকাউন্ট তৈরি হচ্ছে..." : "Login হচ্ছে...");
      try {
        if (signup) {
          await signUpUser(email, pass);
          setAuthMessage(msgEl, "অ্যাকাউন্ট তৈরি ও Login সফল হয়েছে।", "is-success");
        } else {
          await loginUser(email, pass);
          setAuthMessage(msgEl, "Login সফল হয়েছে।", "is-success");
        }
      } catch (err) {
        setAuthMessage(msgEl, (signup ? "Sign up ব্যর্থ: " : "Login ব্যর্থ: ") + formatAuthError(err), "is-error");
      }
    }, true);
  }

  Array.from(root.querySelectorAll("button, [role='button'], a")).forEach((btn) => {
    if (btn.classList.contains("welcome-auth-tab")) return;
    const txt = (btn.textContent || "").toLowerCase();
    const idCls = ((btn.id || "") + " " + (btn.className || "")).toLowerCase();

    if ((txt.includes("sign up") || txt.includes("সাইন আপ") || txt.includes("signup") || idCls.includes("signup") || idCls.includes("register")) && btn.dataset.narSignupBound !== "1") {
      btn.dataset.narSignupBound = "1";
      btn.addEventListener("click", async (e) => {
        const { emailInput, passInput, msgEl } = getAuthInputs();
        const email = emailInput ? emailInput.value.trim() : "";
        const pass = passInput ? passInput.value : "";
        if (!email || !pass) {
          setAuthMessage(msgEl, "আগে সঠিক Gmail এবং Password লিখুন।", "is-error");
          return;
        }
        e.preventDefault();
        e.stopImmediatePropagation();
        setAuthMessage(msgEl, "নতুন অ্যাকাউন্ট তৈরি হচ্ছে...");
        try {
          await signUpUser(email, pass);
          setAuthMessage(msgEl, "অ্যাকাউন্ট তৈরি সফল হয়েছে।", "is-success");
        } catch (err) {
          setAuthMessage(msgEl, "Sign up ব্যর্থ: " + formatAuthError(err), "is-error");
        }
      }, true);
    }

    if ((txt.includes("google") || idCls.includes("google")) && btn.dataset.narGoogleBound !== "1") {
      btn.dataset.narGoogleBound = "1";
      btn.addEventListener("click", async (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        hideLocalGoogleSheetIfOpen();
        const { msgEl } = getAuthInputs();
        setAuthMessage(msgEl, "Google Sign-In চেক হচ্ছে...");
        try {
          await loginWithGoogle();
          hideLocalGoogleSheetIfOpen();
        } catch (err) {
          setAuthMessage(msgEl, formatAuthError(err, "Google Sign-In ব্যর্থ হয়েছে।"), "is-error");
        }
      }, true);
    }
  });
}

const sheetObserver = new MutationObserver(() => {
  hideLocalGoogleSheetIfOpen();
  scrubOldNoFirebaseText();
});
sheetObserver.observe(document.documentElement, { childList: true, subtree: true });

getRedirectResult(auth)
  .then((cred) => {
    if (cred && cred.user) {
      persistAuthSession(cred.user);
      hideLocalGoogleSheetIfOpen();
    }
  })
  .catch(() => {});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindAuthButtons);
} else {
  bindAuthButtons();
}
setTimeout(bindAuthButtons, 500);
setTimeout(bindAuthButtons, 1500);
