(function (global) {
  "use strict";

  const FACES = ["U", "R", "F", "D", "L", "B"];
  const COLORS = ["#f7f7f2", "#ef476f", "#43aa8b", "#ffd166", "#f78c2f", "#4d8fe0"];
  const FACE_INDEX = { U: 0, R: 1, F: 2, D: 3, L: 4, B: 5 };
  const MOVES = {
    U: { axis: "y", layer: 1, dir: -1 },
    D: { axis: "y", layer: -1, dir: 1 },
    R: { axis: "x", layer: 1, dir: -1 },
    L: { axis: "x", layer: -1, dir: 1 },
    F: { axis: "z", layer: 1, dir: -1 },
    B: { axis: "z", layer: -1, dir: 1 }
  };

  function solved() {
    const state = {};
    FACES.forEach((face) => {
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) state[face + r + c] = FACE_INDEX[face];
      }
    });
    return state;
  }

  function descriptor(key) {
    const face = key[0], r = Number(key[1]), c = Number(key[2]);
    if (face === "U") return { pos: [c - 1, 1, r - 1], normal: [0, 1, 0] };
    if (face === "D") return { pos: [c - 1, -1, 1 - r], normal: [0, -1, 0] };
    if (face === "F") return { pos: [c - 1, 1 - r, 1], normal: [0, 0, 1] };
    if (face === "B") return { pos: [1 - c, 1 - r, -1], normal: [0, 0, -1] };
    if (face === "R") return { pos: [1, 1 - r, 1 - c], normal: [1, 0, 0] };
    return { pos: [-1, 1 - r, c - 1], normal: [-1, 0, 0] };
  }

  function rotate(v, axis, dir) {
    const x = v[0], y = v[1], z = v[2];
    if (axis === "x") return dir === 1 ? [x, -z, y] : [x, z, -y];
    if (axis === "y") return dir === 1 ? [z, y, -x] : [-z, y, x];
    return dir === 1 ? [-y, x, z] : [y, -x, z];
  }

  function keyFrom(normal, pos) {
    if (normal[1] === 1) return "U" + (pos[2] + 1) + (pos[0] + 1);
    if (normal[1] === -1) return "D" + (1 - pos[2]) + (pos[0] + 1);
    if (normal[2] === 1) return "F" + (1 - pos[1]) + (pos[0] + 1);
    if (normal[2] === -1) return "B" + (1 - pos[1]) + (1 - pos[0]);
    if (normal[0] === 1) return "R" + (1 - pos[1]) + (1 - pos[2]);
    return "L" + (1 - pos[1]) + (pos[2] + 1);
  }

  function turn(state, token) {
    const face = token[0];
    const suffix = token.slice(1);
    const times = suffix === "2" ? 2 : suffix === "'" ? 3 : 1;
    const cfg = MOVES[face];
    const axisIndex = cfg.axis === "x" ? 0 : cfg.axis === "y" ? 1 : 2;

    for (let t = 0; t < times; t++) {
      const next = {};
      Object.keys(state).forEach((key) => {
        const d = descriptor(key);
        if (d.pos[axisIndex] === cfg.layer) {
          const nk = keyFrom(rotate(d.normal, cfg.axis, cfg.dir), rotate(d.pos, cfg.axis, cfg.dir));
          next[nk] = state[key];
        } else {
          next[key] = state[key];
        }
      });
      Object.keys(next).forEach((key) => { state[key] = next[key]; });
    }
  }

  function makeScramble(length) {
    const faces = "URFDLB".split("");
    const suffixes = ["", "'", "2"];
    const out = [];
    let previous = "";
    for (let i = 0; i < (length || 20); i++) {
      let face;
      do { face = faces[Math.floor(Math.random() * faces.length)]; } while (face === previous);
      previous = face;
      out.push(face + suffixes[Math.floor(Math.random() * suffixes.length)]);
    }
    return out.join(" ");
  }

  function formatTime(ms) {
    const seconds = ms / 1000;
    return seconds.toFixed(2) + " s";
  }

  function averageOfFive(times) {
    if (times.length < 5) return null;
    const last = times.slice(-5).slice().sort((a, b) => a - b);
    return (last[1] + last[2] + last[3]) / 3;
  }

  function build(body, api) {
    let cube = solved();
    let scrambleText = makeScramble(20);
    let mode = "ready";
    let inspectionLeft = 15;
    let startedAt = 0;
    let elapsed = 0;
    let timer = 0;
    let rotX = -18, rotY = 28;

    let times = [];
    try { times = JSON.parse(localStorage.getItem("cecile-rubik-times") || "[]"); } catch (e) { times = []; }
    if (!Array.isArray(times)) times = [];

    body.innerHTML =
      '<div class="rubik-layout"><div class="rubik-left">' +
      '<div class="scramble-label">MÉLANGE</div>' +
      '<div class="scramble-text"></div>' +
      '<div class="rubik-buttons"><button class="win-button" data-act="new">Nouveau mélange</button>' +
      '<button class="win-button" data-act="scramble">Mélanger le cube</button>' +
      '<button class="win-button" data-act="solve">Résolu</button></div>' +
      '<div class="rubik-timer">0.00 s</div>' +
      '<div class="rubik-state">Appuie sur Espace pour lancer l\'inspection</div>' +
      '<div class="rubik-stats"><span>Meilleur : <b class="rubik-best">—</b></span>' +
      '<span>Moyenne 5 : <b class="rubik-ao5">—</b></span></div>' +
      '<div class="rubik-times"></div></div>' +
      '<div class="rubik-right"><div class="cube-scene"><div class="cube">' +
      FACES.map((face) => '<div class="cube-face face-' + face + '" data-face="' + face + '"><div class="stickers"></div></div>').join("") +
      '</div></div><div class="cube-hint">Glisse sur le cube pour le faire tourner</div></div></div>' +
      '<div class="rubik-algos"><h3>Petits algorithmes utiles</h3>' +
      '<div>Sexy move &nbsp;·&nbsp; R U R\' U\'</div>' +
      '<div>Sledgehammer &nbsp;·&nbsp; R\' F R F</div>' +
      '<div>OLL ligne &nbsp;·&nbsp; F R U R\' U\' F\'</div>' +
      '<div>T-perm &nbsp;·&nbsp; R U R\' U\' R\' F R2 U\' R\' U\' R U R\' F\'</div>' +
      '<p>Ordre : croix blanche → coins → deuxième couche → face jaune → dernière couche.</p></div>';

    const scrambleEl = body.querySelector(".scramble-text");
    const timerEl = body.querySelector(".rubik-timer");
    const stateEl = body.querySelector(".rubik-state");
    const timesEl = body.querySelector(".rubik-times");
    const bestEl = body.querySelector(".rubik-best");
    const ao5El = body.querySelector(".rubik-ao5");
    const cubeEl = body.querySelector(".cube");

    function paintCube() {
      FACES.forEach((face) => {
        const host = body.querySelector('.cube-face[data-face="' + face + '"] .stickers');
        host.innerHTML = [0, 1, 2].map((r) =>
          [0, 1, 2].map((c) =>
            '<span style="background:' + COLORS[cube[face + r + c]] + '"></span>'
          ).join("")
        ).join("");
      });
    }

    function paintCubeRotation() {
      cubeEl.style.transform = "rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";
    }

    function paintStats() {
      bestEl.textContent = times.length ? formatTime(Math.min.apply(null, times)) : "—";
      const avg = averageOfFive(times);
      ao5El.textContent = avg === null ? "—" : formatTime(avg);
      timesEl.innerHTML = times.slice(-8).map((t) => "<span>" + formatTime(t) + "</span>").join("");
    }

    function paint() {
      scrambleEl.textContent = scrambleText;
      paintCube();
      paintCubeRotation();
      paintStats();
      if (mode === "running") timerEl.textContent = formatTime(elapsed);
      else if (mode === "inspect") timerEl.textContent = String(inspectionLeft) + " s";
      else if (mode === "stopped") timerEl.textContent = formatTime(elapsed);
      else timerEl.textContent = "0.00 s";
      stateEl.textContent =
        mode === "inspect" ? "Inspection… Espace pour démarrer" :
        mode === "running" ? "En cours… Espace pour arrêter" :
        mode === "stopped" ? "Espace pour une nouvelle inspection" :
        "Appuie sur Espace pour lancer l'inspection";
    }

    function newScramble() {
      clearInterval(timer);
      scrambleText = makeScramble(20);
      cube = solved();
      mode = "ready";
      elapsed = 0;
      inspectionLeft = 15;
      paint();
    }

    function startInspection() {
      mode = "inspect";
      inspectionLeft = 15;
      clearInterval(timer);
      timer = setInterval(() => {
        inspectionLeft--;
        if (inspectionLeft <= 0) startTimer();
        else paint();
      }, 1000);
      paint();
    }

    function startTimer() {
      clearInterval(timer);
      mode = "running";
      startedAt = performance.now();
      timer = setInterval(() => {
        elapsed = performance.now() - startedAt;
        paint();
      }, 30);
      paint();
    }

    function stopTimer() {
      clearInterval(timer);
      elapsed = performance.now() - startedAt;
      mode = "stopped";
      times.push(Math.round(elapsed));
      try { localStorage.setItem("cecile-rubik-times", JSON.stringify(times)); } catch (e) {}
      api.toast(elapsed < 15000 ? "Chrono enregistré ♥" : "Beau essai ♥");
      paint();
    }

    function onKey(e) {
      if (e.code !== "Space") return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      e.preventDefault();
      if (mode === "running") stopTimer();
      else if (mode === "inspect") startTimer();
      else if (mode === "stopped") { newScramble(); startInspection(); }
      else startInspection();
    }
    document.addEventListener("keydown", onKey);

    body.querySelector('[data-act="new"]').addEventListener("click", newScramble);
    body.querySelector('[data-act="scramble"]').addEventListener("click", () => {
      scrambleText.split(" ").forEach((move) => turn(cube, move));
      paint();
      api.toast("Cube mélangé ♥");
    });
    body.querySelector('[data-act="solve"]').addEventListener("click", () => {
      cube = solved();
      paint();
    });

    const scene = body.querySelector(".cube-scene");
    scene.addEventListener("pointerdown", (e) => {
      const startX = e.clientX, startY = e.clientY;
      const baseX = rotX, baseY = rotY;
      scene.setPointerCapture(e.pointerId);
      function move(ev) {
        rotY = baseY + (ev.clientX - startX) * 0.5;
        rotX = Math.max(-80, Math.min(80, baseX - (ev.clientY - startY) * 0.5));
        paintCubeRotation();
      }
      function up() {
        scene.removeEventListener("pointermove", move);
        scene.removeEventListener("pointerup", up);
      }
      scene.addEventListener("pointermove", move);
      scene.addEventListener("pointerup", up);
    });

    paint();
    return function () {
      clearInterval(timer);
      document.removeEventListener("keydown", onKey);
    };
  }

  global.RubikApp = { build: build, makeScramble: makeScramble, turn: turn, solved: solved };
})(window);
