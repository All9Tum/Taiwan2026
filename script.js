// ===== ไปส่องไทเป — app logic =====

let map;
let dayLayer; // L.LayerGroup holding markers + route polyline for the active day
let activeDayId = 1;

const TAG_LABEL = {
  photo: { text: "ถ่ายรูป", cls: "photo", emoji: "📸" },
  must: { text: "ห้ามพลาด", cls: "must", emoji: "⭐" }
};

function init() {
  document.getElementById("appTitle").textContent = TRIP.title;
  document.getElementById("appSub").textContent = TRIP.subtitle;

  renderTabs();
  try {
    initMap();
  } catch (err) {
    console.error("Map failed to load:", err);
    const mapEl = document.getElementById("map");
    if (mapEl) {
      mapEl.innerHTML =
        '<div style="padding:16px;font-size:12px;color:#7A5C44">ไม่สามารถโหลดแผนที่ได้ (Leaflet ไม่พร้อมใช้งาน) แต่ข้อมูลด้านล่างยังดูได้ปกติ</div>';
    }
  }
  renderDay(activeDayId);
}

function renderTabs() {
  const tabsEl = document.getElementById("tabs");
  tabsEl.innerHTML = "";
  TRIP.days.forEach(function (day) {
    const btn = document.createElement("button");
    btn.className = "tab" + (day.id === activeDayId ? " on" : "");
    btn.textContent = day.label;
    btn.dataset.day = day.id;
    btn.addEventListener("click", function () {
      activeDayId = day.id;
      document.querySelectorAll(".tab").forEach(function (t) {
        t.classList.toggle("on", Number(t.dataset.day) === activeDayId);
      });
      renderDay(activeDayId);
    });
    tabsEl.appendChild(btn);
  });
}

function initMap() {
  map = L.map("map", { zoomControl: true, attributionControl: true });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
  dayLayer = L.layerGroup().addTo(map);
}

function pearlIcon(number) {
  return L.divIcon({
    className: "",
    html: '<div class="pearl-marker">' + number + "</div>",
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -14]
  });
}

function renderDay(dayId) {
  const day = TRIP.days.find(function (d) { return d.id === dayId; });
  if (!day) return;

  // day date caption
  const dateCapEl = document.getElementById("dateCap");
  dateCapEl.textContent = "📅 " + day.sub;

  // outfit banner
  const fitEl = document.getElementById("fit");
  fitEl.innerHTML =
    '<span class="fitemoji">👗</span><div><b>วันนี้ใส่อะไรดี</b><span>' + day.outfit + "</span></div>";

  // map markers + route (skip safely if map failed to init)
  if (map && dayLayer) {
    dayLayer.clearLayers();
    const latlngs = [];
    day.stops.forEach(function (stop, i) {
      const marker = L.marker([stop.lat, stop.lng], { icon: pearlIcon(i + 1) });
      marker.bindPopup(
        "<b>" + stop.name + "</b><br>" + stop.time + " &middot; " + stop.comment
      );
      marker.addTo(dayLayer);
      latlngs.push([stop.lat, stop.lng]);
    });
    const route = L.polyline(latlngs, {
      color: "#B6794A",
      weight: 4,
      dashArray: "2,9",
      lineCap: "round"
    });
    route.addTo(dayLayer);

    if (latlngs.length > 1) {
      map.fitBounds(L.latLngBounds(latlngs), { padding: [28, 28] });
    } else if (latlngs.length === 1) {
      map.setView(latlngs[0], 15);
    }
    setTimeout(function () { map.invalidateSize(); }, 50);
  }

  // timeline
  const tlEl = document.getElementById("timeline");
  tlEl.innerHTML = "";
  day.stops.forEach(function (stop) {
    const tagsHtml = (stop.tags || [])
      .map(function (t) {
        const def = TAG_LABEL[t];
        if (!def) return "";
        return '<span class="tag ' + def.cls + '">' + def.emoji + " " + def.text + "</span>";
      })
      .join("");

    const photoHtml = stop.photo
      ? '<div class="polaroid"><img src="' + stop.photo +
        '" alt="' + stop.name + '" loading="lazy" ' +
        'onerror="this.parentElement.style.display=\'none\'">' +
        '<span class="pcredit">📷 ' + (stop.credit || "") + "</span></div>"
      : "";

    const div = document.createElement("div");
    div.className = "stop";
    div.innerHTML =
      '<div class="scard">' +
      '<div class="stime">' + stop.time + "</div>" +
      '<p class="sname">' + stop.name + "</p>" +
      photoHtml +
      '<p class="scom">' + stop.comment + "</p>" +
      (tagsHtml ? '<div class="tags">' + tagsHtml + "</div>" : "") +
      "</div>";
    tlEl.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", init);
