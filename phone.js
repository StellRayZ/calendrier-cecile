(function (global) {
  "use strict";

  const STORAGE_JOINED = "cecile-joined";
  const TARGET_MONTH = 7;
  const TARGET_DAY = 13;
  const MONTHS = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];
  const SHORT_MONTHS = ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];

  const TILES = [
    { id: "calendar", label: "Calendrier", glyph: "★", bg: "linear-gradient(145deg,#ffd166,#e0a83e)" },
    { id: "explorer", label: "Bouquets", glyph: "▤", bg: "linear-gradient(145deg,#ff9fbe,#d9668c)" },
    { id: "journal", label: "Journal", glyph: "✎", bg: "linear-gradient(145deg,#a879d8,#7e55b6)" },
    { id: "music", label: "Musique", glyph: "♫", bg: "linear-gradient(145deg,#6d8bdb,#3f5aa8)" },
    { id: "letter", label: "Lettre", glyph: "✉", bg: "linear-gradient(145deg,#58a68c,#2f735f)" },
    { id: "game", label: "Cœurs", glyph: "♥", bg: "linear-gradient(145deg,#ff7d9c,#c94069)" },
    { id: "puzzle", label: "Puzzle", glyph: "▦", bg: "linear-gradient(145deg,#7cc7e0,#3f86b8)" },
    { id: "memory", label: "Memory", glyph: "❀", bg: "linear-gradient(145deg,#c7a4ff,#7e55b6)" },
    { id: "morpion", label: "Morpion", glyph: "◯", bg: "linear-gradient(145deg,#9bd6a5,#4f9c63)" },
    { id: "rubik", label: "Rubik", glyph: "◫", bg: "linear-gradient(145deg,#f0a35e,#c2682f)" },
    { id: "notre-date", label: "Notre date", glyph: "♥", bg: "linear-gradient(145deg,#ffc3d8,#b05a8e)" },
    { id: "settings", label: "Apparence", glyph: "⚙", bg: "linear-gradient(145deg,#8d8aa8,#555273)" }
  ];

  const DOCK_ITEMS = [
    { id: "dialer", label: "Téléphone", glyph: "☎" },
    { id: "messages", label: "Messages", glyph: "✉" },
    { id: "letter", label: "Cœur", glyph: "♥", heart: true },
    { id: "explorer", label: "Photos", glyph: "▤" },
    { id: "settings", label: "Réglages", glyph: "⚙" }
  ];

  const joinEl = document.getElementById("join");
  const monthsEl = document.getElementById("join-months");
  const daysEl = document.getElementById("join-days");
  const errorEl = document.getElementById("join-error");
  const submitBtn = document.getElementById("join-submit");
  const phoneEl = document.getElementById("phone");
  const gridEl = document.getElementById("phone-grid");
  const dockEl = document.getElementById("phone-dock");
  const appEl = document.getElementById("phone-app");
  const appBody = document.getElementById("phone-app-body");
  const appTitle = document.getElementById("phone-app-title");
  const phoneTime = document.getElementById("phone-time");

  let selectedMonth = 0;
  let selectedDay = 1;
  let joined = false;
  let cleanup = null;
  let toastTimer = 0;
  let callTimer = 0;

  const STORAGE_OPENED = "cecile-advent-opened";
  const RUBIK_PERMANENT_FROM = new Date(2026, 11, 3, 0, 0, 0, 0);
  const NOTRE_DATE_FROM = new Date(2026, 11, 13, 0, 0, 0, 0);

  function readOpenedDays() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_OPENED) || "[]");
      return new Set(Array.isArray(raw) ? raw.map(Number) : []);
    } catch (e) {
      return new Set();
    }
  }

  function isRubikUnlocked(now) {
    const date = now || new Date();
    if (date.getTime() >= RUBIK_PERMANENT_FROM.getTime()) return true;
    return readOpenedDays().has(2);
  }

  function isGameUnlocked(now) {
    const date = now || new Date();
    if (date.getTime() >= RUBIK_PERMANENT_FROM.getTime()) return true;
    return readOpenedDays().has(3);
  }

  function isPuzzleUnlocked() {
    return readOpenedDays().has(4);
  }

  function isMemoryUnlocked() {
    return readOpenedDays().has(5);
  }

  function isMorpionUnlocked() {
    return readOpenedDays().has(6);
  }

  function isExplorerUnlocked() {
    return readOpenedDays().has(7);
  }

  function isNotreDateUnlocked(now) {
    const date = now || new Date();
    return date.getTime() >= NOTRE_DATE_FROM.getTime() || readOpenedDays().has(13);
  }

  function isSettingsUnlocked() {
    return readOpenedDays().has(8);
  }

  function isTileUnlocked(id) {
    if (id === "calendar") return true;
    if (id === "explorer") return isExplorerUnlocked();
    if (id === "notre-date") return isNotreDateUnlocked();
    if (id === "settings") return isSettingsUnlocked();
    if (id === "rubik") return isRubikUnlocked();
    if (id === "game") return isGameUnlocked();
    if (id === "puzzle") return isPuzzleUnlocked();
    if (id === "memory") return isMemoryUnlocked();
    if (id === "morpion") return isMorpionUnlocked();
    return false;
  }

  function hasSeen(id) {
    try { return localStorage.getItem("cecile-" + id + "-seen") === "1"; } catch (e) { return false; }
  }

  function markSeen(id) {
    try { localStorage.setItem("cecile-" + id + "-seen", "1"); } catch (e) {}
  }

  function readJoined() { return false; }

  function saveJoined(value) {
    try { localStorage.removeItem(STORAGE_JOINED); } catch (e) {}
  }

  function isPhone() {
    return !!global.matchMedia && global.matchMedia("(max-width: 720px)").matches;
  }

  function toast(message) {
    const el = document.getElementById("advent-toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function buildMonths() {
    monthsEl.innerHTML = "";
    MONTHS.forEach(function (name, index) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "month-chip" + (index === selectedMonth ? " selected" : "");
      chip.textContent = SHORT_MONTHS[index];
      chip.setAttribute("aria-label", name);
      chip.addEventListener("click", function () {
        selectedMonth = index;
        selectedDay = 1;
        errorEl.hidden = true;
        buildMonths();
        buildDays();
      });
      monthsEl.appendChild(chip);
    });
  }

  function buildDays() {
    daysEl.innerHTML = "";
    const total = new Date(2025, selectedMonth + 1, 0).getDate();
    for (let day = 1; day <= total; day++) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "day-cell" + (day === selectedDay ? " selected" : "");
      cell.textContent = String(day);
      cell.setAttribute("aria-label", day + " " + MONTHS[selectedMonth]);
      cell.addEventListener("click", function () {
        selectedDay = day;
        errorEl.hidden = true;
        buildDays();
      });
      daysEl.appendChild(cell);
    }
  }

  function join() {
    if (selectedMonth !== TARGET_MONTH || selectedDay !== TARGET_DAY) {
      errorEl.hidden = false;
      return;
    }
    joined = true;
    saveJoined(true);
    errorEl.hidden = true;
    applyState();
    global.dispatchEvent(new CustomEvent("cecile:joined", { bubbles: true }));
    toast("Bienvenue dans ton petit monde, Cécile ♥");
  }

  function cleanupCurrent() {
    clearTimeout(callTimer);
    if (typeof cleanup === "function") {
      try { cleanup(); } catch (e) { console.error(e); }
    }
    cleanup = null;
  }

  const PHONE_APPS = {
    dialer: {
      title: "Téléphone",
      build: function (body, api) {
        body.innerHTML =
          '<div class="call-card">' +
          '<div class="call-avatar">♥</div>' +
          "<h2>Appel à Cécile</h2>" +
          "<p>Le seul numéro que je compose, c'est celui de ton cœur.</p>" +
          '<button type="button" class="call-btn" data-act="call" aria-label="Appeler">☎</button>' +
          '<div class="call-state"></div></div>';
        const state = body.querySelector(".call-state");
        body.querySelector('[data-act="call"]').addEventListener("click", function () {
          clearTimeout(callTimer);
          state.textContent = "Sonnerie… ♥";
          callTimer = setTimeout(function () {
            state.textContent = "Cécile décroche : je t'aime ♥";
            api.toast("♥");
          }, 1300);
        });
        return function () { clearTimeout(callTimer); };
      }
    },

    messages: {
      title: "Messages",
      build: function (body, api) {
        body.innerHTML =
          '<div class="messages-card">' +
          "<h2>Nos messages ♥</h2>" +
          '<div class="bubble-list">' +
          '<div class="bubble them">Tu fais quoi ce soir ?</div>' +
          '<div class="bubble me">Je pensais à toi, comme toujours ♥</div>' +
          '<div class="bubble them">J\'ai trouvé le petit calendrier… il y a une question bizarre.</div>' +
          '<div class="bubble me">Tu as trouvé la bonne date alors ♥</div>' +
          "</div>" +
          '<button type="button" class="win-button" data-act="letter">Ouvrir ma lettre ♥</button></div>';
        body.querySelector('[data-act="letter"]').addEventListener("click", function () {
          api.openApp("letter");
        });
      }
    },

    "notre-date": {
      title: "Notre date",
      build: function (body, api) {
        body.innerHTML =
          '<div class="date-card">' +
          "<h2>Notre date ♥</h2>" +
          '<div class="date-big">13 AOÛT</div>' +
          "<p>Le jour où on s'est mis ensemble. Depuis, chaque jour est un peu plus beau.</p>" +
          '<button type="button" class="win-button" data-act="replay">Revoir la question</button></div>';
        body.querySelector('[data-act="replay"]').addEventListener("click", function () {
          closeApp();
          joined = false;
          saveJoined(false);
          selectedMonth = 0;
          selectedDay = 1;
          errorEl.hidden = true;
          buildMonths();
          buildDays();
          applyState();
          api.toast("Retrouve la bonne date ♥");
        });
      }
    }
  };

  function openApp(id, args) {
    if (id === "calendar" && global.AdventCalendar) {
      global.AdventCalendar.show();
      return;
    }
    if (id === "rubik" || id === "puzzle" || id === "memory" || id === "morpion" || id === "explorer" || id === "notre-date" || id === "settings") markSeen(id);
    const app = PHONE_APPS[id] || (global.CecileApps && global.CecileApps[id]);
    if (!app) return;

    cleanupCurrent();
    appTitle.textContent = app.title || id;
    appBody.className = "phone-app-body" + (id === "bouquet" ? " flush" : "");
    appBody.innerHTML = "";
    appEl.hidden = false;
    try {
      cleanup = app.build(appBody, {
        args: args || {},
        openApp: openApp,
        toast: toast,
        setTitle: function (title) { appTitle.textContent = title; }
      }) || null;
    } catch (e) {
      console.error(e);
      appBody.textContent = "Cette application a eu un petit souci ♥";
    }
  }

  function closeApp() {
    cleanupCurrent();
    appEl.hidden = true;
    appBody.innerHTML = "";
    appBody.className = "phone-app-body";
    buildTiles();
  }

  function showHome() {
    closeApp();
    if (global.AdventCalendar) global.AdventCalendar.hide();
    if (joined) phoneEl.hidden = false;
  }

  function applyState() {
    joinEl.hidden = joined;
    document.body.classList.toggle("phone-mode", joined);
    document.body.classList.toggle("phone-only", joined);
    document.body.classList.toggle("desktop-mode", false);
    phoneEl.hidden = !joined;
    if (!joined) closeApp();
  }

  function buildTiles() {
    gridEl.innerHTML = "";
    TILES.forEach(function (tile) {
      const locked = !isTileUnlocked(tile.id);
      const fresh = (tile.id === "rubik" || tile.id === "puzzle" || tile.id === "memory" || tile.id === "morpion" || tile.id === "explorer" || tile.id === "notre-date" || tile.id === "settings") && !locked && !hasSeen(tile.id);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "phone-tile" + (locked ? " is-locked" : "") + (fresh ? " tile-fresh" : "");
      button.innerHTML =
        '<span class="tile-icon" style="background:' + tile.bg + '">' + tile.glyph +
          (locked ? '<span class="tile-lock" aria-hidden="true">🔒</span>' : "") +
        "</span>" +
        '<span class="tile-label">' + tile.label + "</span>" +
        (locked ? '<span class="tile-locked-text">Cadenas verrouillé</span>' : "");
      button.addEventListener("click", function () {
        if (locked) { toast("Cadenas verrouillé ♥"); return; }
        openApp(tile.id);
      });
      gridEl.appendChild(button);
    });

  }

  function buildMiniBouquets() { return null; }
  function buildDock() {
    DOCK_ITEMS.forEach(function (item) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "dock-btn" + (item.heart ? " dock-heart" : "") + " is-locked";
      button.innerHTML = item.glyph + '<span class="dock-lock" aria-hidden="true">🔒</span>';
      button.setAttribute("aria-label", item.label + " (verrouillé)");
      button.title = item.label + " (verrouillé)";
      button.addEventListener("click", function () { toast("Cadenas verrouillé ♥"); });
      dockEl.appendChild(button);
    });
  }

  function updateTime() {
    phoneTime.textContent = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  }

  submitBtn.addEventListener("click", join);
  joinEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.tagName !== "BUTTON") join();
  });
  document.getElementById("phone-back").addEventListener("click", closeApp);
  document.getElementById("phone-app-close").addEventListener("click", closeApp);

  try { localStorage.removeItem(STORAGE_JOINED); } catch (e) {}
  joined = readJoined();
  try { document.body.dataset.theme = document.body.dataset.theme || localStorage.getItem("cecile-theme") || "rose"; } catch (e) {}
  buildMonths();
  buildDays();
  buildTiles();
  buildDock();
  updateTime();
  setInterval(updateTime, 20000);
  applyState();

  if (global.matchMedia) {
    const query = global.matchMedia("(max-width: 720px)");
    if (query.addEventListener) query.addEventListener("change", applyState);
    else if (query.addListener) query.addListener(applyState);
  }

  global.CecilePhone = {
    openApp: openApp,
    closeApp: closeApp,
    showHome: showHome,
    toast: toast,
    join: join
  };
})(window);
