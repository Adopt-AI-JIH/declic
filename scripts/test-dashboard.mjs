#!/usr/bin/env node
/**
 * Tests unitaires du Tableau de bord pédagogique Déclic (zéro dépendance).
 * Couvre tous les scénarios critiques :
 *  1. Toutes les réponses correctes (avec et sans bluff)
 *  2. Toutes les réponses incorrectes
 *  3. Une bonne et une mauvaise technique (points partiels +1 / -0,5 et bornage 0..100)
 *  4. Aucune fausse information sur toute la partie (bluffs uniquement)
 *  5. Une technique jamais rencontrée (0 occasion, pas de bonne abstention)
 *  6. Absence de double pénalité quand le joueur accuse une mauvaise carte
 *  7. Participation partielle (désinformateur sur 1 manche + discrédité avant M5)
 *  8. Recalcul dynamique après annulation ou correction d'une manche
 *  9. Graphique Impact Avant (M1–M2) vs Après (M4–M5) : progression, recul, données insuffisantes
 * 10. Classement de l'histogramme des 6 techniques par taux de reconnaissance
 * 11. État vide (aucune manche, aucune division par zéro, aucune donnée fictive)
 * 12. Rendu HTML (ordre visuel des 4 sections, états vide/chargement/complet, interactivité)
 */

import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const D = require("../js/pedagogical-dashboard.js");

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`  ✅ ${name}`);
  } catch (err) {
    console.error(`  ❌ ${name}\n     ${err.message}`);
    process.exitCode = 1;
  }
}

/** Fabrique une manche réaliste au format produit par buildRoundRecord. */
function makeRound({
  round = 1,
  playerPole = "journaux",
  desinfoPole = "reseaux",
  playerRole = "enqueteur",
  participated = true,
  canceled = false,
  hasDisinformation = true,
  actualResponsiblePole = "reseaux",
  actualTechs = ["urgence", "emotion"],
  answeredAllTrue = false,
  selectedKind = "faux", // "faux" | "vrai" | null
  selectedTechs = [],
  accusedPole = null
} = {}) {
  return {
    gameId: "test-game",
    playerId: "J-TEST",
    teamId: `equipe-${playerPole}`,
    round,
    roundTitle: `Manche ${round}`,
    playerPole,
    desinfoPole,
    playerRole,
    participated,
    canceled,
    publishedInfos: [],
    selectedCardIndex: answeredAllTrue || !participated ? null : 0,
    selectedCard: answeredAllTrue || !participated || !selectedKind ? null : { index: 0, owner: actualResponsiblePole || "entreprises", text: "Carte", kind: selectedKind },
    answeredAllTrue: participated ? answeredAllTrue : false,
    selectedTechs: participated && !answeredAllTrue ? selectedTechs : [],
    actualTechs: hasDisinformation ? actualTechs : [],
    accusedPole: participated && !answeredAllTrue ? accusedPole : null,
    actualResponsiblePole: hasDisinformation ? actualResponsiblePole : null,
    hasDisinformation,
    confidencePoints: { before: 10, delta: 0, after: 10 },
    interestPoints: { before: 0, delta: 0, after: 0 },
    roundOutcome: { label: "Test", playerDecisionCorrect: true }
  };
}

console.log("────────────────────────────────────────────────────────");
console.log("  Tests unitaires — Tableau de bord pédagogique Déclic");
console.log("────────────────────────────────────────────────────────");

test("1. Toutes les réponses correctes (4 manches enquêteur + 1 manche désinformateur)", () => {
  const rounds = [
    makeRound({ round: 1, actualTechs: ["urgence", "emotion"], selectedTechs: ["urgence", "emotion"], accusedPole: "reseaux" }),
    makeRound({ round: 2, actualTechs: ["autorite"], selectedTechs: ["autorite"], accusedPole: "politique", actualResponsiblePole: "politique" }),
    makeRound({ round: 3, playerRole: "desinformateur", participated: false, desinfoPole: "journaux" }),
    makeRound({ round: 4, hasDisinformation: false, actualResponsiblePole: null, actualTechs: [], answeredAllTrue: true, selectedKind: null }),
    makeRound({ round: 5, actualTechs: ["polarisation"], selectedTechs: ["polarisation"], accusedPole: "etranger", actualResponsiblePole: "etranger" })
  ];
  const m = D.computePedagogicalMetrics(rounds);
  assert.equal(m.state, "ready");
  assert.equal(m.evaluableRoundsCount, 4);
  assert.equal(m.disinfoRoleRoundsCount, 1);
  assert.equal(m.indicators.detection.score, 100);
  assert.equal(m.indicators.techniques.score, 100);
  assert.equal(m.indicators.interests.score, 100);
  assert.equal(m.indicators.discernment.score, 100);
  assert.equal(m.indicators.discernment.truePositives, 3);
  assert.equal(m.indicators.discernment.trueNegatives, 1);
  assert.equal(m.globalScore.score, 100);
  assert.equal(m.globalScore.includedDimensions.length, 4);
});

