// ============================================================
// report.js — หน้ารายงานสรุปทริป (report.html)
// ============================================================

import { db } from "./firebase-init.js";
import { collection, doc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const $ = (sel) => document.querySelector(sel);
const fmt = (n) => (Number(n) || 0).toLocaleString("th-TH", { maximumFractionDigits: 0 });
const fmt2 = (n) => (Number(n) || 0).toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const DAYS = TRIP.days.map(d => ({ id: d.id, label: d.label, sub: d.sub, stops: d.stops || [] }));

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

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[m]));
}

// ============================================================
// RENDER: itinerary summary (from data.js — always in sync with the real trip plan)
// ============================================================
function renderItinerary() {
  $("#itinerarySummary").innerHTML = DAYS.map(d => {
    const highlights = d.stops.slice(0, 4).map(s => s.name).join(" · ");
    return `<p class="day-line" style="margin:0 0 6px;font-size:13px;">
      <b style="color:var(--accent-d);">${d.label}</b> — ${escapeHtml(d.sub)}<br>
      <span style="color:var(--sub);">${escapeHtml(highlights)}${d.stops.length > 4 ? " …" : ""}</span>
    </p>`;
  }).join("");
}

// ============================================================
// RENDER: fixed costs
// ============================================================
function renderFixedCosts() {
  $("#flightTHBout").textContent = "฿" + fmt2(state.settings.flightTHB);
  $("#hotelTHBout").textContent = "฿" + fmt2(state.settings.hotelTHB);
}

// ============================================================
// RENDER: ① contribution matrix
// ============================================================
function renderContribMatrix() {
  const table = $("#contribMatrix");
  const dayIds = DAYS.map(d => d.id);

  const headerCells = dayIds.map(id => `<th class="num">D${id}</th>`).join("");
  let rows = "";
  if (!state.participants.length) {
    rows = `<tr class="empty-row"><td colspan="${dayIds.length + 2}">ยังไม่มีรายชื่อผู้เข้าร่วม</td></tr>`;
  } else {
    rows = state.participants.map(p => {
      let rowTotal = 0;
      const cells = dayIds.map(id => {
        const amt = state.contributions
          .filter(c => c.participant === p.name && Number(c.day) === Number(id))
          .reduce((s, c) => s + Number(c.amount || 0), 0);
        rowTotal += amt;
        return `<td class="num">${amt ? fmt(amt) : "—"}</td>`;
      }).join("");
      return `<tr><td>${escapeHtml(p.name)}</td>${cells}<td class="num"><b>${fmt(rowTotal)}</b></td></tr>`;
    }).join("");
  }

  table.innerHTML = `
    <thead><tr><th>ชื่อ</th>${headerCells}<th class="num">รวม</th></tr></thead>
    <tbody>${rows}</tbody>
  `;
}

// ============================================================
// RENDER: ② expenses by day (continuous)
// ============================================================
function renderExpenseByDay() {
  const container = $("#expenseByDay");
  container.innerHTML = DAYS.map(d => {
    const items = state.expenses.filter(e => Number(e.day) === Number(d.id));
    const subtotal = items.reduce((s, e) => s + Number(e.amount || 0), 0);
    const rows = items.length
      ? items.map(e => `<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;">
          <span>${escapeHtml(e.description)}</span><span>$${fmt(e.amount)}</span>
        </div>`).join("")
      : `<p style="font-size:12.5px;color:var(--sub);font-style:italic;margin:2px 0;">ไม่มีรายจ่ายบันทึกไว้</p>`;
    return `
      <div class="day-block">
        <p class="day-title">${d.label} · ${escapeHtml(d.sub)}</p>
        ${rows}
        <div class="subtotal-row"><span>รวม ${d.label}</span><span>$${fmt(subtotal)}</span></div>
      </div>`;
  }).join("");
}

// ============================================================
// RENDER: ③ settlement
// ============================================================
function totalExpensesTWD() {
  return state.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
}

