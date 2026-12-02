#!/usr/bin/env node
/**
 * Script d'analyse statistique pour la mesure d'impact de Déclic (V1 — zéro dépendance).
 *
 * Usage :
 *   node scripts/impact-stats.mjs docs/evaluation/exemple-donnees-pilote.csv
 *   node scripts/impact-stats.mjs docs/evaluation/exemple-donnees-pilote.csv --latex
 *
 * Accepte un CSV séparé par virgule (,) ou point-virgule (;) exporté d'Excel / LibreOffice.
 * Positions 1..12 (identiques pour les versions A et B) :
 *   Vrais (7) : 1, 3, 5, 7, 9, 10, 12
 *   Faux  (5) : 2, 4, 6, 8, 11
 */

import fs from "node:fs";
import path from "node:path";

const TRUE_ITEMS = [1, 3, 5, 7, 9, 10, 12];
const FAKE_ITEMS = [2, 4, 6, 8, 11];

const args = process.argv.slice(2);
const asLatex = args.includes("--latex");
const csvArg = args.find((a) => !a.startsWith("--"));

if (!csvArg) {
  console.error("Usage : node scripts/impact-stats.mjs <fichier.csv> [--latex]");
  console.error("Exemple : node scripts/impact-stats.mjs docs/evaluation/exemple-donnees-pilote.csv --latex");
  process.exit(1);
}

const csvPath = path.resolve(csvArg);
if (!fs.existsSync(csvPath)) {
  console.error(`❌ Fichier introuvable : ${csvPath}`);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 1. Lecture CSV robuste (virgule ou point-virgule, BOM UTF-8 toléré)
// ---------------------------------------------------------------------------
function parseCSV(content) {
  const clean = content.replace(/^\uFEFF/, "").trim();
  const lines = clean.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const delim = lines[0].includes(";") && !lines[0].includes(",") ? ";" : ",";
  const headers = lines[0].split(delim).map((h) => h.trim());
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(delim).map((c) => c.trim());
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] ?? "";
    });
    rows.push(obj);
  }
  return rows;
}

// ---------------------------------------------------------------------------
// 2. Fonctions mathématiques (zéro dépendance)
// ---------------------------------------------------------------------------

/** Approximation rationnelle de Peter Acklam pour la quantile normale inverse Φ⁻¹(p). */
function normInv(p) {
  if (p <= 0 || p >= 1) throw new Error(`normInv hors bornes : ${p}`);
  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
    3.754408661907416,
  ];
  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  let q, r;
  if (p < pLow) {
    q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p <= pHigh) {
    q = p - 0.5;
    r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
}

function erf(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-ax * ax);
  return sign * y;
}

function normCdf(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

function logGamma(z) {
  const g = 7;
  const p = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  z -= 1;
  let x = p[0];
  for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
  const t = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

function betacf(a, b, x) {
  const maxIter = 200;
  const eps = 3e-7;
  const fpmin = 1e-30;
  const qab = a + b, qap = a + 1, qam = a - 1;
  let c = 1, d = 1 - (qab * x) / qap;
  if (Math.abs(d) < fpmin) d = fpmin;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= maxIter; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < fpmin) d = fpmin;
    c = 1 + aa / c;
    if (Math.abs(c) < fpmin) c = fpmin;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < fpmin) d = fpmin;
    c = 1 + aa / c;
    if (Math.abs(c) < fpmin) c = fpmin;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < eps) break;
  }
  return h;
}

function regIncBeta(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  if (x < (a + 1) / (a + b + 2)) return (bt * betacf(a, b, x)) / a;
  return 1 - (bt * betacf(b, a, 1 - x)) / b;
}

/** p-value bilatérale pour une statistique t de Student à df degrés de liberté. */
function studentTwoSidedP(tAbs, df) {
  if (!Number.isFinite(tAbs) || df <= 0) return NaN;
  const x = df / (df + tAbs * tAbs);
  return regIncBeta(x, df / 2, 0.5);
}

function mean(arr) {
  return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : NaN;
}

function sd(arr) {
  if (arr.length < 2) return NaN;
  const m = mean(arr);
  const v = arr.reduce((acc, x) => acc + (x - m) ** 2, 0) / (arr.length - 1);
  return Math.sqrt(v);
}

