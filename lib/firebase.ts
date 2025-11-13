import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// If you need storage later:
// import { getStorage } from "firebase/storage";
// Analytics is web-only; add when needed:
// import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDzS1gZ06HDnPFIRTe0Kn4XEwXbmHdF8jk",
  authDomain: "eulingo-e01f2.firebaseapp.com",
  projectId: "eulingo-e01f2",
  storageBucket: "eulingo-e01f2.firebasestorage.app",
  messagingSenderId: "745144291439",
  appId: "1:745144291439:web:d220a750ab5eb57a63fd9a",
  measurementId: "G-93R2C2K3Y6",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
// export const storage = getStorage(app);
// export async function initAnalytics() {
//   if (typeof window === "undefined") return null;
//   try {
//     const supported = await isSupported();
//     return supported ? getAnalytics(app) : null;
//   } catch {
//     return null;
//   }
// }

export default app;