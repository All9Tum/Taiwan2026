// ============================================================
// money.js — หน้าใช้บ่อยระหว่างทริป (money.html)
// ============================================================

import { db, DELETE_PASSWORD } from "./firebase-init.js";
import {
  collection, doc, addDoc, deleteDoc, setDoc,
  onSnapshot, query, orderBy, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const $ = (sel) => document.querySelector(sel);
const fmt = (n) => (Number(n) || 0).toLocaleString("th-TH", { maximumFractionDigits: 0 });

// TRIP comes from data.js (already loaded on the page)
const DAYS = TRIP.days.map(d => ({ id: d.id, label: d.label, sub: d.sub }));

// map real calendar dates -> day id, so opening the app auto-selects today's day
const TRIP_START = new Date(2026, 6, 25); // 25 Jul 2026 (month is 0-indexed)
function guessActiveDayId() {
  const today = new Date();
  const diffDays = Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - TRIP_START) / 86400000);
  if (diffDays >= 0 && diffDays < DAYS.length) return DAYS[diffDays].id;
  return DAYS[0].id;
}

let activeDay = guessActiveDayId();

let state = {
  settings: { rate: 1.1, flightTHB: 0, hotelTHB: 0 },
  participants: [],
  contributions: [],
  expenses: []
};

function setSyncStatus(text, isError = false) {
  const el = $("#syncStatus");
  el.textContent = text;
  el.style.color = isError ? "#9B4A25" : "";
}

function askPassword() {
  const pw = prompt("ใส่รหัสผ่านเพื่อลบรายการนี้");
  if (pw === null) return false;
  if (pw !== DELETE_PASSWORD) {
    alert("รหัสผ่านไม่ถูกต้อง");
    return false;
  }
  return true;
}

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[m]));
}

// ============================================================
// RENDER: day tabs
// ============================================================
function renderDayTabs() {
  const nav = $("#dayTabs");
  nav.innerHTML = DAYS.map(d => `
    <button class="tab ${String(d.id) === String(activeDay) ? "on" : ""}" data-day="${d.id}">
      ${d.label}<span class="tabsub">${escapeHtml(d.sub)}</span>
    </button>
  `).join("");
  nav.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeDay = btn.dataset.day;
      renderDayTabs();
      renderStats();
      renderExpenses();
    });
  });
}

// ============================================================
// RENDER: settings
// ============================================================
function renderSettingsInputs() {
  $("#rateInput").value = state.settings.rate ?? "";
  $("#flightInput").value = state.settings.flightTHB ?? "";
  $("#hotelInput").value = state.settings.hotelTHB ?? "";
}

function renderParticipants() {
  const ul = $("#participantList");
  if (!state.participants.length) {
    ul.innerHTML = `<li style="color:var(--sub);font-size:12.5px;">ยังไม่มีใครเพิ่มชื่อเลย</li>`;
    return;
  }
  ul.innerHTML = state.participants.map(p => `
    <li class="chip">${escapeHtml(p.name)} <button data-id="${p.id}" title="ลบ">✕</button></li>
  `).join("");
  ul.querySelectorAll("button[data-id]").forEach(btn => {
    btn.addEventListener("click", async () => {
      if (!askPassword()) return;
      await deleteDoc(doc(db, "participants", btn.dataset.id));
    });
  });
}