/** Test t apparié + Wilcoxon signé + taille d'effet dz. */
function pairedStats(pre, post) {
  const diffs = [];
  for (let i = 0; i < pre.length; i++) {
    if (Number.isFinite(pre[i]) && Number.isFinite(post[i])) {
      diffs.push(post[i] - pre[i]);
    }
  }
  const n = diffs.length;
  const mPre = mean(pre.filter(Number.isFinite));
  const sdPre = sd(pre.filter(Number.isFinite));
  const mPost = mean(post.filter(Number.isFinite));
  const sdPost = sd(post.filter(Number.isFinite));
  const mDiff = mean(diffs);
  const sdDiff = sd(diffs);

  let tStat = NaN, pT = NaN, dz = NaN;
  if (n >= 2 && sdDiff > 0) {
    tStat = mDiff / (sdDiff / Math.sqrt(n));
    pT = studentTwoSidedP(Math.abs(tStat), n - 1);
    dz = mDiff / sdDiff;
  } else if (n >= 2 && sdDiff === 0) {
    tStat = mDiff === 0 ? 0 : Infinity;
    pT = mDiff === 0 ? 1 : 0;
    dz = mDiff === 0 ? 0 : Infinity;
  }

  // Test des rangs signés de Wilcoxon (sans les différences nulles)
  const nonZero = diffs.filter((d) => d !== 0).map((d) => ({ sign: Math.sign(d), abs: Math.abs(d) }));
  nonZero.sort((a, b) => a.abs - b.abs);
  let i = 0;
  let wPlus = 0, wMinus = 0;
  while (i < nonZero.length) {
    let j = i;
    while (j + 1 < nonZero.length && nonZero[j + 1].abs === nonZero[i].abs) j++;
    const avgRank = (i + j + 2) / 2;
    for (let k = i; k <= j; k++) {
      if (nonZero[k].sign > 0) wPlus += avgRank;
      else wMinus += avgRank;
    }
    i = j + 1;
  }
  const nr = nonZero.length;
  let pWilcoxon = NaN;
  if (nr >= 1) {
    const wMin = Math.min(wPlus, wMinus);
    const mu = (nr * (nr + 1)) / 4;
    const sigma = Math.sqrt((nr * (nr + 1) * (2 * nr + 1)) / 24);
    const z = sigma > 0 ? Math.max(0, Math.abs(wMin - mu) - 0.5) / sigma : 0;
    pWilcoxon = 2 * (1 - normCdf(z));
  }

  return { n, mPre, sdPre, mPost, sdPost, mDiff, sdDiff, tStat, pT, pWilcoxon, dz };
}

/** Test t de Welch (deux échantillons indépendants, ex. équivalence A vs B au pré-test). */
function welchTest(a, b) {
  const x = a.filter(Number.isFinite);
  const y = b.filter(Number.isFinite);
  if (x.length < 2 || y.length < 2) return null;
  const mx = mean(x), my = mean(y);
  const vx = sd(x) ** 2, vy = sd(y) ** 2;
  const se = Math.sqrt(vx / x.length + vy / y.length);
  if (se === 0) return { mx, my, diff: mx - my, t: 0, p: 1 };
  const t = (mx - my) / se;
  const num = (vx / x.length + vy / y.length) ** 2;
  const den = (vx / x.length) ** 2 / (x.length - 1) + (vy / y.length) ** 2 / (y.length - 1);
  const df = num / den;
  return { mx, my, diff: mx - my, t, p: studentTwoSidedP(Math.abs(t), df) };
}

/** Calcul des métriques d'une passation (12 notes 1..6) pour un participant. */
function scoreQuiz(ratings) {
  const trueScores = TRUE_ITEMS.map((idx) => ratings[idx - 1]);
  const fakeScores = FAKE_ITEMS.map((idx) => ratings[idx - 1]);
  if (trueScores.some((v) => !Number.isFinite(v)) || fakeScores.some((v) => !Number.isFinite(v))) {
    return null;
  }

  const hits = trueScores.filter((x) => x >= 4).length; // Vrais jugés vrais
  const correctRejections = fakeScores.filter((x) => x <= 3).length; // Faux jugés faux
  const falseAlarms = FAKE_ITEMS.length - correctRejections; // Faux jugés vrais

  const trueRate = (hits / TRUE_ITEMS.length) * 100;
  const fakeRate = (correctRejections / FAKE_ITEMS.length) * 100;

  // Correction log-linéaire de Hautus (1995) pour d' et c
  const hAdj = (hits + 0.5) / (TRUE_ITEMS.length + 1);
  const faAdj = (falseAlarms + 0.5) / (FAKE_ITEMS.length + 1);
  const zH = normInv(hAdj);
  const zFA = normInv(faAdj);
  const dPrime = zH - zFA;
  const biasC = -0.5 * (zH + zFA);

  // Écart de notes (Vrai - Faux)
  const noteGap = mean(trueScores) - mean(fakeScores);

  // AUC ROC exacte via statistique de Mann-Whitney
  let concordant = 0;
  for (const t of trueScores) {
    for (const f of fakeScores) {
      if (t > f) concordant += 1;
      else if (t === f) concordant += 0.5;
    }
  }
  const auc = concordant / (TRUE_ITEMS.length * FAKE_ITEMS.length);

  return { trueRate, fakeRate, noteGap, dPrime, biasC, auc };
}

