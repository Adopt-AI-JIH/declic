/* ==========================================================================
   Déclic · Tableau de bord pédagogique (zéro dépendance, 100 % données réelles)

   Ce module gère :
   1. L'enregistrement structuré de chaque manche (M1 à M5) jouée réellement.
   2. Le calcul fiable et documenté des indicateurs pédagogiques :
      - SCORE D'APPRENTISSAGE (moyenne des compétences évaluables)
      - Indicateur 1 : Capacité de détection des fausses informations
      - Indicateur 2 : Reconnaissance des techniques de manipulation (IT)
      - Indicateur 3 : Identification des intérêts derrière l'information
      - Indicateur 4 : Capacité de discernement
      - IMPACT DU JEU : comparaison AVANT (M1–M2) vs APRÈS (M4–M5)
      - TECHNIQUES DE MANIPULATION LES MIEUX RECONNUES (6 techniques, empilées)
   3. La persistance locale (localStorage) sans aucune donnée fictive.
   4. Le rendu responsive (SVG + HTML interactif) intégré à l'espace joueur.
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY = "declic_pedagogical_history_v1";
  const PLAYER_ID_KEY = "declic_player_identity_v1";

  const TECHNIQUE_ORDER = ["emotion", "urgence", "autorite", "consensus", "polarisation", "dilemme"];
  const TECHNIQUE_META = {
    emotion: {
      id: "emotion",
      label: "Émotion",
      desc: "Le message cherche à faire peur, indigner ou attendrir pour couper la réflexion."
    },
    urgence: {
      id: "urgence",
      label: "Urgence",
      desc: "« Vite », « partagez avant que ce soit censuré » : on pousse à réagir sans vérifier."
    },
    autorite: {
      id: "autorite",
      label: "Fausse autorité",
      desc: "Un expert, un institut ou une source « officielle » invérifiable sert de caution."
    },
    consensus: {
      id: "consensus",
      label: "Faux consensus",
      desc: "« Tout le monde le dit », « 9 sur 10 » : on fait croire que tout le monde est d’accord."
    },
    polarisation: {
      id: "polarisation",
      label: "Polarisation",
      desc: "On désigne un camp coupable, « eux » contre « nous », pour diviser."
    },
    dilemme: {
      id: "dilemme",
      label: "Faux dilemme",
      desc: "On réduit le choix à deux options extrêmes, comme s’il n’y en avait pas d’autres."
    }
  };

  // ========================================================================
  // 1. Identité joueur / équipe & persistance locale (aucune donnée fictive)
  // ========================================================================
  function getOrCreatePlayerIdentity(defaultPole) {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(PLAYER_ID_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.playerId) {
            return {
              playerId: parsed.playerId,
              teamId: parsed.teamId || (defaultPole ? `equipe-${defaultPole}` : "equipe-solo")
            };
          }
        }
        const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
        const identity = {
          playerId: `J-${suffix}`,
          teamId: defaultPole ? `equipe-${defaultPole}` : "equipe-solo"
        };
        localStorage.setItem(PLAYER_ID_KEY, JSON.stringify(identity));
        return identity;
      }
    } catch (e) {}
    return {
      playerId: "J-SESSION",
      teamId: defaultPole ? `equipe-${defaultPole}` : "equipe-solo"
    };
  }

  function loadStoredGames() {
    try {
      if (typeof localStorage === "undefined") return [];
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveGameRecord(gameRecord) {
    try {
      if (typeof localStorage === "undefined" || !gameRecord || !gameRecord.gameId) return;
      const list = loadStoredGames().filter((g) => g.gameId !== gameRecord.gameId);
      list.push(gameRecord);
      // Conserver les 50 dernières parties réelles
      const trimmed = list.slice(-50);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch (e) {}
  }

  function clearStoredGames() {
    try {
      if (typeof localStorage !== "undefined") localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  /**
   * Construit l'enregistrement structuré d'une manche (M1 à M5) à partir de
   * l'état réel de la partie au moment de resolveRound().
   */
  function buildRoundRecord(params) {
    const {
      gameId,
      playerId,
      teamId,
      roundNumber, // 1..5
      roundTitle,
      playerPole,
      desinfoPole,
      playerWasOutBefore,
      table,
      playerVote, // { card: number|null, all: boolean, techs: string[], pole: string|null } | null
      scoreBefore, // { conf, int }
      scoreDelta,  // { conf, int, lines }
      scoreAfter,  // { conf, int, out }
      newlyOut
    } = params;

    const isDesinfo = playerPole === desinfoPole;
    const participated = !isDesinfo && !playerWasOutBefore && Boolean(playerVote);
    const playerRole = playerWasOutBefore ? "discredite" : isDesinfo ? "desinformateur" : "enqueteur";

    const publishedInfos = (table || []).map((entry, idx) => ({
      index: idx,
      owner: entry.owner,
      id: entry.card.id || `card-${roundNumber}-${idx}`,
      text: entry.card.text,
      src: entry.card.src || "",
      kind: entry.card.kind, // "faux" | "vrai"
      level: entry.card.level || null,
      cred: entry.card.cred || null,
      techs: Array.isArray(entry.card.techs) ? entry.card.techs.slice() : [],
      unmasked: Boolean(entry.unmasked)
    }));

    // Présence réelle de désinformation : le désinformateur peut bluffer avec une vraie info !
    const fakeInfo = publishedInfos.find((info) => info.kind === "faux") || null;
    const hasDisinformation = Boolean(fakeInfo);
    const actualResponsiblePole = fakeInfo ? fakeInfo.owner : null;
    const actualTechs = fakeInfo ? fakeInfo.techs.slice() : [];

    let selectedCardIndex = null;
    let selectedCard = null;
    let answeredAllTrue = false;
    let selectedTechs = [];
    let accusedPole = null;

    if (participated && playerVote) {
      answeredAllTrue = Boolean(playerVote.all || playerVote.card === null || playerVote.card === undefined);
      if (!answeredAllTrue && Number.isInteger(playerVote.card) && publishedInfos[playerVote.card]) {
        selectedCardIndex = playerVote.card;
        selectedCard = {
          index: selectedCardIndex,
          owner: publishedInfos[selectedCardIndex].owner,
          text: publishedInfos[selectedCardIndex].text,
          kind: publishedInfos[selectedCardIndex].kind
        };
        selectedTechs = Array.isArray(playerVote.techs)
          ? Array.from(new Set(playerVote.techs.filter((t) => TECHNIQUE_META[t]))).slice(0, 2)
          : [];
        accusedPole = playerVote.pole || null;
      }
    }

    const selectedIsFake = Boolean(participated && hasDisinformation && selectedCard && selectedCard.kind === "faux");
    const playerDecisionCorrect = participated
      ? (hasDisinformation ? selectedIsFake : answeredAllTrue)
      : null;

    let outcomeLabel = "Manche jouée";
    if (playerRole === "desinformateur") {
      outcomeLabel = hasDisinformation
        ? (fakeInfo.unmasked ? "Vous étiez désinformateur (fausse info démasquée)" : "Vous étiez désinformateur (fausse info passée)")
        : "Vous étiez désinformateur (bluff avec une info vraie)";
    } else if (playerRole === "discredite") {
      outcomeLabel = "Discrédité (non votant)";
    } else if (hasDisinformation && selectedIsFake) {
      outcomeLabel = "Fausse info détectée";
    } else if (hasDisinformation && answeredAllTrue) {
      outcomeLabel = "Fausse info manquée (« toutes vraies »)";
    } else if (!hasDisinformation && answeredAllTrue) {
      outcomeLabel = "Bon discernement (« toutes vraies » confirmé)";
    } else {
      outcomeLabel = "Accusation d’une information vraie";
    }

    return {
      gameId: gameId || "session",
      playerId: playerId || "J-SESSION",
      teamId: teamId || `equipe-${playerPole}`,
      round: Number(roundNumber),
      roundTitle: roundTitle || `Manche ${roundNumber}`,
      playerPole,
      desinfoPole,
      playerRole,
      participated,
      canceled: false,
      publishedInfos,
      selectedCardIndex,
      selectedCard,
      answeredAllTrue,
      selectedTechs,
      actualTechs,
      accusedPole,
      actualResponsiblePole,
      hasDisinformation,
      confidencePoints: {
        before: scoreBefore ? scoreBefore.conf : null,
        delta: scoreDelta ? scoreDelta.conf : 0,
        after: scoreAfter ? scoreAfter.conf : null
      },
      interestPoints: {
        before: scoreBefore ? scoreBefore.int : null,
        delta: scoreDelta ? scoreDelta.int : 0,
        after: scoreAfter ? scoreAfter.int : null
      },
      roundOutcome: {
        label: outcomeLabel,
        playerDecisionCorrect,
        fakeUnmasked: fakeInfo ? fakeInfo.unmasked : null,
        fakeBluffed: !hasDisinformation,
        playerOut: Boolean(scoreAfter && scoreAfter.out),
        newlyOut: Array.isArray(newlyOut) ? newlyOut.slice() : []
      }
    };
  }

  // ========================================================================
  // 2. Calculs pédagogiques (fonctions pures, recalculables à tout moment)
  // ========================================================================
  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function round1(val) {
    return Math.round(val * 10) / 10;
  }

  /**
   * Calcule l'indice de reconnaissance des techniques (IT) sur un ensemble de manches évaluables.
   *
   * Règle anti-double-pénalité :
   * Les techniques ne sont évaluées que sur les manches où une fausse information
   * était réellement présente ET où le joueur a bien analysé cette fausse carte.
   * (S'il a accusé une vraie carte ou répondu « toutes vraies », l'erreur est déjà
   * comptabilisée en Détection et en Discernement, sans pénaliser deux fois.)
   *
   * Formule :
   *   IT = clamp( ((Bonnes - 0.5 * Fausses) / TechniquesReelles) * 100, 0, 100 )
   *   - +1 point par technique réellement présente correctement identifiée
   *   - -0,5 point par technique sélectionnée à tort (absente de la carte)
   *   - 0 point pour une omission (présente mais non sélectionnée)
   */
  function computeTechniqueRecognition(rounds) {
    let good = 0;
    let wrong = 0;
    let omissions = 0;
    let totalActual = 0;
    let evaluatedRounds = 0;

    for (const r of rounds) {
      const actual = Array.isArray(r.actualTechs) ? Array.from(new Set(r.actualTechs.filter((t) => TECHNIQUE_META[t]))) : [];
      if (!r.hasDisinformation || actual.length === 0) continue;
      const selectedIsFake = Boolean(!r.answeredAllTrue && r.selectedCard && r.selectedCard.kind === "faux");
      if (!selectedIsFake) continue;

      evaluatedRounds += 1;
      const selected = Array.isArray(r.selectedTechs)
        ? Array.from(new Set(r.selectedTechs.filter((t) => TECHNIQUE_META[t]))).slice(0, 2)
        : [];

      const rGood = selected.filter((t) => actual.includes(t)).length;
      const rWrong = selected.filter((t) => !actual.includes(t)).length;
      const rOmissions = actual.filter((t) => !selected.includes(t)).length;

      good += rGood;
      wrong += rWrong;
      omissions += rOmissions;
      totalActual += actual.length;
    }

    if (totalActual === 0 || evaluatedRounds === 0) {
      return {
        status: "insufficient_data",
        score: null,
        rawScore: null,
        good: 0,
        wrong: 0,
        omissions: 0,
        totalActual: 0,
        evaluatedRounds: 0
      };
    }

    const raw = ((good - 0.5 * wrong) / totalActual) * 100;
    const bounded = clamp(raw, 0, 100);
    return {
      status: "ok",
      score: round1(bounded),
      rawScore: round1(raw),
      good,
      wrong,
      omissions,
      totalActual,
      evaluatedRounds
    };
  }

  /**
   * Calcule l'ensemble des indicateurs pédagogiques à partir d'une liste de manches réelles.
   * Les manches marquées `canceled: true` sont automatiquement exclues, ce qui permet
   * un recalcul immédiat lorsqu'une manche est corrigée ou annulée.
   */
  function computePedagogicalMetrics(rawRounds) {
    const allRounds = Array.isArray(rawRounds) ? rawRounds : [];
    const activeRounds = allRounds.filter((r) => r && !r.canceled);
    const canceledCount = allRounds.length - activeRounds.length;

    if (activeRounds.length === 0) {
      return {
        state: "empty",
        totalRoundsRecorded: 0,
        canceledRounds: canceledCount,
        evaluableRoundsCount: 0,
        disinfoRoleRoundsCount: 0,
        discreditedRoundsCount: 0,
        globalScore: {
          status: "insufficient_data",
          score: null,
          includedDimensions: [],
          missingDimensions: ["detection", "techniques", "interests", "discernment"],
          partial: false
        },
        indicators: {
          detection: { id: "detection", title: "Capacité de détection des fausses informations", status: "insufficient_data", score: null, good: 0, total: 0, detail: "Aucune manche enregistrée." },
          techniques: { id: "techniques", title: "Reconnaissance des techniques de manipulation", status: "insufficient_data", score: null, good: 0, wrong: 0, omissions: 0, totalActual: 0, evaluatedRounds: 0, detail: "Aucune manche enregistrée." },
          interests: { id: "interests", title: "Identification des intérêts derrière l’information", status: "insufficient_data", score: null, good: 0, total: 0, detail: "Aucune manche enregistrée." },
          discernment: { id: "discernment", title: "Capacité de discernement", status: "insufficient_data", score: null, goodDecisions: 0, total: 0, truePositives: 0, trueNegatives: 0, falseAccusations: 0, missedFakes: 0, detail: "Aucune manche enregistrée." }
        },
        impact: {
          status: "insufficient_data",
          before: { status: "insufficient_data", score: null, evaluatedRounds: 0, totalActual: 0 },
          after: { status: "insufficient_data", score: null, evaluatedRounds: 0, totalActual: 0 },
          delta: null,
          caution: "Aucune donnée disponible pour comparer le début et la fin de partie."
        },
        techniquesBreakdown: TECHNIQUE_ORDER.map((id) => ({
          id,
          label: TECHNIQUE_META[id].label,
          desc: TECHNIQUE_META[id].desc,
          good: 0,
          wrong: 0,
          omission: 0,
          opportunities: 0,
          totalEvents: 0,
          recognitionRate: null,
          lowSample: false,
          rounds: []
        }))
      };
    }

    const disinfoRoleRoundsCount = activeRounds.filter((r) => r.playerRole === "desinformateur").length;
    const discreditedRoundsCount = activeRounds.filter((r) => r.playerRole === "discredite").length;
    // Manches où le joueur a effectivement voté en tant qu'enquêteur
    const evaluable = activeRounds.filter((r) => r.participated && r.playerRole === "enqueteur");

    // ----------------------------------------------------------------------
    // Indicateur 1 : Détection des fausses informations
    // Formule : Bonnes détections / Manches comportant une fausse info * 100
    // ----------------------------------------------------------------------
    const fakeRounds = evaluable.filter((r) => r.hasDisinformation);
    const goodDetections = fakeRounds.filter((r) => !r.answeredAllTrue && r.selectedCard && r.selectedCard.kind === "faux").length;
    const detection = fakeRounds.length > 0
      ? {
          id: "detection",
          title: "Capacité de détection des fausses informations",
          status: "ok",
          score: round1((goodDetections / fakeRounds.length) * 100),
          good: goodDetections,
          total: fakeRounds.length,
          detail: `${goodDetections} fausse${goodDetections > 1 ? "s" : ""} info${goodDetections > 1 ? "s" : ""} repérée${goodDetections > 1 ? "s" : ""} sur ${fakeRounds.length} manche${fakeRounds.length > 1 ? "s" : ""} avec désinformation.`
        }
      : {
          id: "detection",
          title: "Capacité de détection des fausses informations",
          status: "insufficient_data",
          score: null,
          good: 0,
          total: 0,
          detail: "Données insuffisantes : aucune manche votée ne comportait de fausse information."
        };

    // ----------------------------------------------------------------------
    // Indicateur 2 : Reconnaissance des techniques de manipulation (IT)
    // Formule : clamp(((Bonnes - 0,5 * Fausses) / TechniquesReelles) * 100, 0, 100)
    // Sans double pénalité : évalué sur les fausses infos effectivement détectées.
    // ----------------------------------------------------------------------
    const techRes = computeTechniqueRecognition(evaluable);
    const techniques = techRes.status === "ok"
      ? {
          id: "techniques",
          title: "Reconnaissance des techniques de manipulation",
          ...techRes,
          detail: `${techRes.good} bonne${techRes.good > 1 ? "s" : ""}, ${techRes.wrong} fausse${techRes.wrong > 1 ? "s" : ""} (−0,5 pt), ${techRes.omissions} omission${techRes.omissions > 1 ? "s" : ""} sur ${techRes.totalActual} technique${techRes.totalActual > 1 ? "s" : ""} réelle${techRes.totalActual > 1 ? "s" : ""} (${techRes.evaluatedRounds} manche${techRes.evaluatedRounds > 1 ? "s" : ""}).`
        }
      : {
          id: "techniques",
          title: "Reconnaissance des techniques de manipulation",
          ...techRes,
          detail: "Données insuffisantes : aucune fausse carte analysée pour évaluer les techniques."
        };

    // ----------------------------------------------------------------------
    // Indicateur 3 : Identification des intérêts derrière l'information
    // Formule : Bonnes attributions / Occasions évaluables * 100
    // Sans double pénalité : occasions où la fausse carte a été identifiée.
    // ----------------------------------------------------------------------
    const interestRounds = fakeRounds.filter(
      (r) => !r.answeredAllTrue && r.selectedCard && r.selectedCard.kind === "faux" && Boolean(r.actualResponsiblePole)
    );
    const goodAttributions = interestRounds.filter((r) => r.accusedPole === r.actualResponsiblePole).length;
    const interests = interestRounds.length > 0
      ? {
          id: "interests",
          title: "Identification des intérêts derrière l’information",
          status: "ok",
          score: round1((goodAttributions / interestRounds.length) * 100),
          good: goodAttributions,
          total: interestRounds.length,
          detail: `${goodAttributions} bon${goodAttributions > 1 ? "s" : ""} pôle${goodAttributions > 1 ? "s" : ""} identifié${goodAttributions > 1 ? "s" : ""} sur ${interestRounds.length} occasion${interestRounds.length > 1 ? "s" : ""} évaluable${interestRounds.length > 1 ? "s" : ""}.`
        }
      : {
          id: "interests",
          title: "Identification des intérêts derrière l’information",
          status: "insufficient_data",
          score: null,
          good: 0,
          total: 0,
          detail: "Données insuffisantes : aucune fausse information détectée pour évaluer l’attribution d’intérêt."
        };

    // ----------------------------------------------------------------------
    // Indicateur 4 : Capacité de discernement (sans sur-réaction)
    // Formule : (TP + TN) / Manches évaluables * 100
    // ----------------------------------------------------------------------
    let truePositives = 0;
    let trueNegatives = 0;
    let falseAccusations = 0;
    let missedFakes = 0;

    for (const r of evaluable) {
      if (r.hasDisinformation) {
        if (!r.answeredAllTrue && r.selectedCard && r.selectedCard.kind === "faux") truePositives += 1;
        else if (r.answeredAllTrue) missedFakes += 1;
        else falseAccusations += 1;
      } else {
        if (r.answeredAllTrue) trueNegatives += 1;
        else falseAccusations += 1;
      }
    }

    const goodDecisions = truePositives + trueNegatives;
    const discernment = evaluable.length > 0
      ? {
          id: "discernment",
          title: "Capacité de discernement",
          status: "ok",
          score: round1((goodDecisions / evaluable.length) * 100),
          goodDecisions,
          total: evaluable.length,
          truePositives,
          trueNegatives,
          falseAccusations,
          missedFakes,
          detail: `${goodDecisions}/${evaluable.length} bonnes décisions (${truePositives} détection${truePositives > 1 ? "s" : ""}, ${trueNegatives} « toutes vraies » juste${trueNegatives > 1 ? "s" : ""}, ${falseAccusations} accusation${falseAccusations > 1 ? "s" : ""} à tort, ${missedFakes} oubli${missedFakes > 1 ? "s" : ""}).`
        }
      : {
          id: "discernment",
          title: "Capacité de discernement",
          status: "insufficient_data",
          score: null,
          goodDecisions: 0,
          total: 0,
          truePositives: 0,
          trueNegatives: 0,
          falseAccusations: 0,
          missedFakes: 0,
          detail: "Données insuffisantes : aucune manche votée enregistrée."
        };

    // ----------------------------------------------------------------------
    // Score global d'apprentissage (moyenne des dimensions évaluables)
    // Ne jamais attribuer un 0 artificiel aux compétences sans données.
    // ----------------------------------------------------------------------
    const indicatorList = [detection, techniques, interests, discernment];
    const included = indicatorList.filter((ind) => ind.status === "ok" && ind.score !== null);
    const missing = indicatorList.filter((ind) => ind.status !== "ok" || ind.score === null);

    const globalScore = included.length > 0
      ? {
          status: "ok",
          score: Math.round(included.reduce((acc, ind) => acc + ind.score, 0) / included.length),
          exactScore: round1(included.reduce((acc, ind) => acc + ind.score, 0) / included.length),
          includedDimensions: included.map((ind) => ind.id),
          missingDimensions: missing.map((ind) => ind.id),
          partial: missing.length > 0
        }
      : {
          status: "insufficient_data",
          score: null,
          exactScore: null,
          includedDimensions: [],
          missingDimensions: indicatorList.map((ind) => ind.id),
          partial: false
        };

    // ----------------------------------------------------------------------
    // Graphique 1 : IMPACT DU JEU (Avant M1–M2 vs Après M4–M5)
    // ----------------------------------------------------------------------
    const beforeRounds = evaluable.filter((r) => r.round === 1 || r.round === 2);
    const afterRounds = evaluable.filter((r) => r.round === 4 || r.round === 5);
    const beforeStats = computeTechniqueRecognition(beforeRounds);
    const afterStats = computeTechniqueRecognition(afterRounds);

    let impactStatus = "insufficient_data";
    let impactDelta = null;
    let impactCaution = null;

    if (beforeStats.status === "ok" && afterStats.status === "ok") {
      impactStatus = "ok";
      impactDelta = round1(afterStats.score - beforeStats.score);
      if (beforeStats.totalActual < 2 || afterStats.totalActual < 2 || beforeStats.evaluatedRounds < 2 || afterStats.evaluatedRounds < 2) {
        impactCaution = `Tendance indicative : nombre limité d’occasions (${beforeStats.totalActual} technique${beforeStats.totalActual > 1 ? "s" : ""} évaluée${beforeStats.totalActual > 1 ? "s" : ""} sur M1–M2 et ${afterStats.totalActual} sur M4–M5). Jouer plusieurs parties renforce la fiabilité de cette comparaison.`;
      }
    } else if (beforeStats.status !== "ok" && afterStats.status !== "ok") {
      impactCaution = "Données insuffisantes sur M1–M2 et M4–M5 pour comparer l’évolution (le joueur n’a pas encore eu de fausse carte analysée sur ces deux périodes).";
    } else if (beforeStats.status !== "ok") {
      impactCaution = "Données insuffisantes sur la période « Avant – M1 et M2 » (ex. rôle de désinformateur, bluff ou fausse carte non détectée sur M1–M2).";
    } else {
      impactCaution = "Données insuffisantes sur la période « Après – M4 et M5 » (ex. rôle de désinformateur, élimination anticipée, bluff ou fausse carte non détectée sur M4–M5).";
    }

    const impact = {
      status: impactStatus,
      before: beforeStats,
      after: afterStats,
      delta: impactDelta,
      caution: impactCaution
    };

    // ----------------------------------------------------------------------
    // Graphique 2 : Histogramme des 6 techniques (Vert / Rouge / Orange)
    // Sans « bonne abstention ». Classé par taux de reconnaissance décroissant.
    // ----------------------------------------------------------------------
    const techMap = Object.fromEntries(
      TECHNIQUE_ORDER.map((id) => [
        id,
        {
          id,
          label: TECHNIQUE_META[id].label,
          desc: TECHNIQUE_META[id].desc,
          good: 0,
          wrong: 0,
          omission: 0,
          opportunities: 0,
          totalEvents: 0,
          recognitionRate: null,
          lowSample: false,
          rounds: []
        }
      ])
    );

    for (const r of evaluable) {
      const actual = Array.isArray(r.actualTechs) ? Array.from(new Set(r.actualTechs.filter((t) => TECHNIQUE_META[t]))) : [];
      if (!r.hasDisinformation || actual.length === 0) continue;
      const selectedIsFake = Boolean(!r.answeredAllTrue && r.selectedCard && r.selectedCard.kind === "faux");
      if (!selectedIsFake) continue;

      const selected = Array.isArray(r.selectedTechs)
        ? Array.from(new Set(r.selectedTechs.filter((t) => TECHNIQUE_META[t]))).slice(0, 2)
        : [];

      for (const id of TECHNIQUE_ORDER) {
        const present = actual.includes(id);
        const picked = selected.includes(id);
        const entry = techMap[id];
        if (present && picked) {
          entry.good += 1;
          entry.opportunities += 1;
          entry.rounds.push({ round: r.round, roundTitle: r.roundTitle, outcome: "good" });
        } else if (!present && picked) {
          entry.wrong += 1;
          entry.rounds.push({ round: r.round, roundTitle: r.roundTitle, outcome: "wrong" });
        } else if (present && !picked) {
          entry.omission += 1;
          entry.opportunities += 1;
          entry.rounds.push({ round: r.round, roundTitle: r.roundTitle, outcome: "omission" });
        }
        // Note explicite : si (!present && !picked), c'est une « bonne abstention »,
        // volontairement exclue de ce graphique.
      }
    }

    const techniquesBreakdown = TECHNIQUE_ORDER.map((id) => {
      const e = techMap[id];
      e.totalEvents = e.good + e.wrong + e.omission;
      e.recognitionRate = e.opportunities > 0 ? round1((e.good / e.opportunities) * 100) : null;
      e.lowSample = e.opportunities > 0 && e.opportunities < 3;
      return e;
    }).sort((a, b) => {
      // Classer par taux de reconnaissance décroissant (techniques sans occasion en bas)
      const aHas = a.recognitionRate !== null;
      const bHas = b.recognitionRate !== null;
      if (aHas !== bHas) return aHas ? -1 : 1;
      if (aHas && bHas && b.recognitionRate !== a.recognitionRate) return b.recognitionRate - a.recognitionRate;
      if (b.opportunities !== a.opportunities) return b.opportunities - a.opportunities;
      if (a.wrong !== b.wrong) return a.wrong - b.wrong;
      return TECHNIQUE_ORDER.indexOf(a.id) - TECHNIQUE_ORDER.indexOf(b.id);
    });

    return {
      state: evaluable.length > 0 ? "ready" : "insufficient_data",
      totalRoundsRecorded: activeRounds.length,
      canceledRounds: canceledCount,
      evaluableRoundsCount: evaluable.length,
      disinfoRoleRoundsCount,
      discreditedRoundsCount,
      globalScore,
      indicators: { detection, techniques, interests, discernment },
      impact,
      techniquesBreakdown
    };
  }

  // ========================================================================
  // 3. Rendu visuel (SVG + HTML responsive intégré à la charte Déclic)
  // ========================================================================
  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function dimShortLabel(id) {
    return {
      detection: "Détection",
      techniques: "Techniques",
      interests: "Intérêts",
      discernment: "Discernement"
    }[id] || id;
  }

  function renderImpactChartSVG(impact) {
    if (impact.status !== "ok") {
      return `
        <div class="pd-empty-chart">
          <p class="pd-insufficient-badge">Données insuffisantes</p>
          <p class="muted">${escHtml(impact.caution || "Pas assez d’occasions évaluables sur M1–M2 et M4–M5.")}</p>
          <div class="pd-impact-pills">
            <span><b>Avant – M1 et M2 :</b> ${impact.before.status === "ok" ? `${Math.round(impact.before.score)} % (${impact.before.totalActual} tech.)` : "données insuffisantes"}</span>
            <span><b>Après – M4 et M5 :</b> ${impact.after.status === "ok" ? `${Math.round(impact.after.score)} % (${impact.after.totalActual} tech.)` : "données insuffisantes"}</span>
          </div>
        </div>`;
    }

    const beforeVal = Math.round(impact.before.score);
    const afterVal = Math.round(impact.after.score);
    const deltaVal = Math.round(impact.after.score - impact.before.score);
    const deltaStr = `${deltaVal >= 0 ? "+" : ""}${deltaVal} point${Math.abs(deltaVal) > 1 ? "s" : ""}`;
    const deltaCls = deltaVal > 0 ? "up" : deltaVal < 0 ? "down" : "flat";

    // Coordonnées SVG (viewBox 560 x 230)
    const x1 = 145, x2 = 415;
    const yTop = 32, yBot = 172;
    const yFor = (pct) => Math.round(yBot - (clamp(pct, 0, 100) / 100) * (yBot - yTop));
    const y1 = yFor(beforeVal);
    const y2 = yFor(afterVal);
    const cx1 = x1 + 95, cx2 = x2 - 95;
    const strokeCol = deltaVal >= 0 ? "#23a55a" : "#e5484d";
    const fillArea = deltaVal >= 0 ? "rgba(35, 165, 90, 0.12)" : "rgba(229, 72, 77, 0.10)";

    return `
      <div class="pd-impact-summary">
        <div class="pd-impact-stat"><span class="pd-k">AVANT</span><b>${beforeVal} %</b><small>${impact.before.totalActual} tech. · ${impact.before.evaluatedRounds} manche${impact.before.evaluatedRounds > 1 ? "s" : ""}</small></div>
        <div class="pd-impact-stat"><span class="pd-k">APRÈS</span><b>${afterVal} %</b><small>${impact.after.totalActual} tech. · ${impact.after.evaluatedRounds} manche${impact.after.evaluatedRounds > 1 ? "s" : ""}</small></div>
        <div class="pd-impact-stat pd-delta ${deltaCls}"><span class="pd-k">PROGRESSION</span><b>${deltaStr}</b><small>Reconnaissance des techniques</small></div>
      </div>
      <div class="pd-chart-wrap">
        <svg class="pd-impact-svg" viewBox="0 0 560 228" role="img" aria-label="Impact du jeu : Avant M1 et M2 ${beforeVal} %, Après M4 et M5 ${afterVal} %, progression ${deltaStr}">
          ${[0, 25, 50, 75, 100].map((pct) => {
            const y = yFor(pct);
            return `<line x1="56" y1="${y}" x2="520" y2="${y}" stroke="#dbe4ef" stroke-width="1.5" ${pct === 0 ? "" : 'stroke-dasharray="4 4"'}/>
                    <text x="46" y="${y + 4}" text-anchor="end" font-size="11" font-family="IBM Plex Mono, monospace" fill="#55607a">${pct}%</text>`;
          }).join("")}
          <path d="M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2} L ${x2} ${yBot} L ${x1} ${yBot} Z" fill="${fillArea}"/>
          <path d="M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}" fill="none" stroke="${strokeCol}" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="${x1}" cy="${y1}" r="10" fill="#ffffff" stroke="#1d2433" stroke-width="3"/>
          <circle cx="${x1}" cy="${y1}" r="5" fill="#2f86c9"/>
          <circle cx="${x2}" cy="${y2}" r="10" fill="#ffffff" stroke="#1d2433" stroke-width="3"/>
          <circle cx="${x2}" cy="${y2}" r="5" fill="${strokeCol}"/>
          <rect x="${x1 - 30}" y="${Math.max(4, y1 - 34)}" width="60" height="22" rx="6" fill="#1d2433"/>
          <text x="${x1}" y="${Math.max(19, y1 - 19)}" text-anchor="middle" font-size="12" font-weight="700" font-family="Fredoka, sans-serif" fill="#ffffff">${beforeVal} %</text>
          <rect x="${x2 - 30}" y="${Math.max(4, y2 - 34)}" width="60" height="22" rx="6" fill="${strokeCol}"/>
          <text x="${x2}" y="${Math.max(19, y2 - 19)}" text-anchor="middle" font-size="12" font-weight="700" font-family="Fredoka, sans-serif" fill="#ffffff">${afterVal} %</text>
          <text x="${x1}" y="200" text-anchor="middle" font-size="13" font-weight="700" font-family="Fredoka, sans-serif" fill="#1d2433">Avant – M1 et M2</text>
          <text x="${x2}" y="200" text-anchor="middle" font-size="13" font-weight="700" font-family="Fredoka, sans-serif" fill="#1d2433">Après – M4 et M5</text>
        </svg>
      </div>
      ${impact.caution ? `<p class="pd-caution">⚠️ ${escHtml(impact.caution)}</p>` : ""}`;
  }

  function renderTechniquesHistogramHTML(breakdown, selectedTechId) {
    const maxTotal = Math.max(1, ...breakdown.map((t) => t.totalEvents));
    const activeDetail = selectedTechId ? breakdown.find((t) => t.id === selectedTechId) : null;

    return `
      <div class="pd-legend" aria-label="Légende de l’histogramme">
        <span><i class="pd-swatch good"></i>Bonne identification</span>
        <span><i class="pd-swatch wrong"></i>Fausse identification</span>
        <span><i class="pd-swatch omit"></i>Omission</span>
        <span class="muted">(classées par taux de reconnaissance · sans bonne abstention)</span>
      </div>
      <div class="pd-hist">
        ${breakdown.map((t) => {
          const isSel = selectedTechId === t.id;
          const totalPct = t.totalEvents > 0 ? Math.max(14, Math.round((t.totalEvents / maxTotal) * 100)) : 0;
          const gW = t.totalEvents > 0 ? (t.good / t.totalEvents) * 100 : 0;
          const wW = t.totalEvents > 0 ? (t.wrong / t.totalEvents) * 100 : 0;
          const oW = t.totalEvents > 0 ? (t.omission / t.totalEvents) * 100 : 0;
          const occLabel = t.opportunities === 0
            ? "0 occasion réelle"
            : `${t.opportunities} occasion${t.opportunities > 1 ? "s" : ""} réelle${t.opportunities > 1 ? "s" : ""}`;
          const rateBadge = t.recognitionRate !== null
            ? `${Math.round(t.recognitionRate)} %${t.lowSample ? " · faible eff." : ""}`
            : "Non rencontrée";
          const tip = `${t.label} — ${occLabel} | Bonnes : ${t.good}, Fausses : ${t.wrong}, Omissions : ${t.omission}`;

          return `
            <button type="button" class="pd-hist-row ${isSel ? "sel" : ""}" data-act="dash-tech" data-id="${t.id}" aria-pressed="${isSel}" title="${escHtml(tip)}">
              <div class="pd-hist-head">
                <span class="pd-hist-name">${escHtml(t.label)}</span>
                <span class="pd-hist-meta"><b>${occLabel}</b> · <span class="pd-rate-tag ${t.lowSample ? "warn" : ""}">${rateBadge}</span></span>
              </div>
              <div class="pd-bar-track">
                ${t.totalEvents === 0
                  ? `<span class="pd-bar-empty">Aucune occurrence ni sélection enregistrée</span>`
                  : `<div class="pd-bar-group" style="width:${totalPct}%">
                      ${t.good > 0 ? `<span class="pd-seg good" style="width:${gW}%" title="Bonnes identifications : ${t.good}">${t.good}</span>` : ""}
                      ${t.wrong > 0 ? `<span class="pd-seg wrong" style="width:${wW}%" title="Fausses identifications : ${t.wrong}">${t.wrong}</span>` : ""}
                      ${t.omission > 0 ? `<span class="pd-seg omit" style="width:${oW}%" title="Omissions : ${t.omission}">${t.omission}</span>` : ""}
                    </div>`}
              </div>
            </button>`;
        }).join("")}
      </div>
      ${activeDetail ? `
        <div class="pd-tech-detail" role="region" aria-live="polite">
          <div class="row between">
            <b>${escHtml(activeDetail.label)}</b>
            <span class="muted">${activeDetail.opportunities} occasion${activeDetail.opportunities > 1 ? "s" : ""} réelle${activeDetail.opportunities > 1 ? "s" : ""}</span>
          </div>
          <p class="muted">${escHtml(activeDetail.desc)}</p>
          <div class="pd-detail-nums">
            <span class="pd-pill good">Bonnes : <b>${activeDetail.good}</b></span>
            <span class="pd-pill wrong">Fausses : <b>${activeDetail.wrong}</b></span>
            <span class="pd-pill omit">Omissions : <b>${activeDetail.omission}</b></span>
            <span class="pd-pill">Taux de reconnaissance : <b>${activeDetail.recognitionRate !== null ? `${Math.round(activeDetail.recognitionRate)} %` : "non évaluable"}</b></span>
          </div>
          ${activeDetail.lowSample ? `<p class="pd-caution" style="margin-top:4px">ℹ️ Technique rencontrée seulement ${activeDetail.opportunities} fois : ce taux reste indicatif.</p>` : ""}
          ${activeDetail.rounds.length ? `<p class="muted" style="font-size:.86rem">Manches concernées : ${activeDetail.rounds.map((r) => `M${r.round} (${r.outcome === "good" ? "bonne" : r.outcome === "wrong" ? "fausse" : "omission"})`).join(" · ")}</p>` : ""}
        </div>` : `<p class="muted" style="font-size:.86rem">Cliquez sur une technique pour afficher le détail exact de ses occurrences et manches.</p>`}`;
  }

  function renderDashboardLoadingHTML() {
    return `
      <section class="panel pd-panel pd-loading" aria-busy="true">
        <span class="eyebrow">Tableau de bord pédagogique</span>
        <h2>Calcul de vos résultats en cours…</h2>
        <div class="pd-skeleton-row"><span></span><span></span><span></span><span></span></div>
      </section>`;
  }

  /**
   * Rend le tableau de bord pédagogique complet dans l'espace du joueur.
   * Ordre strict :
   *   1. SCORE D'APPRENTISSAGE (en haut à gauche, très grand, vert, %)
   *   2. Les 4 indicateurs détaillés (blocs visuels /100)
   *   3. Graphique IMPACT DU JEU (Avant M1–M2 vs Après M4–M5)
   *   4. Histogramme TECHNIQUES DE MANIPULATION LES MIEUX RECONNUES
   */
  function renderDashboardHTML(options = {}) {
    const {
      rounds = [],
      loading = false,
      scope = "current", // "current" | "all"
      totalGamesCount = 0,
      selectedTechId = null,
      playerIdentity = null,
      allowRoundToggle = false
    } = options;

    if (loading) return renderDashboardLoadingHTML();

    const metrics = computePedagogicalMetrics(rounds);

    const scopeBar = totalGamesCount > 1 ? `
      <div class="pd-scope-bar">
        <span class="muted">Périmètre des données réelles :</span>
        <div class="row" style="gap:6px">
          <button type="button" class="btn ghost pd-scope-btn" data-act="dash-scope" data-id="current" aria-pressed="${scope === "current"}">Cette partie</button>
          <button type="button" class="btn ghost pd-scope-btn" data-act="dash-scope" data-id="all" aria-pressed="${scope === "all"}">Toutes mes parties (${totalGamesCount})</button>
        </div>
      </div>` : "";

    if (metrics.state === "empty") {
      return `
        <section class="panel pd-panel">
          <div class="row between">
            <div>
              <span class="eyebrow">Espace personnel · Tableau de bord pédagogique</span>
              <h2>Aucune donnée de partie enregistrée</h2>
            </div>
          </div>
          <p class="lead">Vos indicateurs d’apprentissage sont calculés automatiquement à partir de vos décisions réelles pendant les cinq manches. Aucune valeur fictive n’est affichée avant votre première partie.</p>
          <div class="row"><button type="button" class="btn" data-act="home">Jouer une partie</button></div>
        </section>`;
    }

    const gs = metrics.globalScore;
    const indOrder = [
      metrics.indicators.detection,
      metrics.indicators.techniques,
      metrics.indicators.interests,
      metrics.indicators.discernment
    ];

    const includedText = gs.includedDimensions.length
      ? `Dimensions prises en compte (${gs.includedDimensions.length}/4) : ${gs.includedDimensions.map(dimShortLabel).join(", ")}.`
      : "Aucune compétence ne dispose encore de données suffisantes.";
    const missingText = gs.missingDimensions.length
      ? ` Données insuffisantes : ${gs.missingDimensions.map(dimShortLabel).join(", ")}.`
      : "";

    const roundRecalcList = allowRoundToggle && rounds.length ? `
      <details class="pd-rounds-details">
        <summary>Détail des manches enregistrées (${rounds.length}) · recalcul dynamique</summary>
        <p class="muted" style="margin:6px 0 10px;font-size:.86rem">Vous pouvez exclure/réinclure une manche (ex. manche annulée ou perturbée) : tous les indicateurs et graphiques se recalculent instantanément.</p>
        <div class="tablewrap">
          <table>
            <thead><tr><th>Manche</th><th>Rôle</th><th>Désinfo réelle</th><th>Décision</th><th>Confiance / Intérêt</th><th>Inclure</th></tr></thead>
            <tbody>
              ${rounds.map((r, idx) => `
                <tr class="${r.canceled ? "pd-canceled-row" : ""}">
                  <td><b>M${r.round}</b> · ${escHtml(r.roundTitle)}</td>
                  <td>${r.playerRole === "enqueteur" ? "Enquêteur" : r.playerRole === "desinformateur" ? "Désinformateur" : "Discrédité"}</td>
                  <td>${r.hasDisinformation ? "Oui" : "Non (bluff)"}</td>
                  <td>${escHtml(r.roundOutcome ? r.roundOutcome.label : "—")}</td>
                  <td class="num">${r.confidencePoints && r.confidencePoints.after !== null ? `${r.confidencePoints.after} C / ${r.interestPoints.after} I` : "—"}</td>
                  <td><button type="button" class="btn ghost pd-mini-btn" data-act="dash-toggle-round" data-i="${idx}">${r.canceled ? "Réinclure" : "Annuler"}</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </details>` : "";

    return `
      <div class="pd-root">
        <!-- 1. SCORE D'APPRENTISSAGE (en haut à gauche, très grand, vert, %) -->
        <section class="panel pd-hero-panel">
          <div class="pd-hero-grid">
            <div class="pd-score-box">
              <span class="pd-score-title">SCORE D’APPRENTISSAGE</span>
              ${gs.status === "ok"
                ? `<div class="pd-score-value">${gs.score}<span>%</span></div>`
                : `<div class="pd-score-insufficient">Données insuffisantes</div>`}
              <p class="pd-score-meta">${escHtml(includedText)}${escHtml(missingText)}</p>
            </div>
            <div class="pd-hero-info">
              <span class="eyebrow">Espace personnel · Données réelles de partie</span>
              ${playerIdentity ? `<p class="muted" style="font-size:.88rem">Joueur <b>${escHtml(playerIdentity.playerId)}</b> · Équipe <b>${escHtml(playerIdentity.teamId)}</b></p>` : ""}
              <p class="muted">${metrics.evaluableRoundsCount} manche${metrics.evaluableRoundsCount > 1 ? "s" : ""} votée${metrics.evaluableRoundsCount > 1 ? "s" : ""} analysée${metrics.evaluableRoundsCount > 1 ? "s" : ""}${metrics.disinfoRoleRoundsCount ? ` · ${metrics.disinfoRoleRoundsCount} manche${metrics.disinfoRoleRoundsCount > 1 ? "s" : ""} en tant que désinformateur` : ""}${metrics.canceledRounds ? ` · ${metrics.canceledRounds} annulée${metrics.canceledRounds > 1 ? "s" : ""}` : ""}.</p>
              ${scopeBar}
            </div>
          </div>
        </section>

        <!-- 2. LES QUATRE INDICATEURS DÉTAILLÉS -->
        <section class="pd-ind-grid" aria-label="Quatre indicateurs pédagogiques détaillés">
          ${indOrder.map((ind, idx) => `
            <article class="panel pd-ind-card ${ind.status !== "ok" ? "pd-ind-na" : ""}">
              <span class="eyebrow">Indicateur ${idx + 1}</span>
              <h3 class="pd-ind-title">${escHtml(ind.title)}</h3>
              ${ind.status === "ok"
                ? `<div class="pd-ind-score"><b>${Math.round(ind.score)}</b><span>/ 100</span></div>
                   <div class="pd-meter" aria-hidden="true"><i style="width:${clamp(ind.score, 0, 100)}%"></i></div>`
                : `<div class="pd-insufficient-badge">Données insuffisantes</div>`}
              <p class="pd-ind-desc">${escHtml(ind.detail)}</p>
            </article>`).join("")}
        </section>

        <!-- 3. GRAPHIQUE IMPACT DU JEU : AVANT / APRÈS -->
        <section class="panel pd-panel">
          <span class="eyebrow">Progression pendant la partie</span>
          <h2>IMPACT DU JEU</h2>
          <p class="muted">Comparaison de votre reconnaissance des techniques de manipulation entre le début (M1–M2) et la fin de partie (M4–M5).</p>
          ${renderImpactChartSVG(metrics.impact)}
        </section>

        <!-- 4. HISTOGRAMME DES SIX TECHNIQUES DE MANIPULATION -->
        <section class="panel pd-panel">
          <span class="eyebrow">Analyse par mécanisme</span>
          <h2>TECHNIQUES DE MANIPULATION LES MIEUX RECONNUES</h2>
          ${renderTechniquesHistogramHTML(metrics.techniquesBreakdown, selectedTechId)}
          ${roundRecalcList}
        </section>
      </div>`;
  }

  const api = {
    STORAGE_KEY,
    TECHNIQUE_ORDER,
    TECHNIQUE_META,
    getOrCreatePlayerIdentity,
    loadStoredGames,
    saveGameRecord,
    clearStoredGames,
    buildRoundRecord,
    computeTechniqueRecognition,
    computePedagogicalMetrics,
    renderDashboardLoadingHTML,
    renderDashboardHTML
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  global.DECLIC_DASHBOARD = api;
})(typeof window !== "undefined" ? window : globalThis);
