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

  const BASE_BOUQUETS = [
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

  function spec(kind, pal, center, pet, r) { return f(kind, pal, center, pet, r); }
  const LILYF = function (pal) { return spec("lily", pal, GOLD_CENTER, 6, 0.15); };
  const ROSEF = function (pal) { return spec("rose", pal, DARK_CENTER, 6, 0.14); };
  const DAISYF = function (pal) { return spec("daisy", pal, GOLD_CENTER, 10, 0.10); };
  const TULIPF = function (pal) { return spec("tulip", pal, null, 0, 0.12); };
  const SUNF = function (pal) { return spec("sunflower", pal, DARK_CENTER, 18, 0.18); };
  const PEONYF = function (pal) { return spec("peony", pal, GOLD_CENTER, 9, 0.16); };
  const CARNATIONF = function (pal) { return spec("carnation", pal, DARK_CENTER, 14, 0.11); };
  const ORCHIDF = function (pal) { return spec("orchid", pal, GOLD_CENTER, 5, 0.16); };
  const ANEMONEF = function (pal) { return spec("anemone", pal, DARK_CENTER, 7, 0.14); };
  const HYDRANGEAF = function (pal) { return spec("hydrangea", pal, BLUSH, 8, 0.15); };
  const POPPYF = function (pal) { return spec("poppy", pal, DARK_CENTER, 4, 0.16); };
  const DAHLIAF = function (pal) { return spec("dahlia", pal, GOLD_CENTER, 14, 0.15); };

  const COUNTS = [1, 2, 3, 5, 7, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 31, 32, 33, 34, 35, 36, 38];
  const SPREADS = [0.20, 0.32, 0.40, 0.48, 0.54, 0.56, 0.60, 0.62, 0.64, 0.66, 0.68, 0.70, 0.72, 0.74, 0.76, 0.78, 0.79, 0.80, 0.81, 0.82, 0.83, 0.84, 0.86, 0.90];
  const BGS = [
    "radial-gradient(circle at 50% 38%, #2d2036 0%, #0a0710 72%)",
    "radial-gradient(circle at 50% 38%, #3a2138 0%, #0d0712 72%)",
    "radial-gradient(circle at 50% 36%, #3e2542 0%, #100817 74%)",
    "radial-gradient(circle at 50% 34%, #47284a 0%, #13091b 76%)",
    "radial-gradient(circle at 50% 32%, #502b4d 0%, #170a1f 78%)",
    "radial-gradient(circle at 50% 30%, #5c3153 0%, #1c0b25 80%)"
  ];

  const DEFS = [
    { name: "La première fleur", icon: "✿", accent: "#e8dff5", flowers: [spec("lily", WHITE, GOLD_CENTER, 6, 0.22)], scent: "lin propre et miel", botany: "Un seul lys, une seule tige. C'est le tout début : une fleur pour comprendre qu'elles vont arriver jour après jour.", secret: "Tout commence ici." },
    { name: "Pivoine blanche", icon: "❀", accent: "#ffe5f0", flowers: [spec("peony", WHITE, GOLD_CENTER, 9, 0.20), spec("peony", BLUSH, GOLD_CENTER, 9, 0.16)], scent: "pivoine et lait d'amande", botany: "Pivoines blanches, encore timides. Leurs pétales s'ouvrent comme une main qu'on n'ose pas tenir tout de suite.", secret: "Deuxième jour, deuxième douceur." },
    { name: "Anémones", icon: "✿", accent: "#ffb3d1", flowers: [spec("anemone", BLUSH, DARK_CENTER, 7, 0.16), spec("anemone", PINK, DARK_CENTER, 7, 0.14)], scent: "anémone et rosée", botany: "Anémones au cœur sombre. Elles ont l'air fragiles, mais elles tiennent tête au vent.", secret: "Tu me fais tourner la tête." },
    { name: "Œillets", icon: "❦", accent: "#ff9ab4", flowers: [spec("carnation", PINK, DARK_CENTER, 14, 0.12), spec("carnation", RED, DARK_CENTER, 14, 0.11)], scent: "œillet et épices douces", botany: "Œillets frisés. Chaque pétale semble avoir été découpé aux ciseaux, exprès pour toi.", secret: "Tu es dans toutes mes pensées." },
    { name: "Premier bouquet", icon: "✾", accent: "#f7d8e8", flowers: [LILYF(WHITE), PEONYF(BLUSH), ANEMONEF(PINK), DAISYF(IVORY)], scent: "lin, miel et pivoine", botany: "Premier vrai bouquet : lys, pivoine, anémone et marguerite. Les familles se rencontrent enfin.", secret: "Ça grandit." },
    { name: "Roses rouges", icon: "❦", accent: "#ff6f91", flowers: [ROSEF(RED), ROSEF(BURGUNDY), ROSEF(PINK)], scent: "rose et framboise", botany: "Roses écarlates. Leur parfum tient dans une phrase courte.", secret: "Je pense à toi." },
    { name: "Tournesols", icon: "✺", accent: "#ffcf5a", flowers: [SUNF(YELLOW), SUNF(ORANGE), DAISYF(ORANGE)], scent: "foin chaud et soleil", botany: "Tournesols, grandes tiges droites. Ils tournent la tête vers ce qui les fait vivre.", secret: "Tu es mon orientation." },
    { name: "Pivoines", icon: "✿", accent: "#ffb7d5", flowers: [PEONYF(BLUSH), PEONYF(PINK), ROSEF(PINK), CARNATIONF(BLUSH)], scent: "pivoine poudrée", botany: "Pivoines ouvertes. Chaque pétale garde un secret de moins que le précédent.", secret: "Ouvre un pétale." },
    { name: "Lavande et bleuets", icon: "✽", accent: "#b8a6ff", flowers: [DAISYF(LAVENDER), DAISYF(BLUE), DAISYF(PURPLE), TULIPF(PURPLE)], scent: "lavande et lin bleu", botany: "Lavande des collines et bleuets des champs. Famille des calmes.", secret: "Respire avec moi." },
    { name: "Orchidées blanches", icon: "◇", accent: "#f9e2ff", flowers: [ORCHIDF(WHITE), ORCHIDF(BLUSH), LILYF(WHITE), DAISYF(IVORY)], scent: "orchidée et vanille", botany: "Orchidées blanches. Cinq pétales, un cœur doré, et cette façon de ne jamais vraiment faner.", secret: "Doux, mais tenace." },
    { name: "Roses et pivoines", icon: "❀", accent: "#ff9ab4", flowers: [ROSEF(RED), PEONYF(PINK), CARNATIONF(RED)], scent: "rose, pivoine, miel", botany: "Mélange de roses et de pivoines. Deux familles qui s'entendent trop bien.", secret: "Je t'aime un peu plus." },
    { name: "Soleil d'automne", icon: "✺", accent: "#ffb347", flowers: [SUNF(YELLOW), SUNF(ORANGE), DAISYF(YELLOW), POPPYF(ORANGE)], scent: "foin, pomme et soleil", botany: "Tournesols tardifs et coquelicots. Leurs graines sont déjà pleines d'histoires.", secret: "Reste jusqu'au soir." },
    { name: "Lys et lisianthus", icon: "✧", accent: "#efe4ff", flowers: [LILYF(WHITE), LILYF(BLUSH), DAISYF(IVORY), ORCHIDF(WHITE)], scent: "nuit blanche et miel", botany: "Lys droits, lisianthus légers, orchidées discrètes. Le bouquet tient debout sans rien dire.", secret: "Je t'attendais." },
    { name: "Tulipes du printemps", icon: "❀", accent: "#ff8fa8", flowers: [TULIPF(RED), TULIPF(YELLOW), TULIPF(PINK), DAISYF(WHITE)], scent: "terre humide et sucre", botany: "Tulipes de saison. Elles pointent vers le haut, même sous la pluie.", secret: "Recommence avec moi." },
    { name: "Grand bouquet blanc", icon: "✾", accent: "#f2eaff", flowers: [LILYF(WHITE), DAISYF(IVORY), PEONYF(WHITE), HYDRANGEAF(BLUSH)], scent: "linge propre et fleur de nuit", botany: "Grand palier blanc. Quatre familles, une seule couleur, mille nuances.", secret: "Tout est calme." },
    { name: "Roses et pivoines", icon: "❦", accent: "#ff7599", flowers: [ROSEF(RED), PEONYF(BLUSH), ORCHIDF(PINK), DAISYF(IVORY)], scent: "rose ancienne et poudre", botany: "Roses serrées contre les pivoines et les orchidées. Le vase commence à peser.", secret: "J'en ai trop à dire." },
    { name: "Hortensias et lavande", icon: "✽", accent: "#a99cff", flowers: [HYDRANGEAF(BLUE), HYDRANGEAF(LAVENDER), DAISYF(LAVENDER), DAISYF(BLUE)], scent: "hortensia et lavande séchée", botany: "Hortensias en nuages bleus, lavande fine. Un bouquet qui sent l'été entier.", secret: "Reste encore un peu." },
    { name: "Tournesols et cœur", icon: "✺", accent: "#ffc45e", flowers: [SUNF(YELLOW), DAISYF(ORANGE), POPPYF(RED), ROSEF(RED)], scent: "soleil et framboise", botany: "Tournesols, coquelicots et une rose rouge au centre. Le cœur du bouquet bat plus fort.", secret: "Tu es au centre." },
    { name: "Pivoines et lys", icon: "✿", accent: "#ffb0cf", flowers: [PEONYF(PINK), LILYF(WHITE), DAHLIAF(BLUSH), ROSEF(BLUSH)], scent: "pivoine, miel, lin", botany: "Pivoines ouvertes, lys droits, dahlias en couronne. Le vase est presque plein.", secret: "Bientôt." },
    { name: "Très grand bouquet", icon: "✾", accent: "#ff9ab8", flowers: [ROSEF(RED), PEONYF(BLUSH), LILYF(WHITE), DAHLIAF(PINK), DAISYF(IVORY)], scent: "toutes les fleurs à la fois", botany: "Palier final avant le dernier. Cinq familles, un seul vase qui déborde.", secret: "Presque au bout." },
    { name: "Bouquet de roses", icon: "❦", accent: "#ff668c", flowers: [ROSEF(RED), ROSEF(BURGUNDY), ROSEF(PINK), CARNATIONF(RED)], scent: "rose, rose, rose", botany: "Des roses et des œillets. Autant de raisons de rester.", secret: "Encore et encore." },
    { name: "Bouquet arc-en-ciel", icon: "✿", accent: "#ffd76a", flowers: [TULIPF(RED), POPPYF(ORANGE), SUNF(YELLOW), ORCHIDF(LAVENDER), DAHLIAF(PINK), ROSEF(PINK)], scent: "bonbons et fleurs", botany: "Six familles, six couleurs. Le vase déborde de joie.", secret: "Toutes les couleurs de toi." },
    { name: "Bouquet des champs", icon: "✽", accent: "#b9c8ff", flowers: [DAISYF(BLUE), POPPYF(RED), HYDRANGEAF(BLUE), TULIPF(PURPLE), SUNF(YELLOW)], scent: "vent, foin et bleuet", botany: "Cueilli dans un champ imaginaire. Les tiges plient, puis reviennent.", secret: "On se balade ?" },
    { name: "Bouquet final", icon: "✺", accent: "#ffb3c9", flowers: [LILYF(WHITE), ROSEF(RED), PEONYF(BLUSH), SUNF(YELLOW), ORCHIDF(PINK), DAHLIAF(LAVENDER), HYDRANGEAF(BLUSH), POPPYF(ORANGE)], scent: "le parfum de tous les jours", botany: "Bouquet qui se transforme à mi-rotation : jour puis éternité. Une dernière abeille, un dernier papillon, et toutes les fleurs qu'on a apprises.", secret: "Je t'aime. Encore. Toujours." }
  ];

  const BOUQUETS = DEFS.map(function (def, i) {
    const day = i + 1;
    const tier = day <= 4 ? 1 : day <= 9 ? 2 : day <= 14 ? 3 : day <= 19 ? 4 : day <= 23 ? 5 : 6;
    return {
      id: "bouquet-" + String(day).padStart(2, "0"),
      day: day,
      tier: tier,
      name: def.name,
      icon: def.icon,
      accent: def.accent,
      story: def.secret,
      scent: def.scent,
      botany: def.botany,
      secret: def.secret,
      bg: BGS[tier - 1],
      seed: 21 + i * 137,
      count: COUNTS[i],
      spread: SPREADS[i],
      top: 88 + tier,
      drop: 56 + tier * 2,
      folds: 3 + tier,
      greens: tier > 3 ? GREENS : SAGE,
      paper: tier >= 3 ? PAPER : IVORY,
      ribbon: tier % 2 ? SILVER_RIBBON : GOLD_RIBBON,
      hearts: [168, 205, 211, 218, 225, 231],
      flowers: def.flowers,
      altFlowers: day === 24 ? [SUNF(YELLOW), LILYF(WHITE), ROSEF(RED), PEONYF(PINK), DAHLIAF(BLUSH), ORCHIDF(WHITE), HYDRANGEAF(BLUE), POPPYF(RED)] : null,
      bare: day <= 3,
      pot: day <= 3 ? null : { r: 0.10 + tier * 0.022, h: 0.08 + tier * 0.012, pal: tier >= 3 ? PAPER : KRAFT },
      transform: day === 24,
      file: "bouquet-" + String(day).padStart(2, "0") + ".htm"
    };
  });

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
      const el = (bouquet.top - bouquet.drop * Math.sqrt(i / Math.max(1, N - 1))) * Math.PI / 180;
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
      flowers.push([pos, spec.kind, spec.pal, spec.center, spec.pet, R, rnd.uniform(0, 6.28), idx]);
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
    if (!bouquet.bare) {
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
    }

    if (bouquet.bare) {
      for (let j = 0; j < 60; j++) {
        const t = j / 59;
        pts.push([0.0, -0.12 - 0.46 * t, 0.0, 1.0, 0.0, 0.0, bouquet.greens, -0.15, true, null]);
      }
      for (const side of [-1, 1]) {
        for (let j = 0; j < 26; j++) {
          const t = j / 25;
          pts.push([
            side * 0.11 * Math.sin(Math.PI * t), -0.28 - 0.16 * t, 0.02,
            side * 0.4, 0.2, 0.9, bouquet.greens, -0.2 + 0.1 * t, true, null
          ]);
        }
      }
    } else {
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
    }

    const babies = [];
    const babyCount = Math.min(90, 24 + N * 4);
    for (let i = 0; i < babyCount; i++) {
      const a = rnd.random() * 2 * Math.PI;
      const el = rnd.uniform(0.3, 1.4);
      const rr = rnd.uniform(0.40, 0.58);
      babies.push([
        rr * Math.cos(a) * Math.cos(el), C[1] + rr * Math.sin(el),
        rr * Math.sin(a) * Math.cos(el), rnd.uniform(0, 6.28)
      ]);
    }
    const sparkles = [];
    const sparkleCount = Math.min(30, 8 + N);
    for (let i = 0; i < sparkleCount; i++) {
      const a = rnd.random() * 2 * Math.PI;
      const rr = rnd.uniform(0.75, 0.95);
      sparkles.push([
        rr * Math.cos(a), rnd.uniform(-0.3, 1.0), rr * Math.sin(a),
        rnd.uniform(0, 6.28), rnd.uniform(1.5, 4.0)
      ]);
    }
    if (bouquet.pot && !bouquet.bare) {
      const pot = bouquet.pot;
      const py0 = -0.12;
      const py1 = py0 - pot.h;
      for (let k = 0; k < 24; k++) {
        const u = k / 23;
        const r = pot.r * (0.72 + 0.28 * u);
        const y = py0 + (py1 - py0) * u;
        const n = Math.max(10, Math.trunc(120 * r));
        for (let j = 0; j < n; j++) {
          const ph = (j + rnd.random()) / n * 2 * Math.PI;
          const c = Math.cos(ph), s = Math.sin(ph);
          pts.push([r * c, y, r * s, c, 0.15, s, pot.pal, -0.05, false, null]);
        }
      }
      const rim = Math.max(40, Math.trunc(200 * pot.r));
      for (let j = 0; j < rim; j++) {
        const ph = j / rim * 2 * Math.PI;
        pts.push([pot.r * Math.cos(ph), py0, pot.r * Math.sin(ph), 0, 1, 0, pot.pal, 0.14, false, null]);
      }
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

  function render(scene, t, cols, rows, hearts, message, state) {
    const opt = state || {};
    const grow = typeof opt.grow === "number" ? opt.grow : 1;
    const wind = opt.wind === false ? 0 : 0.03;
    const wither = !!opt.wither;
    const secret = !!opt.secret;
    const glow = !!opt.glow;
    const mood = opt.mood || null;
    const plain = !!opt.plain;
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
      const wx = x + wind * Math.sin(t * 0.9 + y * 2.6) * Math.max(0, y + 0.35);
      const xr = wx * ca - z * sa;
      const zr = wx * sa + z * ca;
      const yp = y - PIVOT_Y;
      const yt = yp * ct - zr * st;
      const zt = yp * st + zr * ct;
      const f = CAM_DIST / (CAM_DIST - zt);
      return [Math.trunc(cx + xr * f * sxScale), Math.trunc(cy - yt * f * scale), zt];
    }

    function projectF(x, y, z) {
      const wx = x + wind * Math.sin(t * 0.9 + y * 2.6) * Math.max(0, y + 0.35);
      const xr = wx * ca - z * sa;
      const zr = wx * sa + z * ca;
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

    if (!plain) {
      for (const h of hearts) {
        const col = mod(Math.trunc((h[0] + 0.015 * Math.sin(t * 1.2 + h[3])) * cols), cols);
        plot(col, Math.trunc(h[1] * viewRows), -50, "♥", h[4]);
      }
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
      const kind = fl[1], basePal = fl[2], center = fl[3], nPet = fl[4], baseR = fl[5], seed = fl[6], idx = fl[7] || 0;
      const pal = mood ? (mood[fl[1]] || basePal) : basePal;
      const bloom = Math.max(0.42, Math.min(1, 0.45 + 0.55 * grow - idx * 0.008));
      const R = baseR * (0.55 + 0.45 * bloom) * (wither ? 0.86 : 1);
      const pf = projectF(x, y, z);
      const fx = pf[0], fy = pf[1], zt = pf[2], f = pf[3];
      const rx = R * f * sxScale, ry = R * f * scale;
      const dim = -0.4 * (1 - Math.min(1.0, Math.max(0.0, (zt + 0.6) / 1.2))) - (wither ? 0.3 : 0) + (glow ? 0.12 : 0);
      const rot = seed + ang * 0.7;
      for (let row = Math.trunc(fy - ry) - 1; row <= Math.trunc(fy + ry) + 1; row++) {
        const dy = (row + 0.5 - fy) / ry;
        for (let col = Math.trunc(fx - rx) - 1; col <= Math.trunc(fx + rx) + 1; col++) {
          const dx = (col + 0.5 - fx) / rx;

          if (kind === "tulip") {
            const v = (1 - dy) / 2;
            if (v < 0 || v > 1) continue;
            const hw = 0.62 * bloom * Math.sin(Math.PI * 0.5 * Math.min(1.0, v * 1.5 + 0.05));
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
            if (s > reach * bloom) continue;
            const edge = s > reach - 0.14 ? -0.22 : 0.0;
            b = 0.62 - 0.22 * dx - 0.28 * dy + 0.12 * s + edge + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "rose") {
            const reach = 0.72 + 0.28 * Math.abs(Math.cos(nPet * ph / 2 + rot * 0.5 + s * 5));
            if (s > reach * bloom) continue;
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
            if (s > reach * bloom) continue;
            b = 0.68 - 0.2 * dy + 0.1 * s - (s > reach - 0.12 ? 0.2 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "lily") {
            const reach = 0.28 + 0.72 * Math.abs(Math.cos(nPet * (ph + rot) / 2)) ** 0.5;
            if (s > reach * bloom) continue;
            if (s < 0.13) {
              b = 0.7 + 0.1 * Math.sin(ph * 12) + dim;
              plot(col, row, zt + 0.08, "*", pick(center, b));
              continue;
            }
            b = 0.68 - 0.2 * dx - 0.25 * dy + 0.1 * s - (s > reach - 0.12 ? 0.2 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "peony") {
            const ruffle = 0.5 + 0.5 * Math.sin(nPet * ph + rot * 1.7 + s * 9);
            const reach = 0.72 + 0.28 * ruffle;
            if (s > reach * bloom) continue;
            if (s < 0.18) {
              b = 0.5 - 0.2 * dy + dim;
              plot(col, row, zt + 0.07, "@", pick(center, b));
              continue;
            }
            b = 0.62 - 0.2 * dx - 0.24 * dy + 0.12 * ruffle - (s > reach - 0.1 ? 0.18 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "carnation") {
            const ser = Math.sin(nPet * ph * 1.8 + rot * 2.2);
            const ruffle = 0.5 + 0.5 * Math.sin(nPet * ph * 1.3 + rot * 1.7 + s * 14);
            const reach = 0.62 + 0.38 * ruffle;
            if (s > reach * bloom) continue;
            if (s < 0.13) {
              b = 0.5 - 0.2 * dy + dim;
              plot(col, row, zt + 0.07, "@", pick(center, b));
              continue;
            }
            const edge = s > reach - 0.12 + 0.06 * ser ? -0.24 : 0.0;
            b = 0.6 - 0.18 * dx - 0.24 * dy + 0.1 * ser + edge + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "orchid") {
            const lobes = Math.abs(Math.cos(2.5 * (ph + rot * 0.4)));
            const reach = 0.42 + 0.58 * lobes;
            if (s > reach * bloom) continue;
            if (s < 0.2) {
              const lip = Math.abs(dy) < 0.4 && Math.abs(dx) < 0.55;
              b = 0.72 - 0.2 * dx + dim;
              plot(col, row, zt + 0.08, lip ? "@" : "o", pick(center, b));
              continue;
            }
            b = 0.7 - 0.18 * dx - 0.22 * dy + 0.12 * lobes - (s > reach - 0.1 ? 0.18 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "anemone") {
            const reach = 0.58 + 0.42 * Math.abs(Math.cos(3 * (ph + rot * 0.3)));
            if (s > reach * bloom) continue;
            if (s < 0.3) {
              const stamen = Math.sin(ph * 18 + s * 30) > 0.2;
              b = 0.4 + 0.25 * Math.sin(ph * 12) + dim;
              plot(col, row, zt + 0.08, stamen ? "*" : ".", pick(center, b));
              continue;
            }
            b = 0.7 - 0.18 * dx - 0.22 * dy + 0.1 * s - (s > reach - 0.1 ? 0.2 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "hydrangea") {
            const reach = 0.86 + 0.14 * Math.sin(ph * 9 + rot);
            if (s > reach * bloom) continue;
            const fl = Math.sin(s * 38 + ph * 10 + rot * 5);
            b = 0.42 + 0.22 * fl + 0.15 * (1 - s) + dim;
            ch = fl > 0.45 ? "*" : fl > -0.15 ? "+" : "·";
          } else if (kind === "poppy") {
            const reach = 0.52 + 0.48 * Math.abs(Math.cos(2 * (ph + rot * 0.4)));
            if (s > reach * bloom) continue;
            if (s < 0.2) {
              b = 0.4 + 0.2 * Math.sin(ph * 10) + dim;
              plot(col, row, zt + 0.08, s < 0.1 ? "@" : "*", pick(center, b));
              continue;
            }
            b = 0.68 - 0.2 * dx - 0.24 * dy + 0.08 * s - (s > reach - 0.1 ? 0.18 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else if (kind === "dahlia") {
            const point = Math.pow(Math.abs(Math.cos(nPet * (ph + rot) / 2)), 0.45);
            const reach = 0.5 + 0.5 * point;
            if (s > reach * bloom) continue;
            if (s < 0.12) {
              b = 0.5 - 0.2 * dy + dim;
              plot(col, row, zt + 0.07, "@", pick(center, b));
              continue;
            }
            b = 0.64 - 0.2 * dx - 0.24 * dy + 0.12 * point - (s > reach - 0.1 ? 0.2 : 0) + dim;
            ch = shade(PETAL_SHADE, b);
          } else {
            const ruffle = 0.5 + 0.5 * Math.sin(nPet * ph + rot * 1.7 + s * 9);
            const reach = 0.72 + 0.28 * ruffle;
            if (s > reach * bloom) continue;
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

    if (!plain) {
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
    }

    if (opt.creatures !== false && !plain) {
      const bee = project(0.38 * Math.sin(t * 0.75), 0.52 + 0.08 * Math.sin(t * 1.8), 0.18);
      const bx = Math.round(bee[0]), by = Math.round(bee[1]);
      const flap = Math.sin(t * 22) > 0;
      plot(bx - 2, by - 1, 1e7, flap ? "°" : "'", 231);
      plot(bx + 2, by - 1, 1e7, flap ? "°" : "'", 231);
      plot(bx - 1, by, 1e7, flap ? "\\" : "-", 220);
      plot(bx, by, 1e7, "o", 226);
      plot(bx + 1, by, 1e7, flap ? "/" : "-", 220);
      plot(bx, by - 1, 1e7, "'", 226);
      plot(bx, by + 1, 1e7, "=", 220);
      plot(bx - 3, by + 1, 1e7, "·", 220);

      const fly = project(0.34 * Math.cos(t * 0.45), 0.70 + 0.06 * Math.sin(t * 1.1), -0.14);
      const fx = Math.round(fly[0]), fy = Math.round(fly[1]);
      const open = Math.sin(t * 6) > 0;
      plot(fx - 2, fy - 1, 1e7, open ? "(" : "\\", 231);
      plot(fx + 2, fy - 1, 1e7, open ? ")" : "/", 231);
      plot(fx - 1, fy, 1e7, "*", 225);
      plot(fx, fy, 1e7, "o", 231);
      plot(fx + 1, fy, 1e7, "*", 225);
      plot(fx - 1, fy + 1, 1e7, open ? ")" : "/", 225);
      plot(fx + 1, fy + 1, 1e7, open ? "(" : "\\", 225);
      plot(fx, fy + 1, 1e7, "v", 226);
      plot(fx - 3, fy + 1, 1e7, "·", 225);
    }
    if (!plain) {
      for (const fl of flowers) {
        const dew = project(fl[0][0] - 0.03, fl[0][1] - fl[5] * 0.85, fl[0][2] + 0.02);
        if (Math.sin(t * 2.2 + fl[6]) > 0.35) plot(dew[0], dew[1], dew[2] + 0.2, "°", 255);
      }
    }
    if (secret) {
      const word = "JE T'AIME";
      const r = Math.trunc(cy - 0.05 * scale);
      const startCol = Math.trunc(cx - word.length);
      for (let i = 0; i < word.length; i++) plot(startCol + i * 2, r, 1e8, word[i], 226);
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
      ".bouquet-host{position:relative;width:100%;height:100%;overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;background:transparent!important;font-family:Consolas,'Courier New',monospace}" +
      ".bouquet-host .bouquet-photo-card{flex:0 0 auto;height:auto!important;margin:6px 10px 0;padding:6px;border-radius:14px;background:rgba(45,30,62,.92);border:1px solid rgba(255,255,255,.10);max-height:38%;overflow:hidden}" +
      ".bouquet-host .bouquet-photo{display:block;width:100%;height:auto;max-height:34vh;aspect-ratio:4/3;object-fit:cover;border-radius:8px;background:rgba(0,0,0,.2)}" +
      ".bouquet-host .bouquet-photo-caption{display:block;margin-top:6px;font-size:11px;line-height:1.35;color:#f4eaff;text-align:center}" +
      ".bouquet-host .bouquet-stage{position:relative;flex:0 0 auto;inset:auto;width:auto;height:min(40vh,290px)!important;min-height:160px;display:grid;place-items:center;overflow:hidden;margin:4px 10px 0;border-radius:18px;background:radial-gradient(circle at 50% 30%,#3a2b4f 0%,#1c1329 70%,#140d1e 100%);border:1px solid rgba(255,255,255,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 8px 20px rgba(40,20,60,.20)}" +
      ".bouquet-host pre.bouquet-screen{margin:0;max-width:100%;font:inherit;font-size:clamp(7px,1.15vw,15px);line-height:1;white-space:pre;user-select:none}" +
      ".bouquet-host pre.bouquet-probe{position:absolute;visibility:hidden;pointer-events:none;font:inherit;font-size:clamp(7px,1.15vw,15px);line-height:1;white-space:pre}" +
      ".bouquet-host .bouquet-head{position:absolute;top:6px;left:8px;right:8px;z-index:1;display:flex;justify-content:space-between;gap:8px;font-size:10px;letter-spacing:.5px;color:rgba(255,255,255,.55);pointer-events:none}" +
      ".bouquet-host .bouquet-message-card{flex:0 0 auto;height:auto!important;margin:6px 10px;padding:10px 12px;border-radius:14px;background:rgba(250,246,255,.96);color:#3a2c4c;border:1px solid #e7dcf3;box-shadow:0 4px 14px rgba(60,40,90,.10);font-family:Georgia,serif;font-size:12px;line-height:1.5;white-space:pre-wrap}" +
      ".bouquet-host .bouquet-music-card{flex:0 0 auto;height:auto!important;margin:0 10px 8px;padding:8px;border-radius:14px;background:rgba(45,30,62,.92);border:1px solid rgba(255,255,255,.10)}" +
      ".bouquet-host .bouquet-music-title{display:block;margin:0 0 6px;font-size:11px;color:#f4eaff;text-align:center}" +
      ".bouquet-host .bouquet-music-card iframe{display:block;width:100%;height:152px;border:0;border-radius:8px;background:#fff}" +
      ".bouquet-host .bouquet-bar{position:sticky;flex:0 0 auto;left:auto;right:auto;bottom:0;min-height:34px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 8px;background:rgba(0,0,0,.28);border-top:1px solid rgba(255,255,255,.09);font-size:11px;color:#e8dff5;z-index:2}" +
      ".bouquet-host .bouquet-nav{display:flex;align-items:center;gap:5px;flex:0 0 auto}" +
      ".bouquet-host .bouquet-bar button{height:22px;min-width:26px;padding:0 7px;border:1px solid #6b5b82;background:#211a33;color:#e8dff5;font:inherit;cursor:pointer}" +
      ".bouquet-host .bouquet-bar button:hover{background:#3a2b55}" +
      ".bouquet-host .bouquet-separator{flex:0 0 auto;height:1px!important;min-height:0!important;max-height:1px!important;margin:3px 18px;overflow:hidden;background:linear-gradient(90deg,transparent,rgba(139,111,214,.30),transparent)}" +
      ".bouquet-host [hidden]{display:none!important}" +
      ".bouquet-host .bouquet-tools{position:absolute;left:8px;right:8px;bottom:8px;display:flex;flex-wrap:wrap;gap:5px;padding:8px;border-radius:12px;background:rgba(18,10,30,.94);border:1px solid rgba(255,255,255,.16);z-index:3}" +
      ".bouquet-host .bouquet-tools button{height:24px;padding:0 8px;border:1px solid #6b5b82;border-radius:10px;background:#2a1f40;color:#f4eaff;font:inherit;cursor:pointer}" +
      ".bouquet-host .bouquet-tools button:hover{background:#44305f}" +
      ".bouquet-host .bouquet-panel{position:absolute;left:8px;right:8px;top:26px;bottom:8px;overflow:auto;padding:12px 14px;border-radius:14px;background:rgba(250,246,255,.96);color:#3a2c4c;font:12px/1.55 Georgia,serif;z-index:4}" +
      ".bouquet-host .bouquet-panel h3{margin:0 0 8px;font-size:15px;color:#8d3b63}" +
      ".bouquet-host .bouquet-panel p{margin:6px 0}" +
      ".bouquet-host .bouquet-panel button{margin:4px 4px 0 0;padding:5px 9px;border:1px solid #c39ab0;border-radius:10px;background:#fff;color:#7d3459;font:inherit;cursor:pointer}" +
      ".bouquet-host .bouquet-panel button.on{background:#f7d8e8}" +
      ".bouquet-host .bouquet-postcard{border:8px solid #fff;border-radius:4px;background:linear-gradient(135deg,#fff6fa,#f3e8ff);padding:12px;box-shadow:0 6px 18px rgba(0,0,0,.18)}" +
      ".bouquet-host .bouquet-stamp{float:right;width:48px;height:56px;display:grid;place-items:center;border:1px dashed #b06f96;color:#b06f96;font-size:22px}" +
      ".bouquet-confetti{position:absolute;top:-14px;left:var(--x);font-size:16px;color:var(--c);pointer-events:none;z-index:5;animation:bouquet-fall 2.2s linear forwards}" +
      "@keyframes bouquet-fall{to{transform:translateY(320px) rotate(24deg);opacity:0}}" +
      ".bouquet-host.is-paused .bouquet-stage{filter:saturate(.7)}" +
      ".bouquet-host.is-withered .bouquet-screen{filter:sepia(.45) saturate(.65)}" +
      "body[data-theme='night'] .bouquet-host .bouquet-screen{filter:drop-shadow(0 0 4px rgba(255,190,220,.4))}";
    document.head.appendChild(css);
  }

  function mount(options) {
    const opts = options || {};
    injectStyle();
    const container = typeof opts.container === "string" ? document.querySelector(opts.container) : opts.container;
    const host = container || document.body;
    let index = Math.max(0, Math.min(BOUQUETS.length - 1, Number(opts.index) || 0));
    const message = opts.message || DEFAULT_MESSAGE;
    const preview = opts.preview === true;
    const showControls = opts.showControls !== false;
    const showNav = opts.showNav !== false && !global.ADVENT_ONLY_DAY_1;
    const state = {
      grow: 0.45,
      wither: false,
      secret: false,
      glow: document.body && document.body.dataset && document.body.dataset.theme === "night",
      mood: null,
      creatures: opts.creatures !== false
    };
    const moods = [
      { name: "Rose", bg: null, pal: null },
      { name: "Or", bg: "radial-gradient(circle at 50% 32%, #4b3320 0%, #120b06 80%)", pal: { lily: IVORY, daisy: YELLOW, rose: LAVENDER, tulip: PAPER, sunflower: YELLOW, peony: ORANGE } },
      { name: "Violet", bg: "radial-gradient(circle at 50% 32%, #38234c 0%, #10081a 80%)", pal: { lily: LAVENDER, daisy: BLUSH, rose: PURPLE, tulip: LAVENDER, sunflower: LAVENDER, peony: PINK } },
      { name: "Nuit", bg: "radial-gradient(circle at 50% 32%, #14243d 0%, #050914 80%)", pal: { lily: IVORY, daisy: BLUE, rose: LAVENDER, tulip: BLUE, sunflower: LAVENDER, peony: BLUSH } }
    ];
    let moodIndex = 0;
    let growStart = performance.now();

    host.classList.add("bouquet-host");
    host.innerHTML =
      '<div class="bouquet-photo-card" hidden><img class="bouquet-photo" alt=""><span class="bouquet-photo-caption"></span></div>' +
      '<div class="bouquet-separator" aria-hidden="true"></div>' +
      '<div class="bouquet-stage"><pre class="bouquet-screen"></pre><div class="bouquet-head"><span class="bouquet-name"></span><span class="bouquet-count"></span></div></div>' +
      '<pre class="bouquet-probe">' + Array(10).fill("MMMMMMMMMM").join("\n") + "</pre>" +
      '<div class="bouquet-separator" aria-hidden="true"></div>' +
      '<div class="bouquet-message-card" hidden><span class="bouquet-message"></span></div>' +
      '<div class="bouquet-separator" aria-hidden="true"></div>' +
      '<div class="bouquet-music-card" hidden><span class="bouquet-music-title">Musique du jour</span><iframe class="bouquet-music-frame" title="Musique du jour" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>' +
      (showControls
        ? '<div class="bouquet-bar"><span class="bouquet-nav">' + (showNav ? '<button data-act="prev" title="Précédent">‹</button>' : '') + '<button data-act="pause" title="Pause">❚❚</button></span><span class="bouquet-note"></span><span class="bouquet-nav"><button data-act="tools" title="Plus">✿</button>' + (showNav ? '<button data-act="next" title="Suivant">›</button>' : '') + '</span></div>' +
          '<div class="bouquet-tools" hidden>' +
          '<button data-act="fiche">Fiche botanique</button>' +
          '<button data-act="offer">Offrir ce bouquet</button>' +
          '<button data-act="custom">Composer</button>' +
          '<button data-act="wither">Faner / Raviver</button>' +
          '<button data-act="secret">Voir le mot</button>' +
          '<button data-act="mood">Ambiance</button>' +
          '<button data-act="card">Carte postale</button>' +
          '</div><div class="bouquet-panel" hidden></div>'
        : "");

    const screen = host.querySelector(".bouquet-screen");
    const photoCard = host.querySelector(".bouquet-photo-card");
    const photo = host.querySelector(".bouquet-photo");
    const photoCaption = host.querySelector(".bouquet-photo-caption");
    const messageCard = host.querySelector(".bouquet-message-card");
    const messageEl = host.querySelector(".bouquet-message");
    const musicCard = host.querySelector(".bouquet-music-card");
    const musicFrame = host.querySelector(".bouquet-music-frame");
    const probe = host.querySelector(".bouquet-probe");
    const label = host.querySelector(".bouquet-name");
    const count = host.querySelector(".bouquet-count");
    const bar = host.querySelector(".bouquet-bar");
    const tools = host.querySelector(".bouquet-tools");
    const panel = host.querySelector(".bouquet-panel");

    let current = BOUQUETS[index];
    let scene = buildScene(current);
    let altScene = current.transform ? buildScene(Object.assign({}, current, { flowers: current.altFlowers, name: "Bouquet final — éternel" })) : null;
    const hearts = [];
    let cols = 80, rows = 24;
    let animTime = 0;
    let paused = false;
    let last = performance.now();
    let acc = 0;
    let needRedraw = true;
    let raf = 0;
    let usingAlt = false;
    let photoToken = 0;

    function measure() {
      const rect = probe.getBoundingClientRect();
      const cw = rect.width / 10 || 8;
      const ch = rect.height / 10 || 14;
      const stage = host.querySelector(".bouquet-stage");
      cols = Math.max(20, Math.floor(stage.clientWidth / cw) - 1);
      rows = Math.max(12, Math.floor(stage.clientHeight / ch) - 1);
      needRedraw = true;
    }

    function closePanel() {
      if (panel) {
        panel.hidden = true;
        panel.innerHTML = "";
      }
      if (tools) tools.hidden = true;
    }

    function openPanel(html) {
      if (!panel) return;
      panel.innerHTML = html;
      panel.hidden = false;
      if (tools) tools.hidden = true;
      needRedraw = true;
    }

    function setNote(text) {}

    function photoCandidates(bouquet) {
      const list = [];
      const day = String((bouquet && bouquet.day) || 1).padStart(2, "0");
      const exts = ["jpg", "jpeg", "png", "webp", "gif", "avif"];
      const names = ["image", "photo", "bouquet", "fleur", "day-" + day];
      const folders = [];
      if (bouquet && typeof bouquet.photoFolder === "string" && bouquet.photoFolder.length) folders.push(bouquet.photoFolder.replace(/\/+$/, ""));
      folders.push("photos/day-" + day);
      if (bouquet && typeof bouquet.photo === "string" && bouquet.photo.length) list.push(bouquet.photo);
      if (bouquet && Array.isArray(bouquet.photos)) {
        bouquet.photos.forEach(function (src) { if (typeof src === "string" && src.length) list.push(src); });
      }
      folders.forEach(function (folder) {
        names.forEach(function (name) {
          exts.forEach(function (ext) { list.push(folder + "/" + name + "." + ext); });
        });
      });
      const roots = ["photos/day-" + day, "photos/" + day];
      roots.forEach(function (root) {
        exts.forEach(function (ext) { list.push(root + "." + ext); });
      });
      return list;
    }

    function hidePhoto() {
      if (photoCard) photoCard.hidden = true;
      if (photo) photo.removeAttribute("src");
      if (photoCaption) photoCaption.textContent = "";
    }

    function applyPhoto() {
      if (!photo || !photoCard) return;
      if (preview) { photoCard.hidden = true; return; }
      const token = ++photoToken;
      const candidates = photoCandidates(current);
      function next(i) {
        if (token !== photoToken) return;
        if (i >= candidates.length) {
          hidePhoto();
          return;
        }
        const src = candidates[i];
        const test = new Image();
        test.onload = function () {
          if (token !== photoToken) return;
          photo.src = src;
          photo.alt = current.photoAlt || current.name || "";
          if (photoCaption) photoCaption.textContent = current.photoCaption || current.photoMessage || "";
          photoCard.hidden = false;
          measure();
        };
        test.onerror = function () { next(i + 1); };
        test.src = src;
      }
      hidePhoto();
      next(0);
    }

    function spotifyEmbedUrl(value) {
      if (!value) return null;
      let raw = value;
      if (typeof raw === "object") raw = raw.src || raw.url || raw.uri || raw.track || null;
      if (!raw) return null;
      raw = String(raw);
      if (raw.indexOf("open.spotify.com/embed/") !== -1) return raw;
      if (raw.indexOf("spotify:track:") === 0) return "https://open.spotify.com/embed/track/" + raw.slice("spotify:track:".length);
      const match = raw.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]+)/i);
      if (!match) return null;
      return "https://open.spotify.com/embed/" + match[1] + "/" + match[2] + "?utm_source=generator";
    }

    function applyMusic() {
      if (!musicCard || !musicFrame) return;
      if (preview) {
        musicCard.hidden = true;
        musicFrame.removeAttribute("src");
        return;
      }
      const source = current.music || current.spotify || current.track || current.song || null;
      const embed = spotifyEmbedUrl(source);
      if (!embed) {
        musicCard.hidden = true;
        musicFrame.removeAttribute("src");
        return;
      }
      musicFrame.src = embed;
      musicCard.hidden = false;
    }

    function applyMessage() {
      if (!messageCard || !messageEl) return;
      if (preview) { messageCard.hidden = true; return; }
      const text = current.message || message || "";
      messageEl.textContent = text;
      messageCard.hidden = !text;
    }

    function select(i) {
      index = mod(i, BOUQUETS.length);
      current = BOUQUETS[index];
      scene = buildScene(current);
      altScene = current.transform ? buildScene(Object.assign({}, current, { flowers: current.altFlowers, name: "Bouquet final — éternel" })) : null;
      usingAlt = false;
      hearts.length = 0;
      state.grow = 0.45;
      growStart = performance.now();
      host.style.background = current.bg;
      label.textContent = current.icon + "  " + current.name;
      count.textContent = "Jour " + current.day + " / 24";
      setNote(current.scent ? "Parfum : " + current.scent : "");
      closePanel();
      needRedraw = true;
      applyPhoto();
      applyMusic();
      applyMessage();
    }

    function togglePause() {
      paused = !paused;
      last = performance.now();
      host.classList.toggle("is-paused", paused);
      const btn = bar && bar.querySelector('[data-act="pause"]');
      if (btn) btn.textContent = paused ? "▶" : "❚❚";
    }

    function confetti() {
      const glyphs = ["♥", "✿", "❦", "*"];
      const colors = ["#ff7d9c", "#ffd166", "#c6a4ff", "#ffffff"];
      for (let i = 0; i < 20; i++) {
        const s = document.createElement("span");
        s.className = "bouquet-confetti";
        s.textContent = glyphs[i % glyphs.length];
        s.style.setProperty("--x", (6 + Math.random() * 88) + "%");
        s.style.setProperty("--c", colors[i % colors.length]);
        s.style.animationDelay = (Math.random() * 0.6) + "s";
        host.appendChild(s);
        setTimeout(function () { s.remove(); }, 3000);
      }
    }

    function openFiche() {
      openPanel(
        "<h3>" + current.icon + " " + current.name + "</h3>" +
        "<p><strong>Jour " + current.day + " · palier " + current.tier + "</strong></p>" +
        "<p>" + current.botany + "</p>" +
        "<p><strong>Parfum :</strong> " + current.scent + "</p>" +
        "<p><strong>Message caché :</strong> " + current.secret + "</p>" +
        '<button data-close="1">Fermer</button>'
      );
    }

    function openCard() {
      openPanel(
        '<div class="bouquet-postcard">' +
        '<div class="bouquet-stamp">♥</div>' +
        "<h3>Jour " + current.day + " — " + current.name + "</h3>" +
        "<p><em>" + current.botany + "</em></p>" +
        "<p><strong>Parfum :</strong> " + current.scent + "</p>" +
        "<p>" + current.secret + "</p>" +
        "<p style='text-align:right'>Pour Cécile, avec tout mon cœur.</p>" +
        "</div>" +
        '<button data-close="1">Fermer</button>'
      );
    }

    function openCustom() {
      const kinds = [["lily", "Lys"], ["rose", "Rose"], ["daisy", "Marguerite"], ["tulip", "Tulipe"], ["sunflower", "Tournesol"], ["peony", "Pivoine"], ["carnation", "Œillet"], ["orchid", "Orchidée"], ["anemone", "Anémone"], ["hydrangea", "Hortensia"], ["poppy", "Coquelicot"], ["dahlia", "Dahlia"]];
      let html = "<h3>Composer le bouquet</h3><p>Choisis la fleur qui dominera ce bouquet.</p>";
      for (const k of kinds) html += '<button data-kind="' + k[0] + '">' + k[1] + "</button>";
      html += '<p><button data-close="1">Fermer</button></p>';
      openPanel(html);
    }

    function applyCustom(kind) {
      const pals = {
        lily: [WHITE, BLUSH, IVORY],
        rose: [RED, PINK, BURGUNDY],
        daisy: [IVORY, BLUE, LAVENDER],
        tulip: [PINK, RED, YELLOW],
        sunflower: [YELLOW, ORANGE],
        peony: [PINK, BLUSH, WHITE],
        carnation: [PINK, RED, BLUSH],
        orchid: [WHITE, PINK, LAVENDER],
        anemone: [BLUSH, PINK, WHITE],
        hydrangea: [BLUE, LAVENDER, BLUSH],
        poppy: [RED, ORANGE, YELLOW],
        dahlia: [PINK, BLUSH, PURPLE]
      };
      const pal = pals[kind] || [BLUSH];
      const centers = { tulip: null, sunflower: DARK_CENTER, anemone: DARK_CENTER, poppy: DARK_CENTER, carnation: DARK_CENTER, hydrangea: BLUSH };
      const center = Object.prototype.hasOwnProperty.call(centers, kind) ? centers[kind] : GOLD_CENTER;
      const pet = kind === "sunflower" ? 18 : kind === "daisy" ? 10 : kind === "carnation" || kind === "dahlia" ? 14 : kind === "orchid" ? 5 : kind === "anemone" ? 7 : kind === "hydrangea" ? 8 : kind === "poppy" ? 4 : kind === "peony" ? 9 : 6;
      const r = kind === "sunflower" ? 0.18 : kind === "daisy" ? 0.10 : kind === "carnation" ? 0.11 : kind === "orchid" || kind === "poppy" || kind === "peony" ? 0.16 : kind === "anemone" || kind === "dahlia" ? 0.15 : kind === "hydrangea" ? 0.15 : 0.15;
      const flowers = [];
      for (let i = 0; i < 8; i++) flowers.push(spec(kind, pal[i % pal.length], center, pet, r));
      current = Object.assign({}, current, { flowers: flowers, tier: Math.max(current.tier, 3) });
      scene = buildScene(current);
      state.grow = 0.45;
      growStart = performance.now();
      setNote("Bouquet recomposé ♥");
      closePanel();
      needRedraw = true;
      applyPhoto();
      applyMusic();
      applyMessage();
    }

    function cycleMood() {
      moodIndex = (moodIndex + 1) % moods.length;
      const mood = moods[moodIndex];
      state.mood = mood.pal;
      host.style.background = mood.bg || current.bg;
      setNote("Ambiance : " + mood.name);
      needRedraw = true;
    }

    function tick(now) {
      let dt = (now - last) / 1000;
      last = now;
      if (dt > 0.1) dt = 0.1;
      if (!paused) {
        animTime += dt;
        state.grow = Math.min(1, 0.45 + (now - growStart) / 1600 * 0.55);
        updateHearts(hearts, current.hearts, dt);
        if (current.transform && altScene) {
          const nextAlt = Math.cos(animTime * SPIN_SPEED) < 0;
          if (nextAlt !== usingAlt) {
            usingAlt = nextAlt;
            setNote(usingAlt ? "Le bouquet se transforme…" : (current.scent ? "Parfum : " + current.scent : message));
            needRedraw = true;
          }
        }
        acc += dt;
      }
      if (needRedraw || acc >= 1 / FPS) {
        const active = usingAlt && altScene ? altScene : scene;
        screen.innerHTML = render(active, animTime, cols, rows, hearts, " ", state);
        needRedraw = false;
        acc = 0;
      }
      raf = requestAnimationFrame(tick);
    }

    if (bar) {
      host.addEventListener("click", (e) => {
        const close = e.target.closest("[data-close]");
        if (close) {
          closePanel();
          return;
        }
        const kind = e.target.closest("[data-kind]");
        if (kind) {
          applyCustom(kind.dataset.kind);
          return;
        }
        const btn = e.target.closest("button[data-act]");
        if (!btn) return;
        const act = btn.dataset.act;
        if (act === "prev") select(index - 1);
        else if (act === "next") select(index + 1);
        else if (act === "pause") togglePause();
        else if (act === "tools") tools.hidden = !tools.hidden;
        else if (act === "fiche") openFiche();
        else if (act === "card") openCard();
        else if (act === "custom") openCustom();
        else if (act === "offer") {
          confetti();
          setNote("Offert à Cécile ♥");
        } else if (act === "wither") {
          state.wither = !state.wither;
          host.classList.toggle("is-withered", state.wither);
          setNote(state.wither ? "Le bouquet se fane… clique encore pour le raviver." : "Le bouquet reprend vie ♥");
          needRedraw = true;
        } else if (act === "secret") {
          state.secret = !state.secret;
          setNote(state.secret ? "Un mot se cache dans les pétales…" : (current.scent ? "Parfum : " + current.scent : message));
          needRedraw = true;
        } else if (act === "mood") cycleMood();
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