function renderSettlement() {
  const table = $("#settlementTable");
  const total = totalExpensesTWD();
  const share = state.participants.length ? total / state.participants.length : 0;

  if (!state.participants.length) {
    table.innerHTML = `<tbody><tr class="empty-row"><td>ยังไม่มีรายชื่อผู้เข้าร่วม</td></tr></tbody>`;
    return;
  }

  const rows = state.participants.map(p => {
    const contributed = state.contributions
      .filter(c => c.participant === p.name)
      .reduce((s, c) => s + Number(c.amount || 0), 0);
    const diff = contributed - share;
    let statusHtml;
    if (Math.abs(diff) < 1) statusHtml = `<span class="status-even">พอดี</span>`;
    else if (diff > 0) statusHtml = `<span class="status-get">คืน $${fmt(diff)}</span>`;
    else statusHtml = `<span class="status-owe">ต้องจ่ายเพิ่ม $${fmt(-diff)}</span>`;
    return `<tr>
      <td>${escapeHtml(p.name)}</td>
      <td class="num">$${fmt(contributed)}</td>
      <td class="num">$${fmt(share)}</td>
      <td class="num">${statusHtml}</td>
    </tr>`;
  }).join("");

  table.innerHTML = `
    <thead><tr><th>ชื่อ</th><th class="num">สมทบ</th><th class="num">เฉลี่ยค่าใช้จ่าย</th><th class="num">สถานะ</th></tr></thead>
    <tbody>${rows}</tbody>
  `;
}

// ============================================================
// RENDER: grand total box
// ============================================================
function renderGrandBox() {
  const flightTHB = Number(state.settings.flightTHB) || 0;
  const hotelTHB = Number(state.settings.hotelTHB) || 0;
  const rate = Number(state.settings.rate) || 0;
  const totalTWD = totalExpensesTWD();
  const totalAsTHB = totalTWD * rate;
  const grandTotal = flightTHB + hotelTHB + totalAsTHB;
  const perPerson = state.participants.length ? grandTotal / state.participants.length : 0;

  $("#grandBox").innerHTML = `
    <p>ค่าตั๋วเครื่องบิน: <b>฿${fmt2(flightTHB)}</b></p>
    <p>ค่าที่พัก: <b>฿${fmt2(hotelTHB)}</b></p>
    <p>ค่าใช้จ่ายกองกลางรวมทั้งทริป: $${fmt(totalTWD)} TWD ≈ <b>฿${fmt2(totalAsTHB)}</b> (อัตรา 1 TWD = ${rate} THB)</p>
    <p class="big">รวมทั้งทริป: ฿${fmt2(grandTotal)}</p>
    <p>เฉลี่ยคนละ: ฿${fmt2(perPerson)} (${state.participants.length} คน)</p>
  `;
}

function renderAll() {
  renderFixedCosts();
  renderContribMatrix();
  renderExpenseByDay();
  renderSettlement();
  renderGrandBox();
}

// ============================================================
// FIRESTORE LISTENERS
// ============================================================
function initListeners() {
  onSnapshot(doc(db, "config", "main"), (snap) => {
    if (snap.exists()) state.settings = { rate: 1.1, flightTHB: 0, hotelTHB: 0, ...snap.data() };
    renderAll();
  }, (err) => setSyncStatus("เชื่อมต่อไม่ได้: " + err.message, true));

  onSnapshot(query(collection(db, "participants"), orderBy("createdAt", "asc")), (snap) => {
    state.participants = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderAll();
  }, (err) => setSyncStatus("เชื่อมต่อไม่ได้: " + err.message, true));

  onSnapshot(query(collection(db, "contributions"), orderBy("createdAt", "asc")), (snap) => {
    state.contributions = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderAll();
  }, (err) => setSyncStatus("เชื่อมต่อไม่ได้: " + err.message, true));

  onSnapshot(query(collection(db, "expenses"), orderBy("createdAt", "asc")), (snap) => {
    state.expenses = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderAll();
  }, (err) => setSyncStatus("เชื่อมต่อไม่ได้: " + err.message, true));

  setSyncStatus("✓ เชื่อมต่อแล้ว");
}

function init() {
  renderItinerary();
  renderAll();
  initListeners();
  $("#exportBtn").addEventListener("click", () => window.print());
}

document.addEventListener("DOMContentLoaded", init);