function renderParticipantOptions() {
  const select = $("#contribName");
  if (!select) return;
  select.innerHTML = state.participants.length
    ? state.participants.map(p => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join("")
    : `<option value="">-- เพิ่มชื่อในตั้งค่าก่อน --</option>`;
}

// ============================================================
// RENDER: stats (cumulative through activeDay)
// ============================================================
function renderStats() {
  const dayNum = Number(activeDay);
  const cumulativePot = state.contributions
    .filter(c => Number(c.day) <= dayNum)
    .reduce((s, c) => s + Number(c.amount || 0), 0);
  const todaySpent = state.expenses
    .filter(e => Number(e.day) === dayNum)
    .reduce((s, e) => s + Number(e.amount || 0), 0);
  const cumulativeSpent = state.expenses
    .filter(e => Number(e.day) <= dayNum)
    .reduce((s, e) => s + Number(e.amount || 0), 0);
  const cumulativeRemain = cumulativePot - cumulativeSpent;

  const dayInfo = DAYS.find(d => String(d.id) === String(activeDay));
  $("#potLabel").textContent = `เก็บกองกลางสะสม (ถึง ${dayInfo ? dayInfo.label : ""})`;
  $("#potValue").textContent = "$" + fmt(cumulativePot);
  $("#spentValue").textContent = "$" + fmt(todaySpent);
  $("#remainValue").textContent = "$" + fmt(cumulativeRemain);
}

// ============================================================
// RENDER: expense table for active day
// ============================================================
function renderExpenses() {
  const dayNum = Number(activeDay);
  const rows = state.expenses.filter(e => Number(e.day) === dayNum);
  const body = $("#expenseBody");
  body.innerHTML = rows.length ? rows.map(e => `
    <tr>
      <td>${escapeHtml(e.description)}</td>
      <td class="num">${fmt(e.amount)}</td>
      <td><button class="btn-danger-ghost" data-del="${e.id}">🔒🗑️</button></td>
    </tr>`).join("") : `<tr class="empty-row"><td colspan="3">ยังไม่มีรายจ่ายวันนี้</td></tr>`;

  body.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", async () => {
      if (!askPassword()) return;
      await deleteDoc(doc(db, "expenses", btn.dataset.del));
    });
  });
}

// ============================================================
// FIRESTORE LISTENERS
// ============================================================
function initListeners() {
  onSnapshot(doc(db, "config", "main"), (snap) => {
    if (snap.exists()) {
      state.settings = { rate: 1.1, flightTHB: 0, hotelTHB: 0, ...snap.data() };
      renderSettingsInputs();
    }
  }, (err) => setSyncStatus("เชื่อมต่อไม่ได้: " + err.message, true));

  onSnapshot(query(collection(db, "participants"), orderBy("createdAt", "asc")), (snap) => {
    state.participants = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderParticipants();
    renderParticipantOptions();
  }, (err) => setSyncStatus("เชื่อมต่อไม่ได้: " + err.message, true));

  onSnapshot(query(collection(db, "contributions"), orderBy("createdAt", "asc")), (snap) => {
    state.contributions = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderStats();
  }, (err) => setSyncStatus("เชื่อมต่อไม่ได้: " + err.message, true));

  onSnapshot(query(collection(db, "expenses"), orderBy("createdAt", "asc")), (snap) => {
    state.expenses = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderStats();
    renderExpenses();
  }, (err) => setSyncStatus("เชื่อมต่อไม่ได้: " + err.message, true));

  setSyncStatus("✓ เชื่อมต่อแล้ว — ข้อมูล sync กับทุกคนแบบเรียลไทม์");
}

// ============================================================
// EVENTS
// ============================================================
function wireEvents() {
  $("#settingsBtn").addEventListener("click", () => {
    $("#settingsPanel").classList.toggle("hidden");
  });

  $("#saveSettingsBtn").addEventListener("click", async () => {
    const rate = Number($("#rateInput").value) || 0;
    const flightTHB = Number($("#flightInput").value) || 0;
    const hotelTHB = Number($("#hotelInput").value) || 0;
    await setDoc(doc(db, "config", "main"), { rate, flightTHB, hotelTHB }, { merge: true });
  });

  $("#participantForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#participantName").value.trim();
    if (!name) return;
    await addDoc(collection(db, "participants"), { name, createdAt: serverTimestamp() });
    e.target.reset();
  });

  $("#addContribBtn").addEventListener("click", () => {
    $("#contribForm").classList.toggle("hidden");
  });

  $("#contribForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const participant = $("#contribName").value;
    const amount = Number($("#contribAmount").value);
    if (!participant || !amount) return;
    await addDoc(collection(db, "contributions"), {
      day: Number(activeDay), participant, amount, createdAt: serverTimestamp()
    });
    e.target.reset();
    $("#contribForm").classList.add("hidden");
  });

  $("#expenseForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const description = $("#expenseDesc").value.trim();
    const amount = Number($("#expenseAmount").value);
    if (!description || !amount) return;
    await addDoc(collection(db, "expenses"), {
      day: Number(activeDay), description, amount, createdAt: serverTimestamp()
    });
    e.target.reset();
  });
}

// ============================================================
// INIT
// ============================================================
function init() {
  renderDayTabs();
  wireEvents();
  initListeners();
}

document.addEventListener("DOMContentLoaded", init);
