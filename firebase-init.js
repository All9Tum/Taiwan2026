// ============================================================
// firebase-init.js — ตั้งค่า Firebase ครั้งเดียว ใช้ร่วมกันทั้ง money.html และ report.html
// ดูขั้นตอนสร้างโปรเจกต์ Firebase ได้ใน FIREBASE_SETUP.md
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔧 แก้ค่าตรงนี้ด้วยค่าจาก Firebase Console ของคุณ (Project settings → Your apps → Web app)
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDjCf6EG05N0Ni63llhQgHBn3ExPpOy1LY",
  authDomain: "taiwan2026-8ad96.firebaseapp.com",
  projectId: "taiwan2026-8ad96",
  storageBucket: "taiwan2026-8ad96.firebasestorage.app",
  messagingSenderId: "433414193625",
  appId: "1:433414193625:web:125eab3f601197598d59c8",
  measurementId: "G-4BS8REYN4V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);