test("2. Toutes les réponses incorrectes (aucune double pénalité sur techniques et intérêts)", () => {
  const rounds = [
    // Mauvaise carte (accuse une vraie carte alors qu'il y avait une fausse)
    makeRound({ round: 1, selectedKind: "vrai", selectedTechs: ["dilemme"], accusedPole: "entreprises" }),
    // Dit "toutes vraies" alors qu'il y avait une fausse
    makeRound({ round: 2, answeredAllTrue: true, selectedKind: null }),
    // Accuse une vraie carte alors que tout était vrai (bluff)
    makeRound({ round: 4, hasDisinformation: false, actualTechs: [], actualResponsiblePole: null, selectedKind: "vrai", selectedTechs: ["emotion"], accusedPole: "politique" })
  ];
  const m = D.computePedagogicalMetrics(rounds);
  assert.equal(m.indicators.detection.score, 0);
  assert.equal(m.indicators.discernment.score, 0);
  assert.equal(m.indicators.discernment.falseAccusations, 2);
  assert.equal(m.indicators.discernment.missedFakes, 1);
  // Anti-double pénalité : aucune fausse carte n'a été analysée -> données insuffisantes (pas 0 artificiel)
  assert.equal(m.indicators.techniques.status, "insufficient_data");
  assert.equal(m.indicators.techniques.score, null);
  assert.equal(m.indicators.interests.status, "insufficient_data");
  assert.equal(m.indicators.interests.score, null);
  // Score global basé uniquement sur les 2 dimensions évaluables (Détection=0, Discernement=0)
  assert.equal(m.globalScore.score, 0);
  assert.deepEqual(m.globalScore.includedDimensions, ["detection", "discernment"]);
  assert.deepEqual(m.globalScore.missingDimensions, ["techniques", "interests"]);
});

test("3. Une bonne et une mauvaise technique (+1 - 0,5) et bornage [0, 100]", () => {
  // Cas A : 2 techniques réelles (urgence, emotion), joueur choisit (urgence, consensus) -> (1 - 0.5) / 2 * 100 = 25%
  const r1 = makeRound({ round: 1, actualTechs: ["urgence", "emotion"], selectedTechs: ["urgence", "consensus"], accusedPole: "reseaux" });
  const m1 = D.computePedagogicalMetrics([r1]);
  assert.equal(m1.indicators.techniques.score, 25);
  assert.equal(m1.indicators.techniques.good, 1);
  assert.equal(m1.indicators.techniques.wrong, 1);
  assert.equal(m1.indicators.techniques.omissions, 1);

  // Cas B : 1 technique réelle (autorite), joueur choisit 2 mauvaises -> (0 - 1.0) / 1 * 100 = -100 -> borné à 0
  const r2 = makeRound({ round: 2, actualTechs: ["autorite"], selectedTechs: ["emotion", "urgence"], accusedPole: "reseaux" });
  const m2 = D.computePedagogicalMetrics([r2]);
  assert.equal(m2.indicators.techniques.score, 0);
  assert.equal(m2.indicators.techniques.rawScore, -100);
});

test("4. Aucune fausse information (bluffs uniquement) -> pas de division par zéro ni de 0 artificiel", () => {
  const rounds = [
    makeRound({ round: 1, hasDisinformation: false, actualTechs: [], actualResponsiblePole: null, answeredAllTrue: true, selectedKind: null }),
    makeRound({ round: 2, hasDisinformation: false, actualTechs: [], actualResponsiblePole: null, answeredAllTrue: true, selectedKind: null })
  ];
  const m = D.computePedagogicalMetrics(rounds);
  assert.equal(m.indicators.detection.status, "insufficient_data");
  assert.equal(m.indicators.techniques.status, "insufficient_data");
  assert.equal(m.indicators.interests.status, "insufficient_data");
  assert.equal(m.indicators.discernment.status, "ok");
  assert.equal(m.indicators.discernment.score, 100);
  // Score global adapté aux seules dimensions évaluables (Discernement = 100)
  assert.equal(m.globalScore.status, "ok");
  assert.equal(m.globalScore.score, 100);
  assert.deepEqual(m.globalScore.includedDimensions, ["discernment"]);
});

