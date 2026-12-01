(function (global) {
  "use strict";

  const FPS = 24;
  const SPIN_SPEED = 0.6;
  const TILT = 0.30;
  const CAM_DIST = 4.0;
  const DEFAULT_MESSAGE = "Je t'aime fort ♥";
  const NUM_HEARTS = 18;

  const WHITE = [244, 248, 251, 254, 255, 231];
  const IVORY = [187, 223, 229, 230, 231, 255];
  const BLUSH = [168, 211, 218, 225, 230, 231, 255];
  const PINK = [125, 162, 168, 205, 211, 218, 225];
  const RED = [52, 88, 124, 160, 196, 203];
  const BURGUNDY = [52, 88, 94, 124, 130, 160, 196];
  const PURPLE = [54, 91, 97, 134, 140, 183];
  const LAVENDER = [97, 134, 140, 183, 189, 225];
  const BLUE = [17, 19, 25, 63, 69, 75, 111, 117, 153];
  const YELLOW = [136, 178, 214, 220, 226, 229];
  const ORANGE = [130, 166, 202, 208, 214, 216];
  const GOLD_CENTER = [94, 136, 178, 214, 220];
  const DARK_CENTER = [52, 58, 94, 130, 136];
  const GREENS = [22, 28, 28, 34, 35, 71, 77, 114];
  const SAGE = [35, 71, 77, 114, 150, 187];
  const PAPER = [101, 144, 187, 223, 230, 231];
  const KRAFT = [94, 130, 136, 144, 180, 187];
  const NAVY_PAPER = [17, 25, 54, 62, 97, 103];
  const BLUSH_PAPER = [168, 187, 223, 225, 230, 231];
  const RIBBON = [88, 125, 161, 197, 204, 211];
  const SILVER_RIBBON = [144, 187, 223, 230, 231, 255];
  const GOLD_RIBBON = [136, 178, 214, 220, 226, 229];
  const LILAC_RIBBON = [97, 134, 140, 183, 189, 225];
  const JUTE = [130, 144, 151, 180, 187, 223];
  const MSG_COLORS = [161, 168, 205, 211, 218, 225, 218, 211, 205, 168];
  const SHADE = ".:-=+*%@";
  const PETAL_SHADE = "+*#%";
  const PIVOT_Y = 0.2;

  const _L = [-0.45, 0.6, 0.66];
  const _n = Math.hypot(_L[0], _L[1], _L[2]);
  const LX = _L[0] / _n, LY = _L[1] / _n, LZ = _L[2] / _n;

  function f(kind, pal, center, pet, r) {
    return { kind, pal, center, pet, r };
  }

  const BOUQUETS = [
    {
      id: "lys-blancs",
      name: "Lys blancs & lisianthus",
      file: "01-lys-blancs.htm",
      icon: "✿",
      accent: "#e8dff5",
      story: "Un bouquet clair comme le matin, pour les jours où tout semble plus doux.",
      bg: "radial-gradient(circle at 50% 40%, #1b2733 0%, #070a0e 70%)",
      seed: 21, count: 9, spread: 0.64, top: 88, drop: 60, folds: 5,
      greens: SAGE, paper: IVORY, ribbon: SILVER_RIBBON, hearts: [168, 205, 211, 218, 225, 231],
      flowers: [
        f("lily", WHITE, GOLD_CENTER, 6, 0.15),
        f("daisy", IVORY, GOLD_CENTER, 11, 0.10),
        f("lily", WHITE, GOLD_CENTER, 6, 0.14),
        f("tulip", IVORY, null, 0, 0.11),
        f("lily", BLUSH, GOLD_CENTER, 6, 0.15),
        f("daisy", WHITE, GOLD_CENTER, 11, 0.10),
        f("lily", WHITE, GOLD_CENTER, 6, 0.15),
        f("tulip", BLUSH, null, 0, 0.11),
        f("lily", IVORY, GOLD_CENTER, 6, 0.14)
      ]
    },
    {
      id: "roses-rouges",
      name: "Roses rouges",
      file: "02-roses-rouges.htm",
      icon: "♥",
      accent: "#ff8fa8",
      story: "Les classiques. Celles qu'on offre quand les mots ne suffisent pas.",
      bg: "radial-gradient(circle at 50% 40%, #2b0f1a 0%, #0a0308 70%)",
      seed: 77, count: 11, spread: 0.60, top: 86, drop: 62, folds: 4,
      greens: GREENS, paper: NAVY_PAPER, ribbon: GOLD_RIBBON, hearts: [160, 196, 203, 205, 211, 218],
      flowers: [
        f("rose", RED, DARK_CENTER, 5, 0.14),
        f("rose", BURGUNDY, DARK_CENTER, 5, 0.13),
        f("rose", RED, DARK_CENTER, 5, 0.15),
        f("daisy", WHITE, GOLD_CENTER, 12, 0.08),
        f("rose", RED, DARK_CENTER, 5, 0.14),
        f("tulip", BURGUNDY, null, 0, 0.10),
        f("rose", BURGUNDY, DARK_CENTER, 5, 0.14),
        f("rose", RED, DARK_CENTER, 5, 0.15),
        f("daisy", IVORY, GOLD_CENTER, 12, 0.08),
        f("rose", RED, DARK_CENTER, 5, 0.14),
        f("tulip", RED, null, 0, 0.10)
      ]
    },
    {
      id: "tournesols",
      name: "Tournesols & soleil d'automne",
      file: "03-tournesols.htm",
      icon: "✺",
      accent: "#ffd166",
      story: "Un peu de soleil à garder sur le bureau, même quand le ciel est gris.",
      bg: "radial-gradient(circle at 50% 40%, #2c2410 0%, #0b0803 70%)",
      seed: 128, count: 7, spread: 0.68, top: 84, drop: 58, folds: 6,
      greens: GREENS, paper: KRAFT, ribbon: JUTE, hearts: [178, 214, 220, 226, 229, 231],
      flowers: [
        f("sunflower", YELLOW, DARK_CENTER, 18, 0.19),
        f("daisy", ORANGE, DARK_CENTER, 9, 0.11),
        f("sunflower", YELLOW, DARK_CENTER, 18, 0.18),
        f("daisy", YELLOW, DARK_CENTER, 10, 0.10),
        f("sunflower", ORANGE, DARK_CENTER, 18, 0.18),
        f("daisy", ORANGE, DARK_CENTER, 9, 0.11),
        f("sunflower", YELLOW, DARK_CENTER, 18, 0.19)
      ]
    },
    {
      id: "pivoines",
      name: "Pivoines rose poudré",
      file: "04-pivoines.htm",
      icon: "❀",
      accent: "#f7b7d2",
      story: "Des pétales un peu froissés, comme les bonnes journées qui restent.",
      bg: "radial-gradient(circle at 50% 40%, #2c1a2b 0%, #0b060c 70%)",
      seed: 314, count: 9, spread: 0.62, top: 90, drop: 64, folds: 5,
      greens: SAGE, paper: BLUSH_PAPER, ribbon: LILAC_RIBBON, hearts: [168, 205, 211, 218, 225, 231],
      flowers: [
        f("peony", BLUSH, GOLD_CENTER, 9, 0.17),
        f("rose", PINK, DARK_CENTER, 6, 0.12),
        f("peony", PINK, GOLD_CENTER, 9, 0.16),
        f("daisy", IVORY, GOLD_CENTER, 10, 0.08),
        f("peony", BLUSH, GOLD_CENTER, 9, 0.17),
        f("rose", BLUSH, DARK_CENTER, 6, 0.12),
        f("peony", WHITE, GOLD_CENTER, 9, 0.16),
        f("rose", PINK, DARK_CENTER, 6, 0.12),
        f("peony", BLUSH, GOLD_CENTER, 9, 0.17)
      ]
    },
    {
      id: "lavande-bleuets",
      name: "Lavande & bleuets",
      file: "05-lavande-bleuets.htm",
      icon: "✾",
      accent: "#b8a7e6",
      story: "Un bouquet des champs, pour les promenades qu'on n'a pas encore faites.",
      bg: "radial-gradient(circle at 50% 40%, #1d1a33 0%, #07060f 70%)",
      seed: 512, count: 12, spread: 0.70, top: 88, drop: 66, folds: 7,
      greens: SAGE, paper: KRAFT, ribbon: LILAC_RIBBON, hearts: [134, 140, 183, 189, 211, 225],
      flowers: [
        f("daisy", LAVENDER, GOLD_CENTER, 5, 0.060),
        f("daisy", BLUE, GOLD_CENTER, 8, 0.095),
        f("daisy", PURPLE, GOLD_CENTER, 5, 0.065),
        f("daisy", LAVENDER, GOLD_CENTER, 5, 0.060),
        f("tulip", PURPLE, null, 0, 0.09),
        f("daisy", BLUE, GOLD_CENTER, 8, 0.095),
        f("daisy", LAVENDER, GOLD_CENTER, 5, 0.060),
        f("daisy", PURPLE, GOLD_CENTER, 5, 0.065),
        f("daisy", BLUE, GOLD_CENTER, 8, 0.095),
        f("daisy", LAVENDER, GOLD_CENTER, 5, 0.060),
        f("tulip", BLUE, null, 0, 0.09),
        f("daisy", PURPLE, GOLD_CENTER, 5, 0.065)
      ]
    },
    {
      id: "tulipes",
      name: "Tulipes du printemps",
      file: "06-tulipes.htm",
      icon: "✽",
      accent: "#9be7b4",
      story: "Le premier bouquet de la saison, celui qui fait sourire avant même qu'on parle.",
      bg: "radial-gradient(circle at 50% 40%, #14251b 0%, #050a06 70%)",
      seed: 999, count: 10, spread: 0.58, top: 92, drop: 56, folds: 5,
      greens: GREENS, paper: PAPER, ribbon: RIBBON, hearts: [168, 205, 211, 218, 225, 231],
      flowers: [
        f("tulip", RED, null, 0, 0.12),
        f("tulip", PINK, null, 0, 0.11),
        f("daisy", WHITE, GOLD_CENTER, 10, 0.09),
        f("tulip", YELLOW, null, 0, 0.12),
        f("tulip", ORANGE, null, 0, 0.11),
        f("tulip", RED, null, 0, 0.12),
        f("daisy", IVORY, GOLD_CENTER, 10, 0.09),
        f("tulip", PINK, null, 0, 0.11),
        f("tulip", WHITE, null, 0, 0.12),
        f("tulip", YELLOW, null, 0, 0.11)
      ]
    }
  ];

  const ANSI16 = [
    "#000000", "#aa0000", "#00aa00", "#aa5500",
    "#0000aa", "#aa00aa", "#00aaaa", "#eeeeee",
    "#555555", "#ff5555", "#55ff55", "#ffff55",
    "#5555ff", "#ff55ff", "#55ffff", "#ffffff"
  ];
  const CUBE = [0, 95, 135, 175, 215, 255];
  const colorCache = new Map();

  function cssColor(code) {
    if (colorCache.has(code)) return colorCache.get(code);
    let css;
    if (code < 16) css = ANSI16[code];
    else if (code < 232) {
      const v = code - 16;
      css = "rgb(" + CUBE[Math.floor(v / 36)] + "," + CUBE[Math.floor(v % 36 / 6)] + "," + CUBE[v % 6] + ")";
    } else {
      const g = 8 + (code - 232) * 10;
      css = "rgb(" + g + "," + g + "," + g + ")";
    }
    colorCache.set(code, css);
    return css;
  }

  function escapeChar(ch) {
    if (ch === "&") return "&amp;";
    if (ch === "<") return "&lt;";
    if (ch === ">") return "&gt;";
    return ch;
  }

  class PyRandom {
    constructor(seed) {
      const mt = new Uint32Array(624);
      this.mt = mt;
      mt[0] = 19650218 >>> 0;
      for (let i = 1; i < 624; i++) {
        mt[i] = (Math.imul(1812433253, mt[i - 1] ^ (mt[i - 1] >>> 30)) + i) >>> 0;
      }
      const key = [];
      let s = seed;
      if (s === 0) key.push(0);
      while (s > 0) {
        key.push(s % 4294967296 >>> 0);
        s = Math.floor(s / 4294967296);
      }
      let i = 1, j = 0;
      for (let k = Math.max(624, key.length); k > 0; k--) {
        mt[i] = (mt[i] ^ Math.imul(1664525, mt[i - 1] ^ (mt[i - 1] >>> 30))) + key[j] + j >>> 0;
        i++; j++;
        if (i >= 624) { mt[0] = mt[623]; i = 1; }
        if (j >= key.length) j = 0;
      }
      for (let k = 623; k > 0; k--) {
        mt[i] = ((mt[i] ^ Math.imul(1566083941, mt[i - 1] ^ (mt[i - 1] >>> 30))) - i) >>> 0;
        i++;
        if (i >= 624) { mt[0] = mt[623]; i = 1; }
      }
      mt[0] = 0x80000000;
      this.index = 624;
    }
    gen() {
      const mt = this.mt;
      if (this.index >= 624) {
        for (let i = 0; i < 624; i++) {
          const y = (mt[i] & 0x80000000) | (mt[(i + 1) % 624] & 0x7fffffff);
          mt[i] = mt[(i + 397) % 624] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0);
        }
        this.index = 0;
      }
      let y = mt[this.index++];
      y ^= y >>> 11;
      y ^= (y << 7) & 0x9d2c5680;
      y ^= (y << 15) & 0xefc60000;
      y ^= y >>> 18;
      return y >>> 0;
    }
    random() {
      return ((this.gen() >>> 5) * 67108864 + (this.gen() >>> 6)) / 9007199254740992;
    }
    uniform(a, b) { return a + (b - a) * this.random(); }
  }

  function norm(v) {
    const m = Math.hypot(v[0], v[1], v[2]) || 1.0;
    return [v[0] / m, v[1] / m, v[2] / m];
  }

  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }

  function add(p, d, k) {
    return [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k];
  }

  function mod(v, n) { return ((v % n) + n) % n; }
  function clamp(b) { return Math.min(0.999, Math.max(0.0, b)); }
  function shade(chars, b) { return chars[Math.trunc(clamp(b) * chars.length)]; }
  function pick(pal, b) { return pal[Math.trunc(clamp(b) * pal.length)]; }

  function buildScene(bouquet) {
    const rnd = new PyRandom(bouquet.seed);
    const pts = [];
    const neck = [0.0, -0.12, 0.0];
    const C = [0.0, 0.12, 0.0], D = bouquet.spread;
    const N = bouquet.count;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const heads = [];

    for (let i = 0; i < N; i++) {
      const el = (bouquet.top - bouquet.drop * Math.sqrt(i / (N - 1))) * Math.PI / 180;
      const az = i * golden;
      const d = [Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)];
      const pos = add(C, d, D * rnd.uniform(0.92, 1.05));
      heads.push([pos, norm(d)]);
    }

    const flowers = [];
    for (let idx = 0; idx < heads.length; idx++) {
      const pos = heads[idx][0], axis = heads[idx][1];
      const base = add(pos, axis, -0.03);
      for (let j = 0; j < 70; j++) {
        const t = j / 69;
        const p = [
          base[0] + (neck[0] - base[0]) * t,
          base[1] + (neck[1] - base[1]) * t,
          base[2] + (neck[2] - base[2]) * t
        ];
        pts.push([p[0], p[1], p[2], axis[0], 0.0, axis[2], bouquet.greens, -0.15, true, null]);
      }
      const spec = bouquet.flowers[idx % bouquet.flowers.length];
      const R = spec.r * rnd.uniform(0.92, 1.08);
      flowers.push([pos, spec.kind, spec.pal, spec.center, spec.pet, R, rnd.uniform(0, 6.28)]);
    }

    for (let i = 0; i < 8; i++) {
      const a = (i + 0.4) / 8 * 2 * Math.PI;
      const c = Math.cos(a), s = Math.sin(a);
      const base = [0.26 * c, 0.30, 0.26 * s];
      const d = norm([c, 0.15, s]);
      const side = [-s, 0.0, c];
      const nn = norm(cross(side, d));
      const L = 0.30, W = 0.07;
      for (let ti = 0; ti < 32; ti++) {
        const t = ti / 31;
        for (let wi = -5; wi <= 5; wi++) {
          const w = wi / 5;
          const curl = 0.025 * w * w;
          const p = [
            base[0] + d[0] * L * t + side[0] * W * Math.sin(Math.PI * t) * w + nn[0] * curl,
            base[1] + d[1] * L * t - 0.10 * t * t + nn[1] * curl,
            base[2] + d[2] * L * t + side[2] * W * Math.sin(Math.PI * t) * w + nn[2] * curl
          ];
          const rib = wi === 0 ? -0.25 : 0.0;
          pts.push([p[0], p[1], p[2], nn[0], nn[1], nn[2], bouquet.greens, rib, true, null]);
        }
      }
    }

    const y0 = -0.20, y1 = 0.30, r0 = 0.06, r1 = 0.36;
    const k = (r1 - r0) / (y1 - y0);
    for (let i = 0; i < 50; i++) {
      const t = i / 49;
      const r = r0 + (r1 - r0) * t;
      const count = Math.max(8, Math.trunc(170 * r));
      for (let j = 0; j < count; j++) {
        const ph = (j + rnd.random()) / count * 2 * Math.PI;
        const c = Math.cos(ph), s = Math.sin(ph);
        let y = y0 + (y1 - y0) * t;
        if (t > 0.9) y += 0.03 * Math.sin(9 * ph);
        const fold = 0.3 * (Math.abs(Math.sin(bouquet.folds * ph)) - 0.6);
        const nn = norm([c, -k, s]);
        pts.push([r * c, y, r * s, nn[0], nn[1], nn[2], bouquet.paper, fold, false, null]);
      }
    }

    for (let i = 0; i < 7; i++) {
      const a = i / 7 * 2 * Math.PI;
      const sx = 0.025 * Math.cos(a), sz = 0.025 * Math.sin(a);
      for (let j = 0; j < 40; j++) {
        const t = j / 39;
        pts.push([
          sx * (1 + 1.2 * t), -0.20 - 0.30 * t, sz * (1 + 1.2 * t),
          Math.cos(a), 0.0, Math.sin(a), bouquet.greens, -0.1, true, null
        ]);
      }
    }

    const by = -0.12;
    const br = r0 + k * (by - y0) + 0.01;
    for (let j = 0; j < 90; j++) {
      const ph = j / 90 * 2 * Math.PI;
      for (const dy of [-0.012, 0.0, 0.012]) {
        pts.push([
          br * Math.cos(ph), by + dy, br * Math.sin(ph),
          Math.cos(ph), 0.0, Math.sin(ph), bouquet.ribbon, 0.0, false, null
        ]);
      }
    }
    const knot = [0.0, by, br + 0.01];
    for (const side of [-1, 1]) {
      for (let j = 0; j < 70; j++) {
        const a = j / 70 * 2 * Math.PI;
        const lx = side * (0.07 + 0.07 * Math.cos(a));
        const ly = 0.04 * Math.sin(a) + 0.02 * (0.07 + 0.07 * Math.cos(a)) / 0.14;
        for (const fill of [1.0, 0.7]) {
          pts.push([
            knot[0] + lx * fill, knot[1] + ly * fill, knot[2] + 0.01,
            side * 0.3, 0.2, 0.93, bouquet.ribbon, 0.1, true, null
          ]);
        }
      }
      for (let j = 0; j < 30; j++) {
        const t = j / 29;
        pts.push([
          knot[0] + side * 0.06 * t, knot[1] - 0.15 * t, knot[2] + 0.015,
          side * 0.2, 0.0, 0.98, bouquet.ribbon, -0.05 + 0.05 * Math.sin(t * 9), true, null
        ]);
      }
    }
    for (const dx of [-0.01, 0.0, 0.01]) {
      pts.push([dx, by, knot[2] + 0.02, 0, 0, 1, bouquet.ribbon, 0.2, true, "@"]);
    }

    const babies = [];
    for (let i = 0; i < 90; i++) {
      const a = rnd.random() * 2 * Math.PI;
      const el = rnd.uniform(0.3, 1.4);
      const rr = rnd.uniform(0.40, 0.58);
      babies.push([
        rr * Math.cos(a) * Math.cos(el), C[1] + rr * Math.sin(el),
        rr * Math.sin(a) * Math.cos(el), rnd.uniform(0, 6.28)
      ]);
    }
    const sparkles = [];
    for (let i = 0; i < 30; i++) {
      const a = rnd.random() * 2 * Math.PI;
      const rr = rnd.uniform(0.75, 0.95);
      sparkles.push([
        rr * Math.cos(a), rnd.uniform(-0.3, 1.0), rr * Math.sin(a),
        rnd.uniform(0, 6.28), rnd.uniform(1.5, 4.0)
      ]);
    }
    return [pts, flowers, babies, sparkles, bouquet];
  }

  function updateHearts(hearts, palette, dt) {
    while (hearts.length < NUM_HEARTS) {
      hearts.push([
        Math.random(), 1.0 + Math.random(), 0.03 + Math.random() * 0.05,
        Math.random() * 6.28, palette[Math.floor(Math.random() * palette.length)]
      ]);
    }
    for (const h of hearts) {
      h[1] -= h[2] * dt;
      if (h[1] < 0) {
        h[0] = Math.random();
        h[1] = 1.0;
        h[4] = palette[Math.floor(Math.random() * palette.length)];
      }
    }
  }

  function render(scene, t, cols, rows, hearts, message) {
    const data = scene;
    const pts = data[0], flowers = data[1], babies = data[2], sparkles = data[3], bouquet = data[4];
    const chars = Array.from({ length: rows }, () => Array(cols).fill(" "));
    const colors = Array.from({ length: rows }, () => Array(cols).fill(0));
    const zbuf = Array.from({ length: rows }, () => Array(cols).fill(-1e9));

    const viewRows = rows - 2;
    const scale = Math.max(1.0, Math.min((viewRows - 2) / 1.45, (cols - 2) / 2.7));
    const sxScale = scale * 2.0;
    const cx = cols / 2;
    const cy = 1 + 0.78 * scale;
    const ang = t * SPIN_SPEED;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const ct = Math.cos(TILT), st = Math.sin(TILT);

    function project(x, y, z) {
      const xr = x * ca - z * sa;
      const zr = x * sa + z * ca;
      const yp = y - PIVOT_Y;
      const yt = yp * ct - zr * st;
      const zt = yp * st + zr * ct;
      const f = CAM_DIST / (CAM_DIST - zt);
      return [Math.trunc(cx + xr * f * sxScale), Math.trunc(cy - yt * f * scale), zt];
    }

    function projectF(x, y, z) {
      const xr = x * ca - z * sa;
      const zr = x * sa + z * ca;
      const yp = y - PIVOT_Y;
      const yt = yp * ct - zr * st;
      const zt = yp * st + zr * ct;
      const f = CAM_DIST / (CAM_DIST - zt);
      return [cx + xr * f * sxScale, cy - yt * f * scale, zt, f];
    }

    function plot(col, row, z, ch, color) {
      if (0 <= row && row < viewRows && 0 <= col && col < cols && z > zbuf[row][col]) {
        zbuf[row][col] = z;
        chars[row][col] = ch;
        colors[row][col] = color;
      }
    }

    for (const h of hearts) {
      const col = mod(Math.trunc((h[0] + 0.015 * Math.sin(t * 1.2 + h[3])) * cols), cols);
      plot(col, Math.trunc(h[1] * viewRows), -50, "♥", h[4]);
    }

    for (const p of pts) {
      const col0 = project(p[0], p[1], p[2]);
      const col = col0[0], row = col0[1], zt = col0[2];
      const nxr = p[3] * ca - p[5] * sa;
      const nzr = p[3] * sa + p[5] * ca;
      const nyt = p[4] * ct - nzr * st;
      const nzt = p[4] * st + nzr * ct;
      let dot = nxr * LX + nyt * LY + nzt * LZ;
      if (p[8] && dot < 0) dot = -dot * 0.55;
      const b = 0.25 + 0.75 * Math.max(0.0, dot) + p[7];
      const ch = p[9] === "P" ? shade(PETAL_SHADE, b) : p[9] || shade(SHADE, b);
      plot(col, row, zt, ch, pick(p[6], b));
    }

    for (const fl of flowers) {
      const x = fl[0][0], y = fl[0][1], z = fl[0][2];
      const kind = fl[1], pal = fl[2], center = fl[3], nPet = fl[4], R = fl[5], seed = fl[6];
      const pf = projectF(x, y, z);
      const fx = pf[0], fy = pf[1], zt = pf[2], f = pf[3];
      const rx = R * f * sxScale, ry = R * f * scale;
      const dim = -0.4 * (1 - Math.min(1.0, Math.max(0.0, (zt + 0.6) / 1.2)));
      const rot = seed + ang * 0.7;
      for (let row = Math.trunc(fy - ry) - 1; row <= Math.trunc(fy + ry) + 1; row++) {
        const dy = (row + 0.5 - fy) / ry;
        for (let col = Math.trunc(fx - rx) - 1; col <= Math.trunc(fx + rx) + 1; col++) {
          const dx = (col + 0.5 - fx) / rx;

          if (kind === "tulip") {
            const v = (1 - dy) / 2;
            if (v < 0 || v > 1) continue;
            const hw = 0.62 * Math.sin(Math.PI * 0.5 * Math.min(1.0, v * 1.5 + 0.05));
            if (hw <= 0 || Math.abs(dx) > hw) continue;
            const xn = dx / hw;
            if (v > 0.72 + 0.28 * Math.cos(1.5 * Math.PI * xn) ** 2) continue;
            const seam = Math.abs(Math.abs(xn) - 0.33) < 0.12 && v > 0.3 ? -0.25 : 0.0;
            const b = 0.55 - 0.3 * xn + 0.1 * v + seam + dim;
            plot(col, row, zt + 0.03, shade(PETAL_SHADE, b), pick(pal, b));
            continue;
          }

          const s = Math.sqrt(dx * dx + dy * dy);
          if (s > 1.0) continue;
          const ph = Math.atan2(dy, dx);
          let b, ch;
          const zOff = 0.04 * (1 - s);

          if (kind === "daisy") {
            if (s < 0.3) {
              b = 0.55 - 0.35 * dx - 0.35 * dy + dim;
              plot(col, row, zt + 0.06, s < 0.17 ? "@" : "o", pick(center, b));
              continue;
            }
            const reach = 0.32 + 0.68 * Math.abs(Math.cos(nPet * (ph + rot) / 2)) ** 0.7;
            if (s > reach) continue;
            const edge = s > reach - 0.14 ? -0.22 : 0.0;
            b = 0.62 - 0.22 * dx - 0.28 * dy + 0.12 * s + edge + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "rose") {
            const reach = 0.72 + 0.28 * Math.abs(Math.cos(nPet * ph / 2 + rot * 0.5 + s * 5));
            if (s > reach) continue;
            if (s < 0.14) {
              b = 0.48 - 0.3 * dx + dim;
              plot(col, row, zt + 0.07, "@", pick(center, b));
              continue;
            }
            const ring = Math.trunc(s * 5) % 2 ? -0.08 : 0.05;
            b = 0.62 - 0.22 * dx - 0.25 * dy + 0.1 * s + ring + (s > reach - 0.1 ? -0.18 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "sunflower") {
            if (s < 0.40) {
              const grid = Math.sin(ph * 7 + s * 45) * Math.sin(s * 38 + ph * 3);
              b = 0.42 + 0.18 * grid - 0.18 * dy + dim;
              plot(col, row, zt + 0.07, shade(SHADE, b), pick(center, b));
              continue;
            }
            const reach = 0.52 + 0.48 * Math.abs(Math.cos(nPet * (ph + rot) / 2));
            if (s > reach) continue;
            b = 0.68 - 0.2 * dy + 0.1 * s - (s > reach - 0.12 ? 0.2 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "lily") {
            const reach = 0.28 + 0.72 * Math.abs(Math.cos(nPet * (ph + rot) / 2)) ** 0.5;
            if (s > reach) continue;
            if (s < 0.13) {
              b = 0.7 + 0.1 * Math.sin(ph * 12) + dim;
              plot(col, row, zt + 0.08, "*", pick(center, b));
              continue;
            }
            b = 0.68 - 0.2 * dx - 0.25 * dy + 0.1 * s - (s > reach - 0.12 ? 0.2 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else {
            const ruffle = 0.5 + 0.5 * Math.sin(nPet * ph + rot * 1.7 + s * 9);
            const reach = 0.72 + 0.28 * ruffle;
            if (s > reach) continue;
            if (s < 0.18) {
              b = 0.5 - 0.2 * dy + dim;
              plot(col, row, zt + 0.07, "@", pick(center, b));
              continue;
            }
            b = 0.62 - 0.2 * dx - 0.24 * dy + 0.12 * ruffle - (s > reach - 0.1 ? 0.18 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          }
          plot(col, row, zt + zOff, ch, pick(pal, b));
        }
      }
    }

    for (const baby of babies) {
      const p = project(baby[0], baby[1], baby[2]);
      const star = Math.sin(t * 2 + baby[3]) > 0.6;
      plot(p[0], p[1], p[2] + 0.02, star ? "*" : "·", star ? 231 : 255);
    }
    for (const sp of sparkles) {
      const p = project(sp[0], sp[1], sp[2]);
      const tw = Math.sin(t * sp[4] + sp[3]);
      if (tw > 0.85) plot(p[0], p[1], p[2], "*", 231);
      else if (tw > 0.4) plot(p[0], p[1], p[2], "+", 225);
      else if (tw > 0.0) plot(p[0], p[1], p[2], "·", 218);
    }

    const text = message || DEFAULT_MESSAGE;
    const mrow = rows - 2;
    const start = Math.max(0, Math.floor((cols - text.length) / 2));
    const shift = Math.trunc(t * 6);
    for (let i = 0; i < text.length; i++) {
      if (start + i < cols) {
        chars[mrow][start + i] = text[i];
        colors[mrow][start + i] = MSG_COLORS[(i + shift) % MSG_COLORS.length];
      }
    }

    const lines = [];
    for (let r = 0; r < rows; r++) {
      const rc = chars[r], rcol = colors[r];
      let last = -1, open = false;
      const parts = [];
      for (let c = 0; c < cols; c++) {
        const ch = rc[c];
        if (ch !== " " && rcol[c] !== last) {
          if (open) parts.push("</span>");
          parts.push('<span style="color:' + cssColor(rcol[c]) + '">');
          open = true;
          last = rcol[c];
        }
        parts.push(escapeChar(ch));
      }
      if (open) parts.push("</span>");
      lines.push(parts.join(""));
    }
    return lines.join("\n");
  }

  let styleInjected = false;
  function injectStyle() {
    if (styleInjected) return;
    styleInjected = true;
    const css = document.createElement("style");
    css.textContent =
      ".bouquet-host{position:relative;width:100%;height:100%;overflow:hidden;font-family:Consolas,'Courier New',monospace}" +
      ".bouquet-host .bouquet-stage{position:absolute;inset:0 0 34px 0;display:grid;place-items:center;overflow:hidden}" +
      ".bouquet-host pre.bouquet-screen{margin:0;font:inherit;font-size:clamp(7px,1.15vw,15px);line-height:1;white-space:pre;user-select:none}" +
      ".bouquet-host pre.bouquet-probe{position:absolute;visibility:hidden;pointer-events:none;font:inherit;font-size:clamp(7px,1.15vw,15px);line-height:1;white-space:pre}" +
      ".bouquet-host .bouquet-head{position:absolute;top:6px;left:8px;right:8px;display:flex;justify-content:space-between;gap:8px;font-size:10px;letter-spacing:.5px;color:rgba(255,255,255,.55);pointer-events:none}" +
      ".bouquet-host .bouquet-bar{position:absolute;left:0;right:0;bottom:0;height:34px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 8px;background:rgba(0,0,0,.28);border-top:1px solid rgba(255,255,255,.09);font-size:11px;color:#e8dff5}" +
      ".bouquet-host .bouquet-nav{display:flex;align-items:center;gap:5px;flex:0 0 auto}" +
      ".bouquet-host .bouquet-bar button{height:22px;min-width:26px;padding:0 7px;border:1px solid #6b5b82;background:#211a33;color:#e8dff5;font:inherit;cursor:pointer}" +
      ".bouquet-host .bouquet-bar button:hover{background:#3a2b55}" +
      ".bouquet-host .bouquet-note{flex:1;min-width:0;padding:0 6px;text-align:center;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;opacity:.75}" +
      ".bouquet-host.is-paused .bouquet-stage{filter:saturate(.7)}";
    document.head.appendChild(css);
  }

  function mount(options) {
    const opts = options || {};
    injectStyle();
    const container = typeof opts.container === "string" ? document.querySelector(opts.container) : opts.container;
    const host = container || document.body;
    let index = Math.max(0, Math.min(BOUQUETS.length - 1, Number(opts.index) || 0));
    const message = opts.message || DEFAULT_MESSAGE;
    const showControls = opts.showControls !== false;

    host.classList.add("bouquet-host");
    host.innerHTML =
      '<div class="bouquet-stage"><pre class="bouquet-screen"></pre></div>' +
      '<pre class="bouquet-probe">' + Array(10).fill("MMMMMMMMMM").join("\n") + "</pre>" +
      '<div class="bouquet-head"><span class="bouquet-name"></span><span class="bouquet-count"></span></div>' +
      (showControls
        ? '<div class="bouquet-bar"><span class="bouquet-nav"><button data-act="prev" title="Précédent">‹</button><button data-act="pause" title="Pause">❚❚</button></span><span class="bouquet-note">' + escapeChar(message) + '</span><span class="bouquet-nav"><button data-act="next" title="Suivant">›</button></span></div>'
        : "");

    const screen = host.querySelector(".bouquet-screen");
    const probe = host.querySelector(".bouquet-probe");
    const label = host.querySelector(".bouquet-name");
    const count = host.querySelector(".bouquet-count");
    const bar = host.querySelector(".bouquet-bar");

    let scene = buildScene(BOUQUETS[index]);
    const hearts = [];
    let cols = 80, rows = 24;
    let animTime = 0;
    let paused = false;
    let last = performance.now();
    let acc = 0;
    let needRedraw = true;
    let raf = 0;

    function measure() {
      const rect = probe.getBoundingClientRect();
      const cw = rect.width / 10 || 8;
      const ch = rect.height / 10 || 14;
      const stage = host.querySelector(".bouquet-stage");
      cols = Math.max(20, Math.floor(stage.clientWidth / cw) - 1);
      rows = Math.max(12, Math.floor(stage.clientHeight / ch) - 1);
      needRedraw = true;
    }

    function select(i) {
      index = mod(i, BOUQUETS.length);
      scene = buildScene(BOUQUETS[index]);
      hearts.length = 0;
      host.style.background = BOUQUETS[index].bg;
      label.textContent = BOUQUETS[index].icon + "  " + BOUQUETS[index].name;
      count.textContent = (index + 1) + " / " + BOUQUETS.length;
      needRedraw = true;
    }

    function togglePause() {
      paused = !paused;
      last = performance.now();
      host.classList.toggle("is-paused", paused);
      const btn = bar && bar.querySelector('[data-act="pause"]');
      if (btn) btn.textContent = paused ? "▶" : "❚❚";
    }

    function tick(now) {
      let dt = (now - last) / 1000;
      last = now;
      if (dt > 0.1) dt = 0.1;
      if (!paused) {
        animTime += dt;
        updateHearts(hearts, BOUQUETS[index].hearts, dt);
        acc += dt;
      }
      if (needRedraw || acc >= 1 / FPS) {
        screen.innerHTML = render(scene, animTime, cols, rows, hearts, message);
        needRedraw = false;
        acc = 0;
      }
      raf = requestAnimationFrame(tick);
    }

    if (bar) {
      bar.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        if (btn.dataset.act === "prev") select(index - 1);
        else if (btn.dataset.act === "next") select(index + 1);
        else if (btn.dataset.act === "pause") togglePause();
      });
    }

    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (observer) observer.observe(host);
    else window.addEventListener("resize", measure);

    select(index);
    measure();
    raf = requestAnimationFrame(tick);

    return {
      select: select,
      next: function () { select(index + 1); },
      prev: function () { select(index - 1); },
      togglePause: togglePause,
      getIndex: function () { return index; },
      destroy: function () {
        cancelAnimationFrame(raf);
        if (observer) observer.disconnect();
        else window.removeEventListener("resize", measure);
      }
    };
  }

  global.BouquetEngine = { BOUQUETS: BOUQUETS, mount: mount, buildScene: buildScene, render: render };
})(window);
