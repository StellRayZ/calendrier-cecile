(function () {
  "use strict";

  const apps = window.CecileApps;
  const bouquets = window.BouquetEngine.BOUQUETS;
  const desktop = document.getElementById("desktop");
  const windowsLayer = document.getElementById("windows");
  const taskButtons = document.getElementById("task-buttons");
  const startButton = document.getElementById("start-button");
  const startMenu = document.getElementById("start-menu");
  const startItems = startMenu.querySelector(".start-items");
  const clock = document.getElementById("clock");
  const toastEl = document.getElementById("toast");
  const shutdownEl = document.getElementById("shutdown");

  const records = [];
  let topZ = 20;
  let active = null;
  let toastTimer = 0;

  const desktopIcons = [
    { label: "Calendrier", glyph: "★", app: "calendar" },
    { label: "Mes bouquets", glyph: "▤", app: "explorer" },
    { label: "Lys blancs", glyph: bouquets[0].icon, app: "bouquet", args: { index: 0 } },
    { label: "Roses rouges", glyph: bouquets[1].icon, app: "bouquet", args: { index: 1 } },
    { label: "Tournesols", glyph: bouquets[2].icon, app: "bouquet", args: { index: 2 } },
    { label: "Pivoines", glyph: bouquets[3].icon, app: "bouquet", args: { index: 3 } },
    { label: "Lavande & bleuets", glyph: bouquets[4].icon, app: "bouquet", args: { index: 4 } },
    { label: "Tulipes", glyph: bouquets[5].icon, app: "bouquet", args: { index: 5 } },
    { label: "Journal", glyph: "✎", app: "journal" },
    { label: "Chasse aux cœurs", glyph: "♥", app: "game" },
    { label: "Rubik 3×3", glyph: "◫", app: "rubik" },
    { label: "Musique", glyph: "♫", app: "music" },
    { label: "Lettre", glyph: "✉", app: "letter" },
    { label: "Apparence", glyph: "⚙", app: "settings" }
  ];

  function toast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
  }

  function setTitle(record, title) {
    record.title = title;
    record.win.querySelector(".title-text").textContent = title;
    record.task.textContent = title;
  }

  function focus(record) {
    if (!record || record.minimized) return;
    active = record;
    records.forEach((r) => {
      r.win.classList.toggle("active", r === record);
      r.task.classList.toggle("active", r === record);
    });
    record.win.style.zIndex = ++topZ;
  }

  function focusTop() {
    const candidates = records.filter((r) => !r.minimized);
    focus(candidates[candidates.length - 1] || null);
  }

  function close(record) {
    if (record.cleanup) {
      try { record.cleanup(); } catch (e) { console.error(e); }
    }
    record.win.remove();
    record.task.remove();
    const i = records.indexOf(record);
    if (i >= 0) records.splice(i, 1);
    if (active === record) active = null;
    focusTop();
  }

  function minimize(record) {
    record.minimized = true;
    record.win.classList.add("minimized");
    record.task.classList.remove("active");
    if (active === record) active = null;
    focusTop();
  }

  function restore(record) {
    record.minimized = false;
    record.win.classList.remove("minimized");
    focus(record);
  }

  function openApp(id, args) {
    const app = apps[id];
    if (!app) return null;

    const win = document.createElement("div");
    win.className = "window";
    const maxW = Math.max(320, window.innerWidth - 24);
    const maxH = Math.max(200, window.innerHeight - 58);
    const width = Math.min(app.width || 560, maxW);
    const height = Math.min(app.height || 420, maxH);
    const offset = records.length % 7;
    win.style.width = width + "px";
    win.style.height = height + "px";
    win.style.left = Math.max(6, Math.min(window.innerWidth - width - 6, 90 + offset * 26)) + "px";
    win.style.top = Math.max(6, Math.min(window.innerHeight - height - 42, 34 + offset * 22)) + "px";
    win.innerHTML =
      '<div class="title-bar"><span class="title-icon">' + app.icon + "</span>" +
      '<span class="title-text">' + app.title + "</span>" +
      '<div class="title-buttons"><button data-act="min" title="Réduire">_</button>' +
      '<button data-act="max" title="Agrandir">□</button>' +
      '<button data-act="close" title="Fermer">×</button></div></div>' +
      '<div class="window-body"></div>';
    windowsLayer.appendChild(win);

    const task = document.createElement("button");
    task.className = "task-btn";
    task.textContent = app.title;
    taskButtons.appendChild(task);

    const record = {
      id: id,
      args: args,
      win: win,
      task: task,
      title: app.title,
      minimized: false,
      cleanup: null
    };

    const body = win.querySelector(".window-body");
    const api = {
      args: args,
      openApp: openApp,
      toast: toast,
      setTitle: function (title) { setTitle(record, title); }
    };

    try {
      record.cleanup = app.build(body, api) || null;
    } catch (e) {
      body.textContent = "Cette application a eu un petit souci ♥";
      console.error(e);
    }

    win.querySelector(".title-buttons").addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.dataset.act === "close") close(record);
      else if (btn.dataset.act === "min") minimize(record);
      else if (btn.dataset.act === "max") {
        const wasMax = win.classList.toggle("maximized");
        if (!wasMax) {
          win.style.left = Math.max(6, window.innerWidth - width - 6) + "px";
          win.style.top = "6px";
          win.style.width = width + "px";
          win.style.height = height + "px";
        }
        focus(record);
      }
    });

    const bar = win.querySelector(".title-bar");
    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || win.classList.contains("maximized")) return;
      const rect = win.getBoundingClientRect();
      const dx = e.clientX - rect.left;
      const dy = e.clientY - rect.top;
      bar.setPointerCapture(e.pointerId);
      focus(record);
      function move(ev) {
        win.style.left = Math.max(0, Math.min(window.innerWidth - 120, ev.clientX - dx)) + "px";
        win.style.top = Math.max(0, Math.min(window.innerHeight - 60, ev.clientY - dy)) + "px";
      }
      function up() {
        bar.removeEventListener("pointermove", move);
        bar.removeEventListener("pointerup", up);
      }
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", up);
    });

    win.addEventListener("pointerdown", () => focus(record));
    task.addEventListener("click", () => {
      if (record.minimized) restore(record);
      else if (active === record) minimize(record);
      else focus(record);
    });

    records.push(record);
    focus(record);
    return record;
  }

  function buildIcons() {
    const host = document.getElementById("icons");
    desktopIcons.forEach((def) => {
      const el = document.createElement("div");
      el.className = "icon";
      el.tabIndex = 0;
      el.innerHTML =
        '<span class="glyph">' + def.glyph + "</span>" +
        '<span class="label">' + def.label + "</span>";
      el.addEventListener("click", () => {
        host.querySelectorAll(".icon").forEach((i) => i.classList.remove("selected"));
        el.classList.add("selected");
      });
      el.addEventListener("dblclick", () => openApp(def.app, def.args));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter") openApp(def.app, def.args);
      });
      host.appendChild(el);
    });
  }

  function startItem(label, glyph, appId, args) {
    const item = document.createElement("div");
    item.className = "start-item";
    item.innerHTML = '<span class="si-glyph">' + glyph + "</span><span>" + label + "</span>";
    item.addEventListener("click", () => {
      openApp(appId, args);
      toggleStart(false);
    });
    startItems.appendChild(item);
  }

  function separator() {
    const sep = document.createElement("div");
    sep.className = "start-sep";
    startItems.appendChild(sep);
  }

  function buildStart() {
    startItem("Calendrier de l'avent", "★", "calendar");
    separator();
    startItem("Mes bouquets", "▤", "explorer");
    bouquets.forEach((b, i) => startItem(b.name, b.icon, "bouquet", { index: i }));
    separator();
    startItem("Journal de Cécile", "✎", "journal");
    startItem("Chasse aux cœurs", "♥", "game");
    startItem("Rubik 3×3", "◫", "rubik");
    startItem("Lecteur de musique", "♫", "music");
    startItem("Lettre pour Cécile", "✉", "letter");
    startItem("Apparence", "⚙", "settings");
    startItem("Fichier caché…", "♥", "secret");
    separator();
    const off = document.createElement("div");
    off.className = "start-item";
    off.innerHTML = '<span class="si-glyph">⏻</span><span>Éteindre…</span>';
    off.addEventListener("click", () => {
      toggleStart(false);
      shutdownEl.hidden = false;
    });
    startItems.appendChild(off);
  }

  function toggleStart(force) {
    const open = typeof force === "boolean" ? force : startMenu.hidden;
    startMenu.hidden = !open;
    startButton.classList.toggle("open", open);
  }

  function updateClock() {
    const now = new Date();
    const date = now.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });
    const time = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    clock.textContent = date + "  " + time;
  }

  let typed = "";

  function confetti() {
    for (let i = 0; i < 26; i++) {
      const h = document.createElement("span");
      h.className = "falling-heart confetti-heart";
      h.textContent = "♥";
      h.style.left = Math.random() * 100 + "%";
      h.style.fontSize = 14 + Math.random() * 18 + "px";
      h.style.zIndex = "9000";
      h.addEventListener("animationend", () => h.remove());
      desktop.appendChild(h);
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleStart(false);
      return;
    }
    if (e.key.length !== 1 || e.ctrlKey || e.altKey || e.metaKey) return;
    typed = (typed + e.key.toLowerCase()).slice(-4);
    if (typed === "caca") {
      typed = "";
      document.dispatchEvent(new CustomEvent("cecile:secret"));
      confetti();
      toast("Fichier secret déverrouillé ♥");
      openApp("secret");
    }
  });

  startButton.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleStart();
  });
  document.addEventListener("click", (e) => {
    if (!startMenu.hidden && !startMenu.contains(e.target)) toggleStart(false);
  });
  document.getElementById("restart-button").addEventListener("click", () => {
    shutdownEl.hidden = true;
  });

  window.addEventListener("resize", () => {
    records.forEach((r) => {
      const w = r.win.getBoundingClientRect();
      if (w.right > window.innerWidth) r.win.style.left = Math.max(4, window.innerWidth - w.width - 4) + "px";
      if (w.bottom > window.innerHeight - 34) r.win.style.top = Math.max(4, window.innerHeight - w.height - 38) + "px";
    });
  });

  try {
    document.body.dataset.theme = localStorage.getItem("cecile-theme") || "rose";
  } catch (e) {}

  buildIcons();
  buildStart();
  updateClock();
  setInterval(updateClock, 20000);

  window.CecileDesktop = {
    openApp: openApp,
    toast: toast
  };

  window.addEventListener("cecile:open-desktop", function () {
    if (document.body.classList.contains("phone-mode")) {
      if (window.CecilePhone) window.CecilePhone.showHome();
      toast("Bienvenue dans ton téléphone, Cécile ♥");
      return;
    }
    openApp("letter");
    toast("Bienvenue dans ton bureau, Cécile ♥");
  });
})();