/** Accord inter-codeurs sur la question ouverte (accord exact, écart <= 1, kappa pondéré quadratique). */
function interRaterStats(pairs) {
  if (pairs.length < 2) return null;
  const exact = pairs.filter(([a, b]) => a === b).length / pairs.length;
  const withinOne = pairs.filter(([a, b]) => Math.abs(a - b) <= 1).length / pairs.length;
  const maxScore = 8;
  const obsVar = mean(pairs.map(([a, b]) => (a - b) ** 2));
  const c1 = pairs.map(([a]) => a);
  const c2 = pairs.map(([, b]) => b);
  let expSum = 0;
  for (const a of c1) {
    for (const b of c2) {
      expSum += (a - b) ** 2;
    }
  }
  const expVar = expSum / (pairs.length * pairs.length);
  const kappaW = expVar > 0 ? 1 - obsVar / expVar : 1;
  return { n: pairs.length, exactPct: exact * 100, withinOnePct: withinOne * 100, kappaW, maxScore };
}

// ---------------------------------------------------------------------------
// 3. Exploitation des lignes du CSV
// ---------------------------------------------------------------------------
const rawRows = parseCSV(fs.readFileSync(csvPath, "utf8"));
const participants = [];
const openPairs = [];

for (const row of rawRows) {
  const preRatings = Array.from({ length: 12 }, (_, i) => Number(row[`pre_${i + 1}`]));
  const postRatings = Array.from({ length: 12 }, (_, i) => Number(row[`post_${i + 1}`]));
  if (preRatings.every((v) => !v) && postRatings.every((v) => !v)) continue;

  const pre = scoreQuiz(preRatings);
  const post = scoreQuiz(postRatings);
  if (!pre || !post) continue;

  const oPre1 = row.open_pre_c1 !== "" ? Number(row.open_pre_c1) : NaN;
  const oPre2 = row.open_pre_c2 !== "" ? Number(row.open_pre_c2) : NaN;
  const oPost1 = row.open_post_c1 !== "" ? Number(row.open_post_c1) : NaN;
  const oPost2 = row.open_post_c2 !== "" ? Number(row.open_post_c2) : NaN;

  if (Number.isFinite(oPre1) && Number.isFinite(oPre2)) openPairs.push([oPre1, oPre2]);
  if (Number.isFinite(oPost1) && Number.isFinite(oPost2)) openPairs.push([oPost1, oPost2]);

  const openPre = Number.isFinite(oPre1) && Number.isFinite(oPre2)
    ? (oPre1 + oPre2) / 2
    : Number.isFinite(oPre1) ? oPre1 : oPre2;
  const openPost = Number.isFinite(oPost1) && Number.isFinite(oPost2)
    ? (oPost1 + oPost2) / 2
    : Number.isFinite(oPost1) ? oPost1 : oPost2;

  participants.push({
    id: row.participant_id || `P${participants.length + 1}`,
    order: (row.ordre || "").toUpperCase(),
    pre,
    post,
    openPre,
    openPost,
  });
}

if (participants.length === 0) {
  console.error("❌ Aucune ligne complète (notes pre_1..12 et post_1..12) trouvée dans le CSV.");
  process.exit(1);
}

const metrics = [
  { key: "trueRate", label: "Vrais jugés vrais (%)", latexLabel: "Vrais jugés vrais (\\%)", digits: 1 },
  { key: "fakeRate", label: "Faux jugés faux (%)", latexLabel: "Faux jugés faux (\\%)", digits: 1 },
  { key: "noteGap", label: "Écart de notes (Vrai - Faux)", latexLabel: "Écart de notes (Vrai $-$ Faux)", digits: 2 },
  { key: "dPrime", label: "Discernement d'", latexLabel: "Discernement $d'$", digits: 2 },
  { key: "biasC", label: "Biais de méfiance c", latexLabel: "Biais de méfiance $c$", digits: 2 },
  { key: "auc", label: "AUC ROC (0,5 à 1,0)", latexLabel: "AUC ROC (0,5 à 1,0)", digits: 3 },
];

const results = metrics.map((m) => ({
  ...m,
  stats: pairedStats(
    participants.map((p) => p.pre[m.key]),
    participants.map((p) => p.post[m.key])
  ),
}));

const openStats = pairedStats(
  participants.map((p) => p.openPre),
  participants.map((p) => p.openPost)
);
const rater = interRaterStats(openPairs);

// Vérification d'équivalence A vs B au pré-test
const preA = participants.filter((p) => p.order === "AB").map((p) => p.pre.dPrime);
const preB = participants.filter((p) => p.order === "BA").map((p) => p.pre.dPrime);
const eqAB = welchTest(preA, preB);

