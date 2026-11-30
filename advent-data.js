// Les 24 cases du calendrier de Cécile.
// Tout se personnalise ici : change les textes, l'ordre, les cadeaux.
// kind: "app" (bouquet, music, game, rubik, journal, letter, secret),
//       "note", "riddle", "souvenir", "desktop".

window.ADVENT_DATA = {
  year: 2026,
  title: "Le calendrier de Cécile",
  days: [
    {
      day: 1,
      kind: "app",
      appId: "bouquet",
      args: { index: 0 },
      title: "Lys blancs & lisianthus",
      intro: "Bienvenue dans ton calendrier, Cécile. Une case par jour, jusqu'à Noël. On commence tout en douceur, avec un bouquet clair comme le matin."
    },
    {
      day: 2,
      kind: "note",
      title: "Un petit mot",
      text: "Pas de grande mise en scène aujourd'hui : juste un mot pour te rappeler que tu rends les choses plus belles, même quand tu ne fais rien de spécial. ♥"
    },
    {
      day: 3,
      kind: "app",
      appId: "bouquet",
      args: { index: 1 },
      title: "Roses rouges",
      intro: "Les classiques. Ceux qu'on offre quand les mots ne suffisent pas."
    },
    {
      day: 4,
      kind: "app",
      appId: "music",
      title: "Ta première playlist",
      intro: "Un peu de musique pour accompagner ce début de décembre. Colle ton lien Spotify dans le lecteur, ou ajoute un fichier."
    },
    {
      day: 5,
      kind: "riddle",
      title: "Devinette",
      text: "Je suis fait de pétales et de silence. Je ne parle pas, mais je dis tout. Qui suis-je ?",
      answer: "Un bouquet. Évidemment."
    },
    {
      day: 6,
      kind: "app",
      appId: "bouquet",
      args: { index: 2 },
      title: "Tournesols & soleil d'automne",
      intro: "Un peu de soleil à garder sur le bureau, même quand le ciel est gris."
    },
    {
      day: 7,
      kind: "app",
      appId: "game",
      title: "La chasse aux cœurs",
      intro: "30 secondes pour attraper un maximum de cœurs. Petit entraînement avant les vrais."
    },
    {
      day: 8,
      kind: "note",
      title: "Une pensée",
      text: "Si je pouvais t'offrir une journée, elle commencerait par un rayon de soleil sur ton réveil et finirait par un fou rire. En attendant, garde celle-ci."
    },
    {
      day: 9,
      kind: "app",
      appId: "bouquet",
      args: { index: 3 },
      title: "Pivoines rose poudré",
      intro: "Des pétales un peu froissés, comme les bonnes journées qui restent."
    },
    {
      day: 10,
      kind: "souvenir",
      title: "Souvenir",
      text: "Les meilleures choses ne se prévoient pas toujours. Parfois, elles arrivent juste parce qu'on était là au bon moment.",
      glyph: "❀"
    },
    {
      day: 11,
      kind: "app",
      appId: "bouquet",
      args: { index: 4 },
      title: "Lavande & bleuets",
      intro: "Un bouquet des champs, pour les promenades qu'on n'a pas encore faites."
    },
    {
      day: 12,
      kind: "app",
      appId: "music",
      title: "Deuxième playlist",
      intro: "La musique du jour 12. À écouter fort ou tout doucement, selon l'humeur."
    },
    {
      day: 13,
      kind: "note",
      title: "Tu es déjà beaucoup",
      text: "Tu n'as pas besoin de faire beaucoup pour être aimée. Tu es déjà beaucoup, exactement comme tu es."
    },
    {
      day: 14,
      kind: "app",
      appId: "bouquet",
      args: { index: 5 },
      title: "Tulipes du printemps",
      intro: "Le premier bouquet de la saison, celui qui fait sourire avant même qu'on parle."
    },
    {
      day: 15,
      kind: "app",
      appId: "rubik",
      title: "Le Rubik 3×3",
      intro: "Un petit casse-tête pour occuper tes doigts. Tu n'es pas obligée de le finir aujourd'hui."
    },
    {
      day: 16,
      kind: "riddle",
      title: "Deuxième devinette",
      text: "Plus on en donne, plus il grandit. Qu'est-ce que c'est ?",
      answer: "L'amour. Celui-là, on le garde."
    },
    {
      day: 17,
      kind: "app",
      appId: "journal",
      title: "Ton journal",
      intro: "Un carnet rien qu'à toi. Écris ce que tu veux, il s'en souviendra."
    },
    {
      day: 18,
      kind: "app",
      appId: "music",
      title: "Troisième playlist",
      intro: "La dernière playlist du calendrier. Pour les soirs où on a envie de rester un peu."
    },
    {
      day: 19,
      kind: "note",
      title: "Ce soir",
      text: "Ce soir, ferme les yeux deux secondes. Voilà : c'était moi qui pensais à toi."
    },
    {
      day: 20,
      kind: "app",
      appId: "letter",
      title: "La lettre",
      intro: "Quelque chose que je voulais te dire, et que je préfère écrire."
    },
    {
      day: 21,
      kind: "souvenir",
      title: "Un jour",
      text: "Un jour, on regardera cette période en se disant qu'on a bien fait de s'aimer.",
      glyph: "♥"
    },
    {
      day: 22,
      kind: "note",
      title: "Demain",
      text: "Demain, la dernière case. Mais ce n'est pas la fin de quelque chose : c'est le début du reste."
    },
    {
      day: 23,
      kind: "app",
      appId: "secret",
      title: "un_secret.txt",
      intro: "Un petit fichier qui n'apparaît que si on cherche bien. Tu l'as trouvé."
    },
    {
      day: 24,
      kind: "desktop",
      title: "Le Bureau de Cécile",
      intro: "Tu as ouvert tout le calendrier. Maintenant, le bureau est à toi : les six bouquets, la lettre, la musique, le journal, les jeux.",
      text: "Je t'aime fort, Cécile. Aujourd'hui et tous les autres jours."
    }
  ]
};
