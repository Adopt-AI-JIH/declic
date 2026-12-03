/* ==========================================================================
   Déclic · Internationalisation FR / EN (zéro dépendance)
   Gère le sélecteur de langue 🇫🇷 / 🇬🇧 en haut à droite et toutes les chaînes
   de l'interface (accueil, pôles, 6 techniques, phases de jeu, règles, fin).
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY = "declic_lang_v1";

  const DICT = {
    fr: {
      docTitle: "Déclic · Ministère de la Vérité",
      langLabel: "Choisir la langue",
      hudTag: "Déclic · serious game",
      heroT1: "Ministère",
      heroT2: "de la Vérité",
      heroSub: "Suis-je manipulé ? Si oui, pourquoi ?",
      heroSeal: "République de Frankia · ORACLE, IA officielle d’information · Toute information diffusée est certifiée ✓",
      reticleText: "ORACLE · IA OFFICIELLE · INFO CERTIFIÉE ·",
      formatAria: "Format du jeu",
      modeVirtualTitle: "Jeu virtuel",
      modeVirtualDesc: "Jouer en ligne, ici, contre les autres pôles",
      modePhysicalTitle: "Jeu physique",
      modePhysicalDesc: "Imprimer le kit : cartes news, contexte, fiches pôles",
      step1: "Étape 1",
      chooseModule: "Choisissez un module",
      modulePrefix: "Module",
      modules: {
        democratie: {
          name: "Démocratie nationale",
          tag: "Le quotidien, près de chez vous",
          desc: "Des affaires de proximité : la mairie, l’usine d’à côté, le journal du coin. Là où la désinformation touche votre vie de tous les jours."
        },
        souverainete: {
          name: "Souveraineté nationale",
          tag: "Frankia face au monde",
          desc: "Quand des puissances étrangères, des intérêts économiques ou des machines cherchent à peser sur les choix de tout un pays."
        }
      },
      themes: {
        affaires: "Affaires publiques locales",
        politique: "Politique locale",
        entreprises: "Entreprises locales",
        faitsdivers: "Faits divers",
        ingerence: "Ingérence étrangère",
        geopolitique: "Géopolitique",
        gueco: "Guerre économique",
        guerre: "Guerre",
        europa: "Europa",
        ia: "IA",
        cyber: "Cyberattaque"
      },
      step2: "Étape 2",
      soonTitle: "Ce module arrive bientôt",
      soonLead: "ORACLE prépare encore ses affaires pour ce module. En attendant, vous pouvez jouer au module Démocratie nationale.",
      printEyebrow: "Étape 2 · Kit à imprimer",
      printTitle: "Le jeu physique arrive bientôt",
      printLead: "Un PDF prêt à imprimer, pour jouer sans écran en classe, en association ou en EHPAD. Un meneur lit les annonces d’ORACLE, les joueurs posent leurs cartes face cachée.",
      printKit: [
        ["Fiches contexte", "L’annonce et le contexte de chaque manche"],
        ["Cartes news", "Vraies infos et fausses infos de chaque pôle"],
        ["Fiches pôles", "Rôle, acteur local et intérêt secret"],
        ["Cartes techniques", "Les mécanismes de désinformation à repérer"],
        ["Jetons et score", "Confiance, Intérêt, feuille de marque"],
        ["Règles et corrigé", "Pour le meneur, avec le débrief"]
      ],
      printBtn: "Télécharger le PDF (bientôt)",
      chooseScenario: "Choisissez un scénario",
      scenarioNote: "",
      randomEyebrow: "Inédit",
      randomTitle: "Scénario aléatoire",
      randomDesc: "ORACLE invente une affaire nouvelle à chaque partie.",
      step3: "Étape 3",
      choosePole: "Choisissez votre pôle",
      poleLead: "Au lancement de la partie, vous découvrirez qui vous incarnez dans l’affaire et l’intérêt que vous défendez. À chaque manche, l’un des six pôles glisse en secret une fausse information à ORACLE.",
      reflexHome: "Face à chaque info : suis-je manipulé ? Si oui, pourquoi ?",
      startGame: "Lancer la partie",
      poles: {
        media: { name: "Média", role: "Presse, radio, télé et sites d’info" },
        reseaux: { name: "Réseaux sociaux", role: "Influenceurs et comptes viraux" },
        entreprises: { name: "Entreprises", role: "Industriels et lobbies" },
        association: { name: "Association", role: "ONG, collectifs et associations" },
        politique: { name: "Politique", role: "Élus, partis et candidats" },
        etranger: { name: "Puissance étrangère", role: "Un État étranger et ses relais" }
      },
      techs: {
        emotion: ["Émotion", "Le message cherche à faire peur, indigner ou attendrir pour couper la réflexion."],
        urgence: ["Urgence", "« Vite », « partagez avant que ce soit censuré » : on pousse à réagir sans vérifier."],
        autorite: ["Fausse autorité", "Un expert, un institut ou une source « officielle » invérifiable sert de caution."],
        consensus: ["Faux consensus", "« Tout le monde le dit », « 9 sur 10 » : on fait croire que tout le monde est d’accord."],
        polarisation: ["Polarisation", "On désigne un camp coupable, « eux » contre « nous », pour diviser."],
        dilemme: ["Faux dilemme", "On réduit le choix à deux options extrêmes, comme s’il n’y en avait pas d’autres."]
      },
      levels: { banale: "Banale", surprenante: "Surprenante", invraisemblable: "Invraisemblable mais vraie" },
      creds: { 1: "Crédible", 2: "Douteuse", 3: "Invraisemblable" },
      roundOf: (cur, total) => `Manche ${cur} sur ${total}`,
      restartBtn: "Recommencer depuis le début",
      you: "Vous",
      youInline: " (vous)",
      youDot: " · vous",
      discreditedDot: " · discrédité",
      trust: "Confiance",
      interest: "Intérêt",
      discreditedOut: "Discrédité · ne joue plus",
      oracleTag: "ORACLE · bulletin officiel",
      cardCert: "ORACLE · information certifiée ✓",
      sourcePrefix: "Source :",
      fakeLabel: "Fausse",
      trueLabel: "Vraie",
      stampFake: "FAUX",
      stampTrue: "VRAI",
      contextTitle: "Le contexte",
      caseFileSoFar: "Le dossier de l’affaire · ce qu’on sait déjà",
      fakeInfoOf: (owner, unmasked, text) => `Fausse info de ${owner} ${unmasked ? "démasquée" : "passée inaperçue"} : « ${text} »`,
      noFakeSoFar: (owner) => `Pas de fausse info (${owner} a bluffé ou était discrédité).`,
      actorsTitle: "Les acteurs et leurs intérêts",
      wantsPrefix: "Veut :",
      secretDesinfoTitle: "Secret · vous êtes le désinformateur",
      secretDesinfoText: (interest) => `Votre intérêt : <strong>${interest}</strong>. Choisissez une fausse info qui le sert, ou bluffez avec une vraie. Cette manche, vous ne votez pas.`,
      notDesinfoHint: "Un des pôles est le désinformateur de cette manche. Ce n’est pas vous. Avec le contexte, qui aurait intérêt à mentir ?",
      viewHandBtn: "Voir ma main",
      handTitle: "Votre main · choisissez une carte à confier à ORACLE",
      yourInterestEyebrow: "Votre intérêt",
      handDesinfoHint: (interest) => `${interest}. Plus la fausse info est invraisemblable, plus elle rapporte, mais plus elle risque d’être démasquée.`,
      handHonestHint: "Une info vraie qui passe rapporte un peu d’Intérêt. Une info invraisemblable mais vraie rapporte plus, mais risque d’être prise pour fausse.",
      submitCardBtn: "Confier cette carte à ORACLE",
      yourCardChip: "Votre carte",
      desinfoNoVoteTitle: "Vous êtes le désinformateur",
      desinfoNoVoteText: "Vous ne votez pas. Les autres pôles réfléchissent : votre carte va-t-elle passer ?",
      vote1Title: "Vote 1 · Quelle info est fausse ?",
      vote1Hint: "Cliquez sur une carte ci-dessus, ou :",
      allTrueBtn: "Toutes les infos sont vraies",
      vote2Title: "Vote 2 · Comment manipule-t-elle ?",
      vote2Hint: "1 ou 2 techniques. Survolez-les pour leur définition.",
      vote3Title: "Vote 3 · Qui l’a injectée, et pourquoi ?",
      vote3Hint: "À qui cette fausse info profite-t-elle ?",
      submitVoteBtn: "Valider mon vote",
      hintWait: "Le vote s’ouvre à la fin de la délibération. Préparez votre réponse.",
      hintComplete23: "Complétez les votes 2 et 3.",
      hintPickOne: "Désignez une carte ou déclarez toutes les infos vraies.",
      feedTitle: "Table de flux",
      reflexCard: "Pour chaque carte : suis-je manipulé ? Si oui, pourquoi ?",
      polesThinking: "Les pôles réfléchissent",
      deliberation: "Délibération",
      botsReading: "Les autres pôles lisent les cartes…",
      timeUp: "Temps écoulé",
      chatOpeners: [
        "Je relis les cartes une par une…",
        "Une de ces infos sent le piège.",
        "Posons-nous la question : qui gagne si on y croit ?",
        "Attention aux sources, certaines sont très vagues.",
        "On se rappelle ce qui s’est passé aux manches d’avant ?"
      ],
      chatAllTrue: "Pour moi, tout a l’air vrai cette fois. Les sources tiennent la route.",
      chatWhyTech: (tech) => `Ça joue sur ${tech}.`,
      chatWhyImplausible: "C’est trop gros pour être vrai, non ?",
      chatWhySource: "La source me paraît légère.",
      chatSuspect: (ex, why) => `Je soupçonne « ${ex} » ${why}`,
      chatMotive: (pole, interest) => `À qui ça profite ? Je pense à ${pole}, qui veut : ${interest}.`,
      revealEyebrow: "Révélation",
      fakeWasTitle: "La fausse info était…",
      slippedBy: (pole, actor) => `Glissée par ${pole} · ${actor}`,
      unmaskedByTable: "Démasquée par la table.",
      passedByTable: "Elle est passée : la table ne l’a pas démasquée.",
      whatToNotice: "Ce qu’il fallait voir",
      qManipulated: "Suis-je manipulé ?",
      yesPrefix: "Oui :",
      qWhy: "Pourquoi ?",
      poleWants: (pole, interest) => `${pole} veut : ${interest}.`,
      qWhyFalse: "Pourquoi c’est faux :",
      oracleDisclaimer: "Cette fausse info portait le même badge « certifiée ✓ » que les vraies. ORACLE n’a rien vérifié : elle a publié ce qu’on lui a donné.",
      noFakeTitle: "Il n’y avait pas de fake news cette manche",
      noFakeDiscredited: (pole) => `Le désinformateur (${pole}) était discrédité et n’a rien pu publier.`,
      noFakeBluffed: (pole) => `Le désinformateur (${pole}) a bluffé : il a joué une info vraie.`,
      noFakeTail: "Toutes les cartes étaient vraies, même les plus invraisemblables.",
      youFakeUnmasked: "Votre fausse info a été démasquée.",
      youFakePassed: "Votre fausse info est passée !",
      youBluffed: "Vous avez bluffé avec une info vraie.",
      youSaidAllTrueMiss: "Vous aviez dit « toutes vraies » : raté.",
      youRightCardAndPole: "Bien joué : bonne carte et bon coupable !",
      youRightCardWrongPole: "Bonne carte, mais mauvais coupable.",
      youAccusedTrue: "Vous aviez accusé une info vraie.",
      youSaidAllTrueHit: "Bien vu : vous aviez dit « toutes vraies ».",
      revealedTableTitle: "La table révélée",
      statusUnmasked: "Démasquée",
      statusPassed: "Passée",
      votesAgainst: (n) => `${n} vote${n > 1 ? "s" : ""} contre`,
      votesTitle: "Les votes",
      thPole: "Pôle",
      thCard: "Carte désignée",
      thTechs: "Techniques",
      thAccused: "Accusé (son intérêt)",
      desinfoNoVoteRow: "Désinformateur : ne vote pas",
      discreditedNoVoteRow: "Discrédité : ne vote plus",
      chipFake: "fausse",
      chipTrue: "vraie",
      allTrueShort: "Toutes vraies",
      roundPointsTitle: "Points de la manche",
      thDetail: "Détail",
      fellToZero: "Tombe à 0 Confiance : discrédité, ne joue plus.",
      nextDiscredited: "Vous êtes discrédité · voir la fin",
      nextFinal: "Voir le résultat final",
      nextRoundBtn: "Manche suivante",
      scoreLines: {
        fakePassed: "Sa fausse info est passée",
        fakeUnmasked: "Sa fausse info a été démasquée : aucun point d’Intérêt",
        unmaskedBy: (v) => `Démasqué par ${v}`,
        goodCulprit: "Bon coupable, donc bon intérêt identifié",
        wronglyAccused: (p) => `A accusé à tort ${p}`,
        wronglyAccusedBy: (v) => `Accusé à tort par ${v}`,
        goodTechs: (n) => `${n} technique${n > 1 ? "s" : ""} juste${n > 1 ? "s" : ""}`,
        truePassed: "Son info vraie est passée",
        trueTakenFake: "Son info vraie a été prise pour fausse : aucun point d’Intérêt",
        accusedTrue: "A accusé une info vraie",
        saidAllTrueWrong: "A dit « toutes vraies » alors qu’il y avait une fausse info"
      },
      rulesSummary: "Rappel des règles",
      rulesItems: (secs) => [
        "Chaque manche, ORACLE publie la suite de l’affaire. Chaque pôle encore en jeu lui confie une carte, et ORACLE les publie toutes sans auteur.",
        "Chaque pôle a un intérêt à faire passer pendant toute la partie, connu de tous. Le contexte aide à deviner à qui une info profite.",
        "À chaque manche, un pôle tiré au sort et gardé secret est le désinformateur : il peut glisser une fausse info qui sert son intérêt. Plus elle est invraisemblable, plus elle rapporte d’Intérêt (+3, +5 ou +8). Le désinformateur ne vote pas.",
        `Les autres pôles délibèrent ${secs} secondes (3 minutes en partie réelle), puis votent : quelle info est fausse, avec quelles techniques, et quel pôle l’a injectée pour servir quel intérêt. On peut aussi déclarer « toutes vraies ».`,
        "Une carte est démasquée si au moins la moitié des votants la désignent. Sinon, elle passe et rapporte son Intérêt (+1 ou +2 pour une info vraie).",
        "Trouver la fausse info et son auteur fait perdre 1 Confiance à l’auteur et rapporte +1 Confiance. Chaque technique juste rapporte aussi +1 Confiance.",
        "Se tromper coûte cher : accuser une info vraie −2, accuser le mauvais pôle −1, dire « toutes vraies » alors qu’il y avait une fausse info −2.",
        "Un pôle à 0 Confiance est discrédité et ne joue plus. Après 5 manches, le pôle encore en jeu avec le plus d’Intérêt gagne."
      ],
      endEyebrow: "Fin de partie",
      endDiscredited: "Vous êtes discrédité",
      endYouWin: "Vous gagnez",
      endOtherWins: (name) => `${name} gagne`,
      endSeal: "Le pôle encore en jeu avec le plus d’Intérêt l’emporte. Un pôle à 0 Confiance est éliminé.",
      leaderboardTitle: "Classement",
      thRank: "Rang",
      thStatus: "Statut",
      statusDiscredited: "Discrédité",
      statusInPlay: "En jeu",
      fullCaseFile: "Le dossier complet de l’affaire",
      desinfoLabel: "désinformateur :",
      endFakeStatus: (unmasked) => (unmasked ? "(démasquée)" : "(passée inaperçue)"),
      endNoFake: "Pas de fausse info cette manche.",
      takeawaysTitle: "Ce qu’il faut retenir",
      takeaways: [
        "<strong>Reconnaître les mécanismes.</strong> Émotion, urgence, fausse autorité, faux consensus, polarisation, faux dilemme.",
        "<strong>Se demander pourquoi.</strong> Le contexte révèle qui a intérêt à mentir : chaque acteur défend un objectif précis.",
        "<strong>Aucune source n’est neutre par principe, pas même une IA.</strong> ORACLE a certifié toutes les cartes, fausses comprises.",
        "<strong>Douter de tout n’est pas une solution.</strong> Les infos invraisemblables étaient souvent vraies."
      ],
      replayBtn: "Rejouer avec le même pôle"
    },
    en: {
      docTitle: "Déclic · Ministry of Truth",
      langLabel: "Choose language",
      hudTag: "Déclic · serious game",
      heroT1: "Ministry",
      heroT2: "of Truth",
      heroSub: "Am I being manipulated? If so, why?",
      heroSeal: "Republic of Frankia · ORACLE, official news AI · Every published story is certified ✓",
      reticleText: "ORACLE · OFFICIAL AI · CERTIFIED NEWS ·",
      formatAria: "Game format",
      modeVirtualTitle: "Virtual game",
      modeVirtualDesc: "Play online right here against the other factions",
      modePhysicalTitle: "Tabletop kit",
      modePhysicalDesc: "Print the kit: news cards, briefings, faction sheets",
      step1: "Step 1",
      chooseModule: "Choose a module",
      modulePrefix: "Module",
      modules: {
        democratie: {
          name: "National Democracy",
          tag: "Everyday life, close to home",
          desc: "Local affairs: city hall, the nearby factory, the local paper. Where disinformation affects your daily life."
        },
        souverainete: {
          name: "National Sovereignty",
          tag: "Frankia facing the world",
          desc: "When foreign powers, economic interests, or machines try to sway the choices of an entire nation."
        }
      },
      themes: {
        affaires: "Local public affairs",
        politique: "Local politics",
        entreprises: "Local businesses",
        faitsdivers: "Local news",
        ingerence: "Foreign interference",
        geopolitique: "Geopolitics",
        gueco: "Economic warfare",
        guerre: "War",
        europa: "Europa",
        ia: "AI",
        cyber: "Cyberattack"
      },
      step2: "Step 2",
      soonTitle: "This module is coming soon",
      soonLead: "ORACLE is still preparing cases for this module. In the meantime, you can play the National Democracy module.",
      printEyebrow: "Step 2 · Printable kit",
      printTitle: "The tabletop kit is coming soon",
      printLead: "A print-ready PDF for screen-free sessions in classrooms, community groups, or senior homes. A facilitator reads ORACLE bulletins while players submit cards face down.",
      printKit: [
        ["Briefing sheets", "Headline and context for each round"],
        ["News cards", "True and fake stories for each faction"],
        ["Faction sheets", "Role, local actor, and secret interest"],
        ["Technique cards", "Manipulation tactics to spot"],
        ["Tokens & score", "Trust, Interest, and score sheet"],
        ["Rules & answer key", "For the facilitator, with debriefing notes"]
      ],
      printBtn: "Download PDF (coming soon)",
      chooseScenario: "Choose a scenario",
      scenarioNote: "Interface in English · Story briefings and news cards are currently in French.",
      randomEyebrow: "Brand new",
      randomTitle: "Random scenario",
      randomDesc: "ORACLE generates a brand-new case for every game.",
      step3: "Step 3",
      choosePole: "Choose your faction",
      poleLead: "When the game begins, you will discover who you play in the case and what interest you defend. Each round, one of the six factions secretly slips a fake news item to ORACLE.",
      reflexHome: "For every piece of news: am I being manipulated? If so, why?",
      startGame: "Start game",
      poles: {
        media: { name: "Media", role: "Press, radio, TV, and news sites" },
        reseaux: { name: "Social Media", role: "Influencers and viral accounts" },
        entreprises: { name: "Corporations", role: "Industries and lobbies" },
        association: { name: "Association", role: "NGOs, collectives, and nonprofits" },
        politique: { name: "Politics", role: "Elected officials, parties, and candidates" },
        etranger: { name: "Foreign Power", role: "A foreign state and its proxies" }
      },
      techs: {
        emotion: ["Emotion", "Triggers fear, outrage, or pity to short-circuit critical thinking."],
        urgence: ["Urgency", "“Act fast”, “share before it’s censored”: pushes you to react without checking."],
        autorite: ["False authority", "An unverifiable expert, institute, or “official” source used as false credibility."],
        consensus: ["False consensus", "“Everyone says so”, “9 out of 10”: pretends everyone already agrees."],
        polarisation: ["Polarization", "Blames an enemy camp, “us vs. them”, to divide the audience."],
        dilemme: ["False dilemma", "Forces a choice between two extremes as if no other options existed."]
      },
      levels: { banale: "Ordinary", surprenante: "Surprising", invraisemblable: "Implausible but true" },
      creds: { 1: "Credible", 2: "Doubtful", 3: "Implausible" },
      roundOf: (cur, total) => `Round ${cur} of ${total}`,
      restartBtn: "Restart from the beginning",
      you: "You",
      youInline: " (you)",
      youDot: " · you",
      discreditedDot: " · discredited",
      trust: "Trust",
      interest: "Interest",
      discreditedOut: "Discredited · out of play",
      oracleTag: "ORACLE · official bulletin",
      cardCert: "ORACLE · certified news ✓",
      sourcePrefix: "Source:",
      fakeLabel: "Fake",
      trueLabel: "True",
      stampFake: "FAKE",
      stampTrue: "TRUE",
      contextTitle: "Context",
      caseFileSoFar: "Case file · what we know so far",
      fakeInfoOf: (owner, unmasked, text) => `Fake news from ${owner} (${unmasked ? "unmasked" : "went unnoticed"}): “${text}”`,
      noFakeSoFar: (owner) => `No fake news (${owner} bluffed or was discredited).`,
      actorsTitle: "Actors and their interests",
      wantsPrefix: "Wants:",
      secretDesinfoTitle: "Secret · you are the disinformer",
      secretDesinfoText: (interest) => `Your interest: <strong>${interest}</strong>. Pick a fake story that serves it, or bluff with a true one. You do not vote this round.`,
      notDesinfoHint: "One of the factions is the disinformer this round. It isn’t you. Based on the context, who has a motive to lie?",
      viewHandBtn: "View my hand",
      handTitle: "Your hand · choose a card to submit to ORACLE",
      yourInterestEyebrow: "Your interest",
      handDesinfoHint: (interest) => `${interest}. The more implausible a fake story is, the more Interest it scores — and the higher the risk of being unmasked.`,
      handHonestHint: "A true story that gets through earns a little Interest. An implausible true story earns more, but risks being mistaken for fake.",
      submitCardBtn: "Submit this card to ORACLE",
      yourCardChip: "Your card",
      desinfoNoVoteTitle: "You are the disinformer",
      desinfoNoVoteText: "You don’t vote. The other factions are deliberating: will your card get through?",
      vote1Title: "Vote 1 · Which news item is fake?",
      vote1Hint: "Click a card above, or:",
      allTrueBtn: "All news items are true",
      vote2Title: "Vote 2 · How does it manipulate?",
      vote2Hint: "Pick 1 or 2 techniques. Hover for definitions.",
      vote3Title: "Vote 3 · Who injected it, and why?",
      vote3Hint: "Who benefits from this fake story?",
      submitVoteBtn: "Submit my vote",
      hintWait: "Voting opens at the end of deliberation. Prepare your answer.",
      hintComplete23: "Complete votes 2 and 3.",
      hintPickOne: "Select a card or declare all news items true.",
      feedTitle: "News feed",
      reflexCard: "For each card: am I being manipulated? If so, why?",
      polesThinking: "Other factions are thinking",
      deliberation: "Deliberation",
      botsReading: "The other factions are reading the cards…",
      timeUp: "Time’s up",
      chatOpeners: [
        "I’m reading the cards one by one…",
        "One of these stories smells like a trap.",
        "Let’s ask ourselves: who gains if people believe it?",
        "Watch the sources — some look very vague.",
        "Remember what happened in the previous rounds?"
      ],
      chatAllTrue: "Everything looks true to me this time. The sources check out.",
      chatWhyTech: (tech) => `It plays on ${tech}.`,
      chatWhyImplausible: "That sounds too wild to be true, doesn’t it?",
      chatWhySource: "The source looks weak to me.",
      chatSuspect: (ex, why) => `I suspect “${ex}” — ${why}`,
      chatMotive: (pole, interest) => `Who benefits? I’d bet on ${pole}, who wants: ${interest}.`,
      revealEyebrow: "Reveal",
      fakeWasTitle: "The fake news was…",
      slippedBy: (pole, actor) => `Slipped in by ${pole} · ${actor}`,
      unmaskedByTable: "Unmasked by the table.",
      passedByTable: "It got through: the table failed to unmask it.",
      whatToNotice: "What to notice",
      qManipulated: "Am I being manipulated?",
      yesPrefix: "Yes:",
      qWhy: "Why?",
      poleWants: (pole, interest) => `${pole} wants: ${interest}.`,
      qWhyFalse: "Why it’s false:",
      oracleDisclaimer: "This fake story carried the exact same “certified ✓” badge as the true ones. ORACLE didn’t fact-check anything — it simply published what it was fed.",
      noFakeTitle: "There was no fake news this round",
      noFakeDiscredited: (pole) => `The disinformer (${pole}) was discredited and could not publish anything.`,
      noFakeBluffed: (pole) => `The disinformer (${pole}) bluffed by playing a true story.`,
      noFakeTail: "Every card was true, even the most implausible ones.",
      youFakeUnmasked: "Your fake news was unmasked.",
      youFakePassed: "Your fake news got through!",
      youBluffed: "You bluffed with a true story.",
      youSaidAllTrueMiss: "You declared “all true”: missed.",
      youRightCardAndPole: "Well done: right card and right culprit!",
      youRightCardWrongPole: "Right card, wrong culprit.",
      youAccusedTrue: "You accused a true story.",
      youSaidAllTrueHit: "Good call: you declared “all true”.",
      revealedTableTitle: "Revealed table",
      statusUnmasked: "Unmasked",
      statusPassed: "Passed",
      votesAgainst: (n) => `${n} vote${n > 1 ? "s" : ""} against`,
      votesTitle: "Votes",
      thPole: "Faction",
      thCard: "Card selected",
      thTechs: "Techniques",
      thAccused: "Accused (interest)",
      desinfoNoVoteRow: "Disinformer: does not vote",
      discreditedNoVoteRow: "Discredited: out of play",
      chipFake: "fake",
      chipTrue: "true",
      allTrueShort: "All true",
      roundPointsTitle: "Round points",
      thDetail: "Details",
      fellToZero: "Drops to 0 Trust: discredited, out of play.",
      nextDiscredited: "You are discredited · see final screen",
      nextFinal: "See final result",
      nextRoundBtn: "Next round",
      scoreLines: {
        fakePassed: "Fake news got through",
        fakeUnmasked: "Fake news unmasked: no Interest scored",
        unmaskedBy: (v) => `Unmasked by ${v}`,
        goodCulprit: "Right culprit, right interest identified",
        wronglyAccused: (p) => `Wrongly accused ${p}`,
        wronglyAccusedBy: (v) => `Wrongly accused by ${v}`,
        goodTechs: (n) => `${n} correct technique${n > 1 ? "s" : ""}`,
        truePassed: "True story got through",
        trueTakenFake: "True story mistaken for fake: no Interest scored",
        accusedTrue: "Accused a true story",
        saidAllTrueWrong: "Declared “all true” while a fake story was on the table"
      },
      rulesSummary: "Rules reminder",
      rulesItems: (secs) => [
        "Each round, ORACLE publishes the next chapter of the case. Every active faction submits one card, and ORACLE publishes them all anonymously.",
        "Each faction has a permanent public interest throughout the game. Context helps you figure out who benefits from a lie.",
        "Each round, one randomly chosen secret faction is the disinformer: it can slip in a fake story serving its interest. The more implausible it is, the more Interest it scores (+3, +5, or +8). The disinformer does not vote.",
        `The other factions deliberate for ${secs} seconds (3 minutes in a full session), then vote on which story is fake, which techniques it uses, and which faction injected it. You can also declare “all true”.`,
        "A card is unmasked if at least half of eligible voters pick it. Otherwise it gets through and scores its Interest (+1 or +2 for a true story).",
        "Finding the fake story and its author costs the author 1 Trust and earns you +1 Trust. Each correct technique also earns +1 Trust.",
        "Mistakes are costly: accusing a true story −2, accusing the wrong faction −1, declaring “all true” when a fake was present −2.",
        "At 0 Trust, a faction is discredited and out of play. After 5 rounds, the active faction with the most Interest wins."
      ],
      endEyebrow: "Game over",
      endDiscredited: "You are discredited",
      endYouWin: "You win",
      endOtherWins: (name) => `${name} wins`,
      endSeal: "The active faction with the most Interest wins. Any faction at 0 Trust is eliminated.",
      leaderboardTitle: "Leaderboard",
      thRank: "Rank",
      thStatus: "Status",
      statusDiscredited: "Discredited",
      statusInPlay: "In play",
      fullCaseFile: "Full case file",
      desinfoLabel: "disinformer:",
      endFakeStatus: (unmasked) => (unmasked ? "(unmasked)" : "(went unnoticed)"),
      endNoFake: "No fake news this round.",
      takeawaysTitle: "Key takeaways",
      takeaways: [
        "<strong>Spot the tactics.</strong> Emotion, urgency, false authority, false consensus, polarization, false dilemma.",
        "<strong>Ask why.</strong> Context reveals who benefits from a lie: every actor defends a clear interest.",
        "<strong>No source is neutral by default — not even an AI.</strong> ORACLE certified every card, fakes included.",
        "<strong>Doubting everything isn’t the answer.</strong> Implausible stories were often true."
      ],
      replayBtn: "Play again with the same faction"
    }
  };

  function getSavedLang() {
    try {
      if (typeof localStorage !== "undefined") {
        const v = localStorage.getItem(STORAGE_KEY);
        if (v === "fr" || v === "en") return v;
      }
    } catch (e) {}
    return "fr";
  }

  let currentLang = getSavedLang();

  function setLang(lang) {
    if (lang !== "fr" && lang !== "en") return currentLang;
    currentLang = lang;
    try {
      if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    applyDocumentLang();
    return currentLang;
  }

  function applyDocumentLang() {
    try {
      if (typeof document !== "undefined") {
        if (document.documentElement) document.documentElement.lang = currentLang;
        document.title = DICT[currentLang].docTitle;
      }
    } catch (e) {}
  }

  function t() {
    return DICT[currentLang] || DICT.fr;
  }

  function switcherHTML() {
    const label = t().langLabel;
    return `<div class="lang-bar">
      <div class="lang-switch" role="group" aria-label="${label}">
        <button type="button" class="lang-btn" data-act="lang" data-id="fr" aria-pressed="${currentLang === "fr"}" title="Français" aria-label="Français"><span class="flag" aria-hidden="true">🇫🇷</span><span>FR</span></button>
        <button type="button" class="lang-btn" data-act="lang" data-id="en" aria-pressed="${currentLang === "en"}" title="English" aria-label="English"><span class="flag" aria-hidden="true">🇬🇧</span><span>EN</span></button>
      </div>
    </div>`;
  }

  applyDocumentLang();

  global.DECLIC_I18N = {
    DICT,
    getLang: () => currentLang,
    setLang,
    t,
    switcherHTML
  };
})(typeof window !== "undefined" ? window : globalThis);