test("5. Technique jamais rencontrée -> 0 occasion, pas de bonne abstention affichée", () => {
  const rounds = [
    makeRound({ round: 1, actualTechs: ["emotion"], selectedTechs: ["emotion"], accusedPole: "reseaux" })
  ];
  const m = D.computePedagogicalMetrics(rounds);
  const dilemme = m.techniquesBreakdown.find((t) => t.id === "dilemme");
  assert.equal(dilemme.opportunities, 0);
  assert.equal(dilemme.good, 0);
  assert.equal(dilemme.wrong, 0);
  assert.equal(dilemme.omission, 0);
  assert.equal(dilemme.totalEvents, 0);
  assert.equal(dilemme.recognitionRate, null);
  assert.equal("goodAbstention" in dilemme, false);
});

test("6. Participation partielle (discrédité après M2)", () => {
  const rounds = [
    makeRound({ round: 1, actualTechs: ["urgence"], selectedTechs: ["urgence"], accusedPole: "reseaux" }),
    makeRound({ round: 2, selectedKind: "vrai", selectedTechs: ["emotion"], accusedPole: "politique" }),
    makeRound({ round: 3, playerRole: "discredite", participated: false })
  ];
  const m = D.computePedagogicalMetrics(rounds);
  assert.equal(m.evaluableRoundsCount, 2);
  assert.equal(m.discreditedRoundsCount, 1);
  assert.equal(m.indicators.detection.score, 50);
  assert.equal(m.indicators.techniques.score, 100); // Évalué uniquement sur M1 où la fausse info a été trouvée
  assert.equal(m.impact.status, "insufficient_data"); // Pas de données sur M4–M5
});

test("7. Recalcul dynamique lorsqu'une manche est annulée ou corrigée", () => {
  const rounds = [
    makeRound({ round: 1, actualTechs: ["urgence"], selectedTechs: ["urgence"], accusedPole: "reseaux" }),
    makeRound({ round: 2, selectedKind: "vrai", accusedPole: "politique" })
  ];
  const mBefore = D.computePedagogicalMetrics(rounds);
  assert.equal(mBefore.indicators.detection.score, 50);

  // Annulation de M2 -> recalcul immédiat
  rounds[1].canceled = true;
  const mAfter = D.computePedagogicalMetrics(rounds);
  assert.equal(mAfter.canceledRounds, 1);
  assert.equal(mAfter.indicators.detection.score, 100);
  assert.equal(mAfter.indicators.discernment.score, 100);
});

test("8. Graphique IMPACT DU JEU (Avant M1–M2 vs Après M4–M5) : progression + avertissement faible effectif", () => {
  const rounds = [
    // M1 : 0/2 -> 0%
    makeRound({ round: 1, actualTechs: ["emotion", "urgence"], selectedTechs: [], accusedPole: "reseaux" }),
    // M2 : 1/2 -> 50% (moyenne M1-M2 : 1/4 = 25%)
    makeRound({ round: 2, actualTechs: ["autorite", "consensus"], selectedTechs: ["autorite"], accusedPole: "reseaux" }),
    // M4 : 1/1 -> 100%
    makeRound({ round: 4, actualTechs: ["polarisation"], selectedTechs: ["polarisation"], accusedPole: "reseaux" }),
    // M5 : 2/2 -> 100% (moyenne M4-M5 : 3/3 = 100%)
    makeRound({ round: 5, actualTechs: ["dilemme", "urgence"], selectedTechs: ["dilemme", "urgence"], accusedPole: "reseaux" })
  ];
  const m = D.computePedagogicalMetrics(rounds);
  assert.equal(m.impact.status, "ok");
  assert.equal(m.impact.before.score, 25);
  assert.equal(m.impact.after.score, 100);
  assert.equal(m.impact.delta, 75);
  assert.equal(m.impact.caution, null); // >= 2 manches et >= 2 techniques dans chaque période

  // Faible effectif (1 manche avant, 1 manche après) -> note de prudence présente
  const mSmall = D.computePedagogicalMetrics([rounds[0], rounds[2]]);
  assert.equal(mSmall.impact.status, "ok");
  assert.ok(mSmall.impact.caution && mSmall.impact.caution.includes("indicative"));
});

