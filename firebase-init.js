// ============================================================
// firebase-init.js — ตั้งค่า Firebase ครั้งเดียว ใช้ร่วมกันทั้ง money.html และ report.html
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDjCf6EG05N0Ni63llhQgHBn3ExPpOy1LY",
  authDomain: "taiwan2026-8ad96.firebaseapp.com",
  projectId: "taiwan2026-8ad96",
  storageBucket: "taiwan2026-8ad96.firebasestorage.app",
  messagingSenderId: "433414193625",
  appId: "1:433414193625:web:125eab3f601197598d59c8"
};

export const DELETE_PASSWORD = "Taiwan2026";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
