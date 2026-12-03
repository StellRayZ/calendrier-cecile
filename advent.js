(function (global) {
  "use strict";

  if (!global.ADVENT_DATA) return;

  const DAY_MS = 24 * 60 * 60 * 1000;
  const STORAGE_OPENED = "cecile-advent-opened";
  const STORAGE_DONE = "cecile-advent-desktop";
  const STORAGE_PREVIEW = "cecile-advent-preview";
  const FORCE_ALL_OPEN = false;
  const ONLY_DAY_1 = global.ADVENT_ONLY_DAY_1 !== false;

  const advent = document.getElementById("advent");
  const grid = document.getElementById("advent-grid");
  const sub = document.getElementById("advent-sub");
  const openCount = document.getElementById("advent-open-count");
  const bureauBtn = document.getElementById("advent-bureau");
  const installBtn = document.getElementById("advent-install");
  const infoBtn = document.getElementById("advent-info");
  const gift = document.getElementById("gift");
  const giftDay = document.getElementById("gift-day");
  const giftTitle = document.getElementById("gift-title");
  const giftIntro = document.getElementById("gift-intro");
  const giftBody = document.getElementById("gift-body");
  const giftFoot = document.getElementById("gift-foot");
  const giftClose = document.getElementById("gift-close");
  const toastEl = document.getElementById("advent-toast");

  const data = global.ADVENT_DATA;
  const days = Array.isArray(data.days) ? data.days : [];
  const byDay = new Map(days.map(function (d) { return [Number(d.day), d]; }));

  let cleanup = null;
  let toastTimer = 0;
  let installPrompt = null;

  function readOpened() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_OPENED) || "[]");
      const nums = (Array.isArray(raw) ? raw : []).map(Number).filter(function (n) { return Number.isFinite(n); });
      return new Set(nums);
    } catch (e) {
      return new Set();
    }
  }

  function saveOpened(set) {
    try {
      localStorage.setItem(STORAGE_OPENED, JSON.stringify(Array.from(set).sort(function (a, b) { return a - b; })));
    } catch (e) {}
  }

  function isPreview() {
    try {
      return localStorage.getItem(STORAGE_PREVIEW) === "1";
    } catch (e) {
      return false;
    }
  }

  function hasDesktop() {
    try {
      return localStorage.getItem(STORAGE_DONE) === "1";
    } catch (e) {
      return false;
    }
  }

  function unlockAt(day) {
    return new Date(data.year, 11, day, 0, 0, 0, 0);
  }

  function isUnlocked(day, now) {
    if (ONLY_DAY_1) return day === 1;
    if (day === 4) return true;
    return FORCE_ALL_OPEN || isPreview() || now.getTime() >= unlockAt(day).getTime();
  }

  function isToday(day, now) {
    const d = unlockAt(day);
    return now.getFullYear() === d.getFullYear() &&
      now.getMonth() === d.getMonth() &&
      now.getDate() === d.getDate();
  }

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }

  function doorLabel(def, unlocked) {
    if (!unlocked) return ONLY_DAY_1 ? "bloqué" : "ouvre le " + def.day + " déc.";
    return def.title || "";
  }

  function render(openedSet) {
    const now = new Date();
    const opened = openedSet || readOpened();
    const start = unlockAt(1);
    const end = new Date(data.year, 11, 25, 0, 0, 0, 0);
    const count = days.filter(function (d) { return opened.has(Number(d.day)); }).length;

    if (openCount) openCount.textContent = String(count);

    if (sub) {
      if (ONLY_DAY_1) {
        sub.textContent = "Seul le jour 1 est accessible pour l'instant.";
      } else if (FORCE_ALL_OPEN) {
        sub.textContent = "Toutes les cases sont ouvertes. Une fleur par jour, jusqu'au bouquet final.";
      } else if (now.getTime() < start.getTime()) {
        const left = Math.max(1, Math.ceil((start.getTime() - now.getTime()) / DAY_MS));
        sub.textContent = left <= 1
          ? "Le calendrier s'ouvre demain. Une case par jour, jusqu'à Noël."
          : "Le calendrier s'ouvre dans " + left + " jours. Une case par jour, jusqu'à Noël.";
      } else if (now.getTime() < end.getTime()) {
        sub.textContent = isToday(24, now)
          ? "Dernière case. Tu peux encore ouvrir les jours passés si tu en as manqué."
          : "Une case par jour, jusqu'à Noël. Les jours passés restent ouverts si tu veux rattraper.";
      } else {
        sub.textContent = "Joyeux Noël, Cécile. Toutes les cases sont ouvertes.";
      }
    }

    if (bureauBtn) bureauBtn.hidden = ONLY_DAY_1 || !(opened.has(24) || hasDesktop());

    if (!grid) return;
    grid.innerHTML = "";

    days.forEach(function (def) {
      const day = Number(def.day);
      const unlocked = isUnlocked(day, now);
      const open = opened.has(day);
      const today = unlocked && isToday(day, now);

      const door = document.createElement("button");
      door.type = "button";
      door.className = "advent-door";
      door.dataset.day = String(day);
      door.setAttribute("aria-label", "Jour " + day + " : " + (unlocked ? (def.title || "cadeau") : "bloqué"));
      door.setAttribute("aria-disabled", unlocked ? "false" : "true");
      door.title = unlocked ? (def.title || "") : (ONLY_DAY_1 ? "Cette case est bloquée pour l'instant" : "Cette case s'ouvrira le " + day + " décembre");

      if (!unlocked) door.classList.add("is-locked");
      if (open) door.classList.add("is-open");
      if (unlocked && !today) door.classList.add("is-past");
      if (today) door.classList.add("is-today");

      const num = document.createElement("span");
      num.className = "door-num";
      num.textContent = String(day);
      door.appendChild(num);

      const label = document.createElement("span");
      label.className = "door-label";
      label.textContent = doorLabel(def, unlocked);
      door.appendChild(label);

      if (today && !open) {
        const badge = document.createElement("span");
        badge.className = "door-badge";
        badge.textContent = "aujourd'hui";
        door.appendChild(badge);
      }

      grid.appendChild(door);
    });
  }

  function cleanupCurrent() {
    if (typeof cleanup === "function") {
      try { cleanup(); } catch (e) { console.error(e); }
    }
    cleanup = null;
  }

  function formatDate(date) {
    return date.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  function formatGiftDay(def) {
    const date = formatDate(unlockAt(def.day));
    const code = def.dayCode || def.code || ("J" + def.day + "-" + unlockAt(def.day).getFullYear() + "-" + String(unlockAt(def.day).getMonth() + 1).padStart(2, "0") + "-" + String(unlockAt(def.day).getDate()).padStart(2, "0"));
    return "Jour " + def.day + " / 24 · " + date + " · code " + code;
  }

  function setGiftHeader(dayText, title, intro) {
    giftDay.textContent = dayText;
    giftTitle.textContent = title || "";
    giftIntro.textContent = intro || "";
    giftIntro.hidden = !intro;
  }

  function appApi(host, args, nested) {
    return {
      args: args || {},
      openApp: function (id, nextArgs) { renderApp(id, nextArgs || {}, true); },
      toast: toast,
      setTitle: function (title) {
        if (nested && title) giftTitle.textContent = title;
      }
    };
  }

  function renderApp(appId, args, nested) {
    cleanupCurrent();
    const app = global.CecileApps && global.CecileApps[appId];
    giftBody.innerHTML = "";
    giftBody.className = "gift-body gift-app";
    if (!app) {
      giftBody.textContent = "Ce cadeau n'est pas disponible pour l'instant.";
      return;
    }
    if (nested) giftTitle.textContent = app.title || giftTitle.textContent;
    try {
      cleanup = app.build(giftBody, appApi(giftBody, args, nested)) || null;
    } catch (e) {
      console.error(e);
      giftBody.textContent = "Ce cadeau a eu un petit souci. Ferme et rouvre la case ♥";
    }
  }

  function clearFoot() {
    giftFoot.innerHTML = "";
  }

  function addFootButton(label, className, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "advent-btn " + (className || "");
    btn.textContent = label;
    btn.addEventListener("click", onClick);
    giftFoot.appendChild(btn);
    return btn;
  }

  function renderNote(def) {
    const note = document.createElement("div");
    note.className = "gift-note";
    note.textContent = def.text || "";
    const heart = document.createElement("span");
    heart.className = "note-heart";
    heart.textContent = "♥";
    note.appendChild(heart);
    giftBody.appendChild(note);
  }

  function renderRiddle(def) {
    const wrap = document.createElement("div");
    wrap.className = "gift-riddle";

    const glyph = document.createElement("span");
    glyph.className = "riddle-glyph";
    glyph.textContent = "?";

    const text = document.createElement("p");
    text.textContent = def.text || "";

    const reveal = document.createElement("button");
    reveal.type = "button";
    reveal.className = "advent-btn";
    reveal.textContent = "Voir la réponse";

    const answer = document.createElement("div");
    answer.className = "riddle-answer";
    answer.textContent = def.answer || "";
    answer.hidden = true;

    reveal.addEventListener("click", function () {
      answer.hidden = false;
      reveal.hidden = true;
    });

    wrap.appendChild(glyph);
    wrap.appendChild(text);
    wrap.appendChild(reveal);
    wrap.appendChild(answer);
    giftBody.appendChild(wrap);
  }

  function renderSouvenir(def) {
    const wrap = document.createElement("div");
    wrap.className = "gift-souvenir";

    const glyph = document.createElement("span");
    glyph.className = "souvenir-glyph";
    glyph.textContent = def.glyph || "❀";

    const text = document.createElement("p");
    text.textContent = def.text || "";

    wrap.appendChild(glyph);
    wrap.appendChild(text);
    giftBody.appendChild(wrap);
  }

  function renderFinal(def) {
    const wrap = document.createElement("div");
    wrap.className = "gift-final";

    const heart = document.createElement("div");
    heart.className = "final-heart";
    heart.textContent = "♥";

    const text = document.createElement("p");
    text.textContent = def.text || "";

    wrap.appendChild(heart);
    wrap.appendChild(text);
    giftBody.appendChild(wrap);
  }

  function markOpened(day) {
    const num = Number(day);
    if (!Number.isFinite(num)) return;
    const opened = readOpened();
    if (!opened.has(num)) {
      opened.add(num);
      saveOpened(opened);
      render(opened);
    }
  }

  function openGift(def, opts) {
    const options = opts || {};
    cleanupCurrent();
    gift.hidden = false;
    giftBody.className = "gift-body";
    giftBody.innerHTML = "";
    clearFoot();

    if (options.info) {
      setGiftHeader("Le calendrier", def.title, def.intro);
    } else {
      setGiftHeader(formatGiftDay(def), def.title, def.kind === "app" ? "" : def.intro);
      markOpened(Number(def.day));
    }

    if (def.kind === "app") {
      renderApp(def.appId, def.args || {}, false);
    } else if (def.kind === "riddle") {
      renderRiddle(def);
    } else if (def.kind === "souvenir") {
      renderSouvenir(def);
    } else if (def.kind === "desktop") {
      renderFinal(def);
      addFootButton("Entrer dans le bureau ♥", "gold", enterDesktop);
    } else {
      renderNote(def);
    }

    addFootButton("Fermer", "ghost", closeGift);
    gift.querySelector(".gift-card").scrollTop = 0;
  }

  function openInfo() {
    openGift({
      title: "Comment ça marche ?",
      intro: ONLY_DAY_1 ? "Seul le jour 1 est accessible pour l'instant." : "Une case s'ouvre chaque jour à minuit, du 1er au 24 décembre.",
      kind: "note",
      text: ONLY_DAY_1 ? "Les autres cases sont bloquées pour l'instant. Pour installer l'appli : sur iPhone, bouton Partager puis « Sur l'écran d'accueil ». Sur Android, menu puis « Installer l'application »." : "Si tu rates un jour, aucun souci : les cases passées restent ouvertes. Le 24 décembre, le bureau complet se débloque avec tous les bouquets, la lettre, la musique, le journal et les jeux.\n\nPour installer l'appli : sur iPhone, bouton Partager puis « Sur l'écran d'accueil ». Sur Android, menu puis « Installer l'application »."
    }, { info: true });
  }

  function closeGift() {
    gift.hidden = true;
    cleanupCurrent();
    giftBody.innerHTML = "";
    giftBody.className = "gift-body";
    clearFoot();
  }

  function show() {
    advent.hidden = false;
    document.body.classList.add("advent-open");
    advent.scrollTop = 0;
    render();
  }

  function hide() {
    advent.hidden = true;
    document.body.classList.remove("advent-open");
    closeGift();
  }

  function enterDesktop() {
    try { localStorage.setItem(STORAGE_DONE, "1"); } catch (e) {}
    markOpened(24);
    hide();
    document.dispatchEvent(new CustomEvent("cecile:open-desktop", { bubbles: true }));
  }

  grid.addEventListener("click", function (e) {
    const door = e.target.closest(".advent-door");
    if (!door) return;
    const day = Number(door.dataset.day);
    const def = byDay.get(day);
    if (!def) return;
    if (!isUnlocked(day, new Date())) {
      toast(ONLY_DAY_1 ? "Cette case est bloquée pour l'instant" : "Cette case s'ouvrira le " + day + " décembre");
      return;
    }
    openGift(def);
  });

  giftClose.addEventListener("click", closeGift);
  gift.addEventListener("click", function (e) {
    if (e.target === gift) closeGift();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !gift.hidden) closeGift();
  });

  bureauBtn.addEventListener("click", enterDesktop);
  infoBtn.addEventListener("click", openInfo);

  const homeBtn = document.getElementById("advent-home");
  if (homeBtn) {
    homeBtn.addEventListener("click", function () {
      if (global.CecilePhone) global.CecilePhone.showHome();
    });
  }

  if (installBtn) {
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      installPrompt = e;
      installBtn.hidden = false;
    });
    installBtn.addEventListener("click", function () {
      if (!installPrompt) return;
      installPrompt.prompt();
      installPrompt.userChoice.finally(function () {
        installPrompt = null;
        installBtn.hidden = true;
      });
    });
    window.addEventListener("appinstalled", function () {
      installBtn.hidden = true;
      toast("L'appli est installée ♥");
    });
  }

  // Nettoie les anciens service workers / caches qui forçaient le Ctrl+F5.
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (reg) { reg.unregister(); });
    }).catch(function () {});
    if (global.caches && caches.keys) {
      caches.keys().then(function (keys) {
        keys.forEach(function (key) { caches.delete(key); });
      }).catch(function () {});
    }
  }

  global.AdventCalendar = {
    show: show,
    hide: hide,
    render: render,
    open: function (day) {
      const def = byDay.get(Number(day));
      if (def && isUnlocked(def.day, new Date())) openGift(def);
    }
  };

  function hasJoined() { return false; }

  function isPhoneLayout() {
    return true;
  }

  if (hasJoined() && !isPhoneLayout()) show();

  global.addEventListener("cecile:joined", function () {
    if (!isPhoneLayout()) show();
  });
})(window);