const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : "---");
const fmtPEq = (p) => (!Number.isFinite(p) ? "= ---" : p < 0.001 ? "< 0.001" : `= ${p.toFixed(3)}`);
const fmtSigned = (x, d = 2) => (Number.isFinite(x) ? `${x >= 0 ? "+" : ""}${x.toFixed(d)}` : "---");

// ---------------------------------------------------------------------------
// 4. Sortie (LaTeX ou console lisible)
// ---------------------------------------------------------------------------
if (asLatex) {
  console.log("% Tableau généré automatiquement par scripts/impact-stats.mjs");
  console.log("\\begin{center}");
  console.log("\\small");
  console.log("\\begin{tabular}{@{}lcccc@{}}");
  console.log("  \\toprule");
  console.log(`  \\textbf{Indicateur ($N = ${participants.length}$)} & \\textbf{Pré-test (M $\\pm$ ET)} & \\textbf{Post-test (M $\\pm$ ET)} & \\textbf{$\\Delta$ (Post $-$ Pré)} & \\textbf{$p$ / $d_z$} \\\\`);
  console.log("  \\midrule");
  for (const r of results) {
    const s = r.stats;
    console.log(
      `  ${r.latexLabel} & ${fmt(s.mPre, r.digits)} $\\pm$ ${fmt(s.sdPre, r.digits)} & ${fmt(s.mPost, r.digits)} $\\pm$ ${fmt(s.sdPost, r.digits)} & ${fmtSigned(s.mDiff, r.digits)} & $p ${fmtPEq(s.pT)}$ / $d_z = ${fmt(s.dz, 2)}$ \\\\`
    );
  }
  if (openStats.n >= 2) {
    console.log(
      `  Score réflexe question ouverte (/8) & ${fmt(openStats.mPre, 2)} $\\pm$ ${fmt(openStats.sdPre, 2)} & ${fmt(openStats.mPost, 2)} $\\pm$ ${fmt(openStats.sdPost, 2)} & ${fmtSigned(openStats.mDiff, 2)} & $p ${fmtPEq(openStats.pT)}$ / $d_z = ${fmt(openStats.dz, 2)}$ \\\\`
    );
  }
  console.log("  \\bottomrule");
  console.log("\\end{tabular}");
  console.log("\\end{center}");
  process.exit(0);
}

console.log("════════════════════════════════════════════════════════════════════════");
console.log(`  DÉCLIC — ANALYSE D'IMPACT V1 (N = ${participants.length} participants appariés)`);
console.log("════════════════════════════════════════════════════════════════════════");
for (const r of results) {
  const s = r.stats;
  console.log(
    `• ${r.label.padEnd(31)} Pré: ${fmt(s.mPre, r.digits)} (±${fmt(s.sdPre, r.digits)})  →  Post: ${fmt(s.mPost, r.digits)} (±${fmt(s.sdPost, r.digits)})  |  Δ=${fmtSigned(s.mDiff, r.digits)}  |  t=${fmt(s.tStat, 2)}, p ${fmtPEq(s.pT)} (Wilcoxon p ${fmtPEq(s.pWilcoxon)}), dz=${fmt(s.dz, 2)}`
  );
}
if (openStats.n >= 2) {
  console.log(
    `• ${"Score réflexe question ouverte".padEnd(31)} Pré: ${fmt(openStats.mPre, 2)} (±${fmt(openStats.sdPre, 2)})  →  Post: ${fmt(openStats.mPost, 2)} (±${fmt(openStats.sdPost, 2)})  |  Δ=${fmtSigned(openStats.mDiff, 2)}  |  t=${fmt(openStats.tStat, 2)}, p ${fmtPEq(openStats.pT)} (Wilcoxon p ${fmtPEq(openStats.pWilcoxon)}), dz=${fmt(openStats.dz, 2)}`
  );
}

console.log("\n── Contrôles méthodologiques ───────────────────────────────────────────");
if (eqAB) {
  console.log(
    `• Équivalence A vs B au pré-test (d') : A=${fmt(eqAB.mx, 2)} (n=${preA.length}) vs B=${fmt(eqAB.my, 2)} (n=${preB.length}) | Δ=${fmtSigned(eqAB.diff, 2)}, Welch p ${fmtPEq(eqAB.p)}`
  );
} else {
  console.log("• Équivalence A vs B au pré-test : effectif insuffisant dans AB ou BA (il faut ≥ 2 par ordre).");
}
if (rater) {
  console.log(
    `• Accord inter-codeurs question ouverte (n=${rater.n} codages) : exact=${fmt(rater.exactPct, 1)}%, écart ≤ 1pt=${fmt(rater.withinOnePct, 1)}%, κ pondéré=${fmt(rater.kappaW, 2)}`
  );
}
console.log("\nAstuce : ajoutez --latex pour générer le tableau LaTeX prêt à coller dans docs/evaluation/mesure-impact-v1.tex.");