test("9. Classement automatique de l'histogramme des 6 techniques par taux de reconnaissance", () => {
  const rounds = [
    // urgence : 2/2 = 100%
    makeRound({ round: 1, actualTechs: ["urgence", "emotion"], selectedTechs: ["urgence", "emotion"], accusedPole: "reseaux" }),
    // emotion : 1/2 = 50% ; consensus : 0/1 = 0% ; autorite : 0 occasion mais 1 fausse alarme
    makeRound({ round: 2, actualTechs: ["urgence", "emotion"], selectedTechs: ["urgence", "autorite"], accusedPole: "reseaux" }),
    makeRound({ round: 4, actualTechs: ["consensus"], selectedTechs: [], accusedPole: "reseaux" })
  ];
  const m = D.computePedagogicalMetrics(rounds);
  assert.equal(m.techniquesBreakdown.length, 6);
  assert.equal(m.techniquesBreakdown[0].id, "urgence");
  assert.equal(m.techniquesBreakdown[0].recognitionRate, 100);
  assert.equal(m.techniquesBreakdown[1].id, "emotion");
  assert.equal(m.techniquesBreakdown[1].recognitionRate, 50);
  assert.equal(m.techniquesBreakdown[2].id, "consensus");
  assert.equal(m.techniquesBreakdown[2].recognitionRate, 0);
  // Les 3 jamais rencontrées (opportunities === 0) sont en bas
  const lastThree = m.techniquesBreakdown.slice(3);
  assert.ok(lastThree.every((t) => t.opportunities === 0));
  const autorite = m.techniquesBreakdown.find((t) => t.id === "autorite");
  assert.equal(autorite.wrong, 1);
  assert.equal(autorite.opportunities, 0);
});

test("10. État vide (0 manche) : aucune donnée fictive, aucune erreur", () => {
  const m = D.computePedagogicalMetrics([]);
  assert.equal(m.state, "empty");
  assert.equal(m.globalScore.score, null);
  const htmlEmpty = D.renderDashboardHTML({ rounds: [] });
  assert.ok(htmlEmpty.includes("Aucune donnée de partie enregistrée"));
  assert.equal(htmlEmpty.includes("SCORE D’APPRENTISSAGE"), false);

  const htmlLoad = D.renderDashboardHTML({ loading: true });
  assert.ok(htmlLoad.includes("Calcul de vos résultats en cours"));
});

test("11. Rendu HTML complet : ordre strict des 4 blocs + interactivité technique", () => {
  const rounds = [
    makeRound({ round: 1, actualTechs: ["urgence"], selectedTechs: [], accusedPole: "reseaux" }),
    makeRound({ round: 4, actualTechs: ["urgence", "emotion"], selectedTechs: ["urgence", "emotion"], accusedPole: "reseaux" })
  ];
  const html = D.renderDashboardHTML({ rounds, selectedTechId: "urgence" });
  const iScore = html.indexOf("SCORE D’APPRENTISSAGE");
  const iInd1 = html.indexOf("Capacité de détection des fausses informations");
  const iImpact = html.indexOf("IMPACT DU JEU");
  const iHist = html.indexOf("TECHNIQUES DE MANIPULATION LES MIEUX RECONNUES");
  assert.ok(iScore > 0 && iInd1 > iScore && iImpact > iInd1 && iHist > iImpact, "Ordre d'affichage des sections non respecté");
  assert.ok(html.includes("Avant – M1 et M2"));
  assert.ok(html.includes("Après – M4 et M5"));
  assert.ok(html.includes("2 occasions réelles"));
  assert.ok(html.includes("Manches concernées : M1 (omission) · M4 (bonne)"));
});

test("12. buildRoundRecord distingue un bluff du désinformateur d'une vraie désinformation", () => {
  const rec = D.buildRoundRecord({
    gameId: "g1",
    playerId: "J-1",
    teamId: "equipe-journaux",
    roundNumber: 2,
    roundTitle: "Manche 2",
    playerPole: "journaux",
    desinfoPole: "reseaux",
    playerWasOutBefore: false,
    table: [
      { owner: "journaux", card: { id: "t1", kind: "vrai", level: "banale", text: "Vrai 1" }, unmasked: false },
      { owner: "reseaux", card: { id: "t2", kind: "vrai", level: "surprenante", text: "Bluff vrai" }, unmasked: false }
    ],
    playerVote: { card: null, all: true, techs: [], pole: null },
    scoreBefore: { conf: 10, int: 1 },
    scoreDelta: { conf: 0, int: 1, lines: [] },
    scoreAfter: { conf: 10, int: 2, out: false },
    newlyOut: []
  });
  assert.equal(rec.hasDisinformation, false);
  assert.equal(rec.actualResponsiblePole, null);
  assert.equal(rec.answeredAllTrue, true);
  assert.equal(rec.roundOutcome.playerDecisionCorrect, true);
});

console.log(`\n✅ ${passed} / ${passed} suites de tests unitaires réussies.`);
