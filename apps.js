(function (global) {
  "use strict";

  const bouquets = global.BouquetEngine.BOUQUETS;

  function isBouquetEnabled(bouquet) {
    if (!bouquet) return false;
    if (global.ADVENT_ONLY_DAY_1 && bouquet.day !== 1) return false;
    if (bouquet.enabled === false) return false;
    return !global.ADVENT_LOCK_BOUQUETS || bouquet.enabled === true;
  }

  function read(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  const APPS = {
    calendar: {
      title: "Calendrier de l'avent",
      icon: "★",
      width: 430,
      height: 330,
      build: function (body, api) {
        body.innerHTML =
          '<div class="letter-paper">' +
          '<h2>Le calendrier de Cécile</h2>' +
          "<p>" + (global.ADVENT_ONLY_DAY_1 ? "Le jour 1 est accessible pour l'instant, les autres cases sont bloquées." : "Les 24 cases sont toujours là, avec leurs bouquets, leurs mots et leurs petits secrets.") + "</p>" +
          '<p>Tu peux rouvrir le calendrier quand tu veux, puis revenir ici.</p>' +
          '<button class="win-button" data-act="calendar">Rouvrir le calendrier ♥</button>' +
          "</div>";
        body.querySelector('[data-act="calendar"]').addEventListener("click", function () {
          if (window.AdventCalendar) {
            window.AdventCalendar.show();
            api.toast("Calendrier rouvert ♥");
          } else {
            api.toast("Le calendrier n'est pas disponible.");
          }
        });
      }
    },

    explorer: {
      title: "Mes bouquets",
      icon: "▤",
      width: 680,
      height: 470,
      build: function (body, api) {
        body.innerHTML =
          '<div class="toolbar"><span class="path">Bureau \\ Mes bouquets</span>' +
          '<button class="win-button" data-tool="refresh">Actualiser</button></div>' +
          '<div class="file-grid"></div>';
        const grid = body.querySelector(".file-grid");

        bouquets.forEach((b, i) => {
          if (!isBouquetEnabled(b)) return;
          const card = document.createElement("div");
          card.className = "file-card";
          card.tabIndex = 0;
          card.innerHTML =
            '<div class="fc-top"><span class="fc-glyph" style="color:' + b.accent + '">' + b.icon + "</span>" +
            "<span class=\"fc-name\">" + b.file + "</span></div>" +
            '<div class="fc-story">' + b.story + "</div>";
          card.addEventListener("dblclick", () => api.openApp("bouquet", { index: i }));
          card.addEventListener("keydown", (e) => {
            if (e.key === "Enter") api.openApp("bouquet", { index: i });
          });
          grid.appendChild(card);
        });

        const secret = document.createElement("div");
        secret.className = "file-card";
        secret.hidden = read("cecile-secret-found", "0") !== "1";
        secret.innerHTML =
          '<div class="fc-top"><span class="fc-glyph" style="color:#ff8fa8">♥</span>' +
          '<span class="fc-name">un_secret.txt</span></div>' +
          '<div class="fc-story">Un fichier qui n\'apparaît que si tu connais le code…</div>';
        secret.addEventListener("dblclick", () => api.openApp("secret"));
        grid.appendChild(secret);

        function onSecret() {
          secret.hidden = false;
          write("cecile-secret-found", "1");
          api.toast("un_secret.txt est apparu ♥");
        }
        document.addEventListener("cecile:secret", onSecret);

        body.querySelector('[data-tool="refresh"]').addEventListener("click", () => {
          api.toast("Liste actualisée ♥");
        });

        return function () { document.removeEventListener("cecile:secret", onSecret); };
      }
    },

    bouquet: {
      title: "Bouquet",
      icon: "✿",
      width: 760,
      height: 560,
      build: function (body, api) {
        const index = Math.max(0, Math.min(bouquets.length - 1, Number((api.args && api.args.index) || 0)));
        const bouquet = bouquets[index];
        body.classList.add("flush");
        if (!isBouquetEnabled(bouquet)) {
          body.innerHTML =
            '<div class="letter-paper">' +
            "<h2>Bouquet bloqué</h2>" +
            "<p>Ce bouquet est pour l'instant bloqué.</p>" +
            "</div>";
          api.setTitle("Bouquet — bloqué");
          return;
        }
        const controller = global.BouquetEngine.mount({ container: body, index: index, message: bouquet.message, showControls: false, showNav: false, creatures: false, plain: true });
        api.setTitle("Bouquet — " + bouquet.name);
        return function () { controller.destroy(); };
      }
    },

    journal: {
      title: "Journal de Cécile",
      icon: "✎",
      width: 580,
      height: 440,
      build: function (body, api) {
        body.innerHTML =
          '<div class="journal-paper">' +
          '<h1 class="app-heading">Journal de Cécile</h1>' +
          '<p class="app-sub">Un petit carnet rien que pour toi. Tout est enregistré automatiquement.</p>' +
          '<textarea spellcheck="false" placeholder="Écris ce que tu veux, Cécile…"></textarea>' +
          '<div class="journal-foot"><span class="save-state">Prêt ♥</span>' +
          '<button class="win-button" data-act="clear">Effacer</button></div></div>';
        const area = body.querySelector("textarea");
        const state = body.querySelector(".save-state");
        area.value = read("cecile-journal", "");

        area.addEventListener("input", () => {
          write("cecile-journal", area.value);
          state.textContent = "Enregistré ♥";
        });
        body.querySelector('[data-act="clear"]').addEventListener("click", () => {
          if (!area.value || confirm("Effacer tout le journal ?")) {
            area.value = "";
            write("cecile-journal", "");
            state.textContent = "Carnet neuf ♥";
          }
        });
      }
    },

    game: {
      title: "Chasse aux cœurs",
      icon: "♥",
      width: 520,
      height: 430,
      build: function (body, api) {
        body.innerHTML =
          '<h1 class="app-heading">Chasse aux cœurs</h1>' +
          '<p class="app-sub">Attrape un maximum de cœurs en 30 secondes.</p>' +
          '<div class="game-top"><span class="game-stat">Score : <b class="score">0</b></span>' +
          '<span class="game-stat">Record : <b class="best">' + read("cecile-best", "0") + "</b></span>" +
          '<span class="game-stat">Temps : <b class="time">30</b>s</span>' +
          '<button class="win-button" data-act="start">Commencer</button></div>' +
          '<div id="game-area"></div><div class="game-msg">Clique sur les cœurs ♥</div>';

        const area = body.querySelector("#game-area");
        const scoreEl = body.querySelector(".score");
        const bestEl = body.querySelector(".best");
        const timeEl = body.querySelector(".time");
        const msg = body.querySelector(".game-msg");
        const startBtn = body.querySelector('[data-act="start"]');
        let score = 0, left = 30, spawnTimer = 0, clockTimer = 0, running = false;

        function spawn() {
          const heart = document.createElement("span");
          heart.className = "falling-heart";
          heart.textContent = "♥";
          heart.style.left = (6 + Math.random() * 88) + "%";
          heart.style.fontSize = (18 + Math.random() * 16) + "px";
          heart.addEventListener("click", () => {
            if (!running) return;
            score++;
            scoreEl.textContent = score;
            heart.remove();
          });
          heart.addEventListener("animationend", () => heart.remove());
          area.appendChild(heart);
        }

        function stop() {
          running = false;
          clearInterval(spawnTimer);
          clearInterval(clockTimer);
          startBtn.textContent = "Rejouer";
          const best = Math.max(Number(bestEl.textContent) || 0, score);
          bestEl.textContent = best;
          write("cecile-best", String(best));
          msg.textContent = score >= 20 ? "Tu es incroyable ♥♥♥" : "Encore un tour ? ♥";
        }

        startBtn.addEventListener("click", () => {
          area.innerHTML = "";
          score = 0;
          left = 30;
          scoreEl.textContent = "0";
          timeEl.textContent = "30";
          running = true;
          startBtn.textContent = "En cours…";
          msg.textContent = "Allez, attrape-les !";
          spawnTimer = setInterval(spawn, 520);
          clockTimer = setInterval(() => {
            left--;
            timeEl.textContent = left;
            if (left <= 0) stop();
          }, 1000);
          spawn();
        });

        return function () {
          clearInterval(spawnTimer);
          clearInterval(clockTimer);
        };
      }
    },

    rubik: {
      title: "Rubik 3×3",
      icon: "◫",
      width: 720,
      height: 560,
      build: function (body, api) {
        return global.RubikApp.build(body, api);
      }
    },

    music: {
      title: "Lecteur de musique",
      icon: "♫",
      width: 620,
      height: 530,
      build: function (body, api) {
        let active = 0;
        const localUrls = [];
        const links = [1, 2, 3].map((n) => read("cecile-playlist-" + n, ""));

        body.innerHTML =
          '<div class="music-tabs">' +
          '<button class="win-button selected" data-slot="0">Playlist 1</button>' +
          '<button class="win-button" data-slot="1">Playlist 2</button>' +
          '<button class="win-button" data-slot="2">Playlist 3</button></div>' +
          '<div class="music-stage">' +
          '<div class="music-empty"><div class="empty-glyph">♫</div>' +
          '<p>Colle le lien de ta playlist Spotify ci-dessous, puis appuie sur lecture dans le lecteur.</p></div>' +
          '<div class="spotify-box"></div>' +
          '<div class="link-row"><input type="text" class="spotify-input" placeholder="https://open.spotify.com/playlist/…">' +
          '<button class="win-button" data-act="save">Lier</button></div></div>' +
          '<div class="music-local"><div class="local-head"><b>Musiques en local</b>' +
          '<label class="win-button file-label">Ajouter des fichiers<input type="file" class="local-file" accept="audio/*" multiple hidden></label></div>' +
          '<div class="local-list"><span class="local-empty">Aucun fichier ajouté pour l\'instant.</span></div>' +
          '<audio class="local-audio" controls></audio></div>';

        const empty = body.querySelector(".music-empty");
        const box = body.querySelector(".spotify-box");
        const input = body.querySelector(".spotify-input");
        const audio = body.querySelector(".local-audio");
        const list = body.querySelector(".local-list");

        function embedUrl(value) {
          const match = String(value).match(/playlist\/([A-Za-z0-9]+)/);
          if (match) return "https://open.spotify.com/embed/playlist/" + match[1] + "?utm_source=generator";
          if (/^spotify:playlist:/.test(value)) {
            return "https://open.spotify.com/embed/playlist/" + value.split(":")[2] + "?utm_source=generator";
          }
          return null;
        }

        function paint() {
          const link = links[active];
          body.querySelectorAll(".music-tabs .win-button").forEach((b) => {
            b.classList.toggle("selected", Number(b.dataset.slot) === active);
          });
          input.value = link;
          const src = link && embedUrl(link);
          empty.hidden = !!src;
          box.innerHTML = src
            ? '<iframe class="spotify-frame" src="' + src + '" width="100%" height="152" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe><a class="spotify-open" target="_blank" rel="noopener" href="' + link + '">Ouvrir dans Spotify ↗</a>'
            : "";
        }

        body.querySelector(".music-tabs").addEventListener("click", (e) => {
          const btn = e.target.closest("[data-slot]");
          if (!btn) return;
          active = Number(btn.dataset.slot);
          paint();
        });

        body.querySelector('[data-act="save"]').addEventListener("click", () => {
          const value = input.value.trim();
          if (!value) {
            links[active] = "";
          } else if (!embedUrl(value)) {
            api.toast("Ce lien ne ressemble pas à une playlist Spotify");
            return;
          } else {
            links[active] = value;
          }
          write("cecile-playlist-" + (active + 1), links[active]);
          paint();
          api.toast(links[active] ? "Playlist enregistrée ♥" : "Playlist retirée");
        });

        body.querySelector(".local-file").addEventListener("change", (e) => {
          const files = Array.from(e.target.files || []);
          if (!files.length) return;
          files.forEach((file) => {
            const url = URL.createObjectURL(file);
            localUrls.push(url);
            const item = document.createElement("button");
            item.className = "win-button local-track";
            item.textContent = "♫  " + file.name;
            item.addEventListener("click", () => {
              audio.src = url;
              audio.play().catch(function () {});
            });
            list.appendChild(item);
          });
          const placeholder = list.querySelector(".local-empty");
          if (placeholder) placeholder.remove();
          if (!audio.src) {
            audio.src = localUrls[0];
            list.querySelector(".local-track").click();
          }
          api.toast(files.length + " musique(s) ajoutée(s) ♥");
        });

        paint();
        return function () {
          localUrls.forEach((url) => URL.revokeObjectURL(url));
          audio.pause();
        };
      }
    },

    letter: {
      title: "Lettre pour Cécile",
      icon: "✉",
      width: 560,
      height: 470,
      build: function (body, api) {
        body.innerHTML =
          '<div class="letter-paper">' +
          "<h2>Ma chère Cécile,</h2>" +
          "<p>Si tu as trouvé ce petit bureau, c'est que tu as eu la curiosité d'ouvrir chaque chose. Je l'ai fait pour toi, pendant les soirs où je pensais à toi.</p>" +
          "<p>Il y a vingt-quatre bouquets, vingt-quatre façons de te dire la même chose : que je t'aime fort. Certains sont simples, d'autres débordent — comme nos journées.</p>" +
          '<button class="win-button" data-act="more">Révéler la suite ♥</button>' +
          '<div class="letter-hidden" hidden>' +
          "<p>Merci pour les rires, les discussions qui finissent tard, et les petits riens qui deviennent de grands souvenirs. Je garde tout ça précieusement.</p>" +
          "<p>Je t'aime fort, aujourd'hui et tous les autres jours.</p>" +
          '<div class="letter-sign">Toujours à toi ♥</div></div></div>';
        body.querySelector('[data-act="more"]').addEventListener("click", (e) => {
          body.querySelector(".letter-hidden").hidden = false;
          e.target.remove();
          api.toast("♥");
        });
      }
    },

    settings: {
      title: "Apparence",
      icon: "⚙",
      width: 430,
      height: 350,
      build: function (body) {
        const themes = [
          { id: "rose", label: "Rose poudré", colors: "linear-gradient(135deg,#6c4a86,#160e27)" },
          { id: "night", label: "Nuit étoilée", colors: "linear-gradient(135deg,#24406b,#080c1e)" },
          { id: "sun", label: "Soleil d'automne", colors: "linear-gradient(135deg,#a8622f,#21120f)" },
          { id: "mint", label: "Menthe fraîche", colors: "linear-gradient(135deg,#3d7d6a,#0c1d19)" }
        ];
        const current = read("cecile-theme", "rose");
        body.innerHTML =
          '<h1 class="app-heading">Apparence du bureau</h1>' +
          '<p class="app-sub">Choisis l\'ambiance qui te plaît. Le fond changera pour toi.</p>' +
          '<div class="theme-grid"></div>' +
          '<div class="settings-note">Astuce : écris « caca » n\'importe où sur le bureau pour faire apparaître un fichier caché…</div>';
        const grid = body.querySelector(".theme-grid");

        themes.forEach((t) => {
          const chip = document.createElement("div");
          chip.className = "theme-chip" + (t.id === current ? " selected" : "");
          chip.innerHTML = '<div class="swatch" style="background:' + t.colors + '"></div><div>' + t.label + "</div>";
          chip.addEventListener("click", () => {
            document.body.dataset.theme = t.id;
            write("cecile-theme", t.id);
            grid.querySelectorAll(".theme-chip").forEach((c) => c.classList.remove("selected"));
            chip.classList.add("selected");
          });
          grid.appendChild(chip);
        });
      }
    },

    secret: {
      title: "un_secret.txt",
      icon: "♥",
      width: 430,
      height: 300,
      build: function (body) {
        body.innerHTML =
          '<div class="letter-paper"><h2>Tu as trouvé ♥</h2>' +
          "<p>Dans le désordre des jours, j'ai voulu te laisser quelque chose de simple : un bureau, des fleurs, et ce mot.</p>" +
          "<p>Si un jour tu doutes, reviens ouvrir les vingt-quatre bouquets. Ils te diront tous la même chose.</p>" +
          '<div class="letter-sign">Je t\'aime fort, Cécile.</div></div>';
      }
    }
  };

  global.CecileApps = APPS;
})(window);
