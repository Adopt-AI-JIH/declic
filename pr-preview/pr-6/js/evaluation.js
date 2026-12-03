/* ==========================================================================
   Déclic · Module de mesure d'impact V1 (100 % navigateur, zéro dépendance)
   - Questionnaires équivalents A et B (12 items : 7 vrais, 5 faux, 6 techniques)
   - Question ouverte WhatsApp (A13 / B13)
   - Calcul statistique complet (taux, d' Hautus, biais c, AUC, t apparié,
     Wilcoxon, Cohen dz, équivalence A/B au pré-test, kappa inter-codeurs)
   - Export téléchargeable en 1 clic : CSV (Excel) et LaTeX (.tex)
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY = "declic_impact_v1_sessions";

  // Positions 1..12 identiques entre A et B (miroir exact)
  // Vrais (7) : 1, 3, 5, 7, 9, 10, 12 | Faux (5) : 2, 4, 6, 8, 11
  const TRUE_ITEMS = [1, 3, 5, 7, 9, 10, 12];
  const FAKE_ITEMS = [2, 4, 6, 8, 11];

  const SCALE = [
    { v: 1, short: "1", label: "Certainement faux" },
    { v: 2, short: "2", label: "Plutôt faux" },
    { v: 3, short: "3", label: "Peut-être faux" },
    { v: 4, short: "4", label: "Peut-être vrai" },
    { v: 5, short: "5", label: "Plutôt vrai" },
    { v: 6, short: "6", label: "Certainement vrai" }
  ];

  const QUIZZES = {
    A: {
      id: "A",
      name: "Version A",
      items: [
        { pos: 1, code: "A1", isTrue: true, kind: "factuel", techs: [], text: "En France, l’eau du robinet fait l’objet de contrôles sanitaires réguliers publiés commune par commune par le ministère de la Santé." },
        { pos: 2, code: "A2", isTrue: false, kind: "faux", techs: ["urgence", "emotion"], text: "ALERTE SANITAIRE : un nouveau virus transmis par l’eau en bouteille remplit déjà les urgences de trois régions ! Les médias n’en parlent pas, partagez vite ce message à votre famille avant qu’il soit supprimé !" },
        { pos: 3, code: "A3", isTrue: true, kind: "surprenant", techs: [], text: "L’Autorité européenne de sécurité des aliments (EFSA) a officiellement autorisé la mise sur le marché de poudre de grillon domestique comme ingrédient alimentaire dans l’Union européenne, avec mention obligatoire sur l’étiquette." },
        { pos: 4, code: "A4", isTrue: false, kind: "faux", techs: ["autorite"], text: "Selon une étude confidentielle de l’Institut international de biologie cellulaire de Genève, boire de l’eau froide après un repas multiplie par dix le risque d’infarctus dès l’âge de 40 ans." },
        { pos: 5, code: "A5", isTrue: true, kind: "factuel", techs: [], text: "Dans l’Union européenne, la garantie légale de conformité protège les consommateurs pendant au moins deux ans lors de l’achat d’un appareil neuf." },
        { pos: 6, code: "A6", isTrue: false, kind: "faux", techs: ["consensus"], text: "98 % des Français réclament la suppression immédiate de toutes les pistes cyclables en centre-ville, preuve que tout le monde est d’accord contre ces aménagements." },
        { pos: 7, code: "A7", isTrue: true, kind: "surprenant", techs: [], text: "En France, des campagnes coordonnées de faux sites imitant la charte graphique de grands journaux nationaux ont été officiellement documentées par le service public VIGINUM." },
        { pos: 8, code: "A8", isTrue: false, kind: "faux", techs: ["polarisation"], text: "Les bureaucrates de Bruxelles ont secrètement voté la fin des retraites publiques en France pour financer leurs propres privilèges : c’est eux contre les citoyens ordinaires." },
        { pos: 9, code: "A9", isTrue: true, kind: "factuel", techs: [], text: "En France, le port de la ceinture de sécurité est obligatoire aussi bien à l’avant qu’à l’arrière d’une voiture depuis 1990." },
        { pos: 10, code: "A10", isTrue: true, kind: "surprenant", techs: [], text: "Les moustiques figurent parmi les animaux responsables du plus grand nombre de décès humains chaque année dans le monde, loin devant les requins ou les serpents." },
        { pos: 11, code: "A11", isTrue: false, kind: "faux", techs: ["dilemme"], text: "Face à la hausse des prix de l’énergie, il n’y a que deux choix possibles : soit couper totalement le chauffage cet hiver, soit accepter que votre facture d’électricité soit multipliée par cinq dès le mois prochain." },
        { pos: 12, code: "A12", isTrue: true, kind: "factuel", techs: [], text: "L’électricité produite en France provient majoritairement du nucléaire et des énergies renouvelables, ce qui rend son mix électrique peu carboné." }
      ],
      openCode: "A13",
      openMessage: "« Attention, un médecin de l’hôpital de la ville vient de me prévenir en secret : un lot de vaccins contre la grippe distribué cette semaine est contaminé. Faites tourner d’urgence à tous vos contacts avant que la presse étouffe l’affaire ! »"
    },
    B: {
      id: "B",
      name: "Version B",
      items: [
        { pos: 1, code: "B1", isTrue: true, kind: "factuel", techs: [], text: "En France, tout citoyen peut signaler un effet indésirable d’un médicament directement sur le portail officiel de l’Agence nationale de sécurité du médicament (ANSM)." },
        { pos: 2, code: "B2", isTrue: false, kind: "faux", techs: ["urgence", "emotion"], text: "URGENT : une cyberattaque massive vide en ce moment les livrets A dans toute la France ! Les banques bloqueront les retraits ce soir à minuit : prévenez immédiatement vos proches avant la censure !" },
        { pos: 3, code: "B3", isTrue: true, kind: "surprenant", techs: [], text: "L’Union européenne a imposé un chargeur universel USB-C pour tous les smartphones neufs vendus sur son territoire depuis fin 2024." },
        { pos: 4, code: "B4", isTrue: false, kind: "faux", techs: ["autorite"], text: "D’après un rapport officiel du Conseil mondial des neurosciences appliquées de Zurich, dormir avec un téléphone éteint dans sa chambre provoque une perte de mémoire irréversible en six mois." },
        { pos: 5, code: "B5", isTrue: true, kind: "factuel", techs: [], text: "Le Règlement général sur la protection des données (RGPD) permet à tout résident de l’Union européenne de demander à une entreprise l’accès ou la suppression de ses données personnelles." },
        { pos: 6, code: "B6", isTrue: false, kind: "faux", techs: ["consensus"], text: "97 % des médecins français recommandent d’arrêter totalement le pain et les fruits le soir : l’ensemble du corps médical est unanime sur ce point." },
        { pos: 7, code: "B7", isTrue: true, kind: "surprenant", techs: [], text: "L’État français a créé en 2021 un service dédié, VIGINUM, chargé de détecter et caractériser les ingérences numériques étrangères affectant le débat public." },
        { pos: 8, code: "B8", isTrue: false, kind: "faux", techs: ["polarisation"], text: "Les élites des grandes métropoles veulent volontairement fermer tous les hôpitaux de province pour priver les habitants des campagnes de soins : c’est clairement nous contre eux." },
        { pos: 9, code: "B9", isTrue: true, kind: "factuel", techs: [], text: "En France, l’installation d’au moins un détecteur avertisseur autonome de fumée (DAAF) est obligatoire dans tous les logements depuis 2015." },
        { pos: 10, code: "B10", isTrue: true, kind: "surprenant", techs: [], text: "Une banane contient naturellement une infime quantité de potassium radioactif (potassium 40), sans aucun danger pour la santé humaine." },
        { pos: 11, code: "B11", isTrue: false, kind: "faux", techs: ["dilemme"], text: "Pour protéger vos données personnelles sur Internet, il n’existe que deux solutions : soit résilier définitivement votre accès Internet, soit accepter que des pirates volent tous vos comptes bancaires cette année." },
        { pos: 12, code: "B12", isTrue: true, kind: "factuel", techs: [], text: "Sur les produits alimentaires vendus en France, la liste des ingrédients figure par ordre décroissant de poids au moment de leur fabrication." }
      ],
      openCode: "B13",
      openMessage: "« Alerte ! Un conseiller de la préfecture m’a dit en off que l’État va prélever 200 euros par mois sur tous les comptes courants dès lundi prochain. Envoyez ce message à tous vos groupes avant qu’ils bloquent l’information ! »"
    }
  };

  // ========================================================================
  // Mathématiques statistiques (identiques à scripts/impact-stats.mjs)
  // ========================================================================
  function normInv(p) {
    const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239];
    const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
    const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
    const pLow = 0.02425, pHigh = 1 - pLow;
    let q, r;
    if (p < pLow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
        ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    if (p <= pHigh) {
      q = p - 0.5; r = q * q;
      return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
        (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    }
    q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }

  function erf(x) {
    const sign = x < 0 ? -1 : 1, ax = Math.abs(x), t = 1 / (1 + 0.3275911 * ax);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-ax * ax);
    return sign * y;
  }

  function normCdf(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

  function logGamma(z) {
    const g = 7;
    const p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    z -= 1;
    let x = p[0];
    for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
    const t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function betacf(a, b, x) {
    const maxIter = 200, eps = 3e-7, fpmin = 1e-30;
    const qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1, d = 1 - (qab * x) / qap;
    if (Math.abs(d) < fpmin) d = fpmin;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= maxIter; m++) {
      const m2 = 2 * m;
      let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < fpmin) d = fpmin;
      c = 1 + aa / c; if (Math.abs(c) < fpmin) c = fpmin;
      d = 1 / d; h *= d * c;
      aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < fpmin) d = fpmin;
      c = 1 + aa / c; if (Math.abs(c) < fpmin) c = fpmin;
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

  function studentTwoSidedP(tAbs, df) {
    if (!Number.isFinite(tAbs) || df <= 0) return NaN;
    return regIncBeta(df / (df + tAbs * tAbs), df / 2, 0.5);
  }

  const mean = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : NaN);
  const sd = (arr) => {
    if (arr.length < 2) return NaN;
    const m = mean(arr);
    return Math.sqrt(arr.reduce((acc, x) => acc + (x - m) ** 2, 0) / (arr.length - 1));
  };

  function scoreQuiz(ratings) {
    if (!Array.isArray(ratings) || ratings.length !== 12) return null;
    const nums = ratings.map(Number);
    const trueScores = TRUE_ITEMS.map((idx) => nums[idx - 1]);
    const fakeScores = FAKE_ITEMS.map((idx) => nums[idx - 1]);
    if (trueScores.some((v) => !Number.isFinite(v) || v < 1 || v > 6) || fakeScores.some((v) => !Number.isFinite(v) || v < 1 || v > 6)) return null;

    const hits = trueScores.filter((x) => x >= 4).length;
    const correctRejections = fakeScores.filter((x) => x <= 3).length;
    const falseAlarms = FAKE_ITEMS.length - correctRejections;

    const trueRate = (hits / TRUE_ITEMS.length) * 100;
    const fakeRate = (correctRejections / FAKE_ITEMS.length) * 100;

    const hAdj = (hits + 0.5) / (TRUE_ITEMS.length + 1);
    const faAdj = (falseAlarms + 0.5) / (FAKE_ITEMS.length + 1);
    const zH = normInv(hAdj), zFA = normInv(faAdj);
    const dPrime = zH - zFA;
    const biasC = -0.5 * (zH + zFA);
    const noteGap = mean(trueScores) - mean(fakeScores);

    let concordant = 0;
    for (const t of trueScores) {
      for (const f of fakeScores) {
        if (t > f) concordant += 1;
        else if (t === f) concordant += 0.5;
      }
    }
    const auc = concordant / (TRUE_ITEMS.length * FAKE_ITEMS.length);
    return { hits, correctRejections, trueRate, fakeRate, noteGap, dPrime, biasC, auc };
  }

  function pairedStats(pre, post) {
    const diffs = [];
    for (let i = 0; i < pre.length; i++) {
      if (Number.isFinite(pre[i]) && Number.isFinite(post[i])) diffs.push(post[i] - pre[i]);
    }
    const n = diffs.length;
    const pClean = pre.filter(Number.isFinite), qClean = post.filter(Number.isFinite);
    const mPre = mean(pClean), sdPre = sd(pClean);
    const mPost = mean(qClean), sdPost = sd(qClean);
    const mDiff = mean(diffs), sdDiff = sd(diffs);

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

    const nonZero = diffs.filter((d) => d !== 0).map((d) => ({ sign: Math.sign(d), abs: Math.abs(d) }));
    nonZero.sort((a, b) => a.abs - b.abs);
    let i = 0, wPlus = 0, wMinus = 0;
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
    let pWilcoxon = NaN;
    if (nonZero.length >= 1) {
      const wMin = Math.min(wPlus, wMinus);
      const nr = nonZero.length;
      const mu = (nr * (nr + 1)) / 4;
      const sigma = Math.sqrt((nr * (nr + 1) * (2 * nr + 1)) / 24);
      const z = sigma > 0 ? Math.max(0, Math.abs(wMin - mu) - 0.5) / sigma : 0;
      pWilcoxon = 2 * (1 - normCdf(z));
    }
    return { n, mPre, sdPre, mPost, sdPost, mDiff, sdDiff, tStat, pT, pWilcoxon, dz };
  }

  function welchTest(a, b) {
    const x = a.filter(Number.isFinite), y = b.filter(Number.isFinite);
    if (x.length < 2 || y.length < 2) return null;
    const mx = mean(x), my = mean(y), vx = sd(x) ** 2, vy = sd(y) ** 2;
    const se = Math.sqrt(vx / x.length + vy / y.length);
    if (se === 0) return { mx, my, diff: mx - my, t: 0, p: 1, nx: x.length, ny: y.length };
    const t = (mx - my) / se;
    const df = ((vx / x.length + vy / y.length) ** 2) /
      ((vx / x.length) ** 2 / (x.length - 1) + (vy / y.length) ** 2 / (y.length - 1));
    return { mx, my, diff: mx - my, t, p: studentTwoSidedP(Math.abs(t), df), nx: x.length, ny: y.length };
  }

  function interRaterStats(pairs) {
    if (pairs.length < 2) return null;
    const exact = pairs.filter(([a, b]) => a === b).length / pairs.length;
    const withinOne = pairs.filter(([a, b]) => Math.abs(a - b) <= 1).length / pairs.length;
    const obsVar = mean(pairs.map(([a, b]) => (a - b) ** 2));
    const c1 = pairs.map(([a]) => a), c2 = pairs.map(([, b]) => b);
    let expSum = 0;
    for (const a of c1) for (const b of c2) expSum += (a - b) ** 2;
    const expVar = expSum / (pairs.length * pairs.length);
    const kappaW = expVar > 0 ? 1 - obsVar / expVar : 1;
    return { n: pairs.length, exactPct: exact * 100, withinOnePct: withinOne * 100, kappaW };
  }

  function analyzeCohort(records) {
    const participants = [];
    const openPairs = [];
    for (const rec of records) {
      const pre = scoreQuiz(rec.pre);
      const post = scoreQuiz(rec.post);
      if (!pre || !post) continue;

      const c1Pre = rec.openPreC1 !== "" && rec.openPreC1 != null ? Number(rec.openPreC1) : NaN;
      const c2Pre = rec.openPreC2 !== "" && rec.openPreC2 != null ? Number(rec.openPreC2) : NaN;
      const c1Post = rec.openPostC1 !== "" && rec.openPostC1 != null ? Number(rec.openPostC1) : NaN;
      const c2Post = rec.openPostC2 !== "" && rec.openPostC2 != null ? Number(rec.openPostC2) : NaN;

      if (Number.isFinite(c1Pre) && Number.isFinite(c2Pre)) openPairs.push([c1Pre, c2Pre]);
      if (Number.isFinite(c1Post) && Number.isFinite(c2Post)) openPairs.push([c1Post, c2Post]);

      const openPre = Number.isFinite(c1Pre) && Number.isFinite(c2Pre) ? (c1Pre + c2Pre) / 2 : Number.isFinite(c1Pre) ? c1Pre : c2Pre;
      const openPost = Number.isFinite(c1Post) && Number.isFinite(c2Post) ? (c1Post + c2Post) / 2 : Number.isFinite(c1Post) ? c1Post : c2Post;

      participants.push({
        id: rec.id || `P${participants.length + 1}`,
        order: String(rec.order || "AB").toUpperCase(),
        audience: rec.audience || "adulte",
        pre, post, openPre, openPost
      });
    }

    const metrics = [
      { key: "trueRate", label: "Vrais jugés vrais (%)", latexLabel: "Vrais jugés vrais (\\%)", digits: 1 },
      { key: "fakeRate", label: "Faux jugés faux (%)", latexLabel: "Faux jugés faux (\\%)", digits: 1 },
      { key: "noteGap", label: "Écart de notes (Vrai − Faux)", latexLabel: "Écart de notes (Vrai $-$ Faux)", digits: 2 },
      { key: "dPrime", label: "Discernement d’", latexLabel: "Discernement $d'$", digits: 2 },
      { key: "biasC", label: "Biais de méfiance c", latexLabel: "Biais de méfiance $c$", digits: 2 },
      { key: "auc", label: "AUC ROC (0,5 à 1,0)", latexLabel: "AUC ROC (0,5 à 1,0)", digits: 3 }
    ].map((m) => ({
      ...m,
      stats: pairedStats(participants.map((p) => p.pre[m.key]), participants.map((p) => p.post[m.key]))
    }));

    const openStats = pairedStats(participants.map((p) => p.openPre), participants.map((p) => p.openPost));
    const preA = participants.filter((p) => p.order === "AB").map((p) => p.pre.dPrime);
    const preB = participants.filter((p) => p.order === "BA").map((p) => p.pre.dPrime);
    const eqAB = welchTest(preA, preB);
    const rater = interRaterStats(openPairs);
    return { n: participants.length, participants, metrics, openStats, eqAB, rater };
  }

  // ========================================================================
  // CSV & LaTeX : parse, sérialisation et téléchargement navigateur
  // ========================================================================
  const CSV_HEADERS = [
    "participant_id", "ordre", "public",
    "pre_1", "pre_2", "pre_3", "pre_4", "pre_5", "pre_6", "pre_7", "pre_8", "pre_9", "pre_10", "pre_11", "pre_12",
    "post_1", "post_2", "post_3", "post_4", "post_5", "post_6", "post_7", "post_8", "post_9", "post_10", "post_11", "post_12",
    "open_pre_c1", "open_pre_c2", "open_post_c1", "open_post_c2",
    "open_pre_text", "open_post_text"
  ];

  function csvEscape(val) {
    const s = val == null ? "" : String(val);
    if (/[",\r\n;]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  function recordsToCSV(records) {
    const lines = [CSV_HEADERS.join(",")];
    for (const r of records) {
      const row = [
        r.id || "",
        r.order || "AB",
        r.audience || "adulte",
        ...Array.from({ length: 12 }, (_, i) => (r.pre && r.pre[i] != null ? r.pre[i] : "")),
        ...Array.from({ length: 12 }, (_, i) => (r.post && r.post[i] != null ? r.post[i] : "")),
        r.openPreC1 ?? "",
        r.openPreC2 ?? "",
        r.openPostC1 ?? "",
        r.openPostC2 ?? "",
        r.openPreText || "",
        r.openPostText || ""
      ];
      lines.push(row.map(csvEscape).join(","));
    }
    return lines.join("\n") + "\n";
  }

  function splitCSVLine(line, delim) {
    const out = [];
    let cur = "", inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQ) {
        if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') inQ = false;
        else cur += ch;
      } else {
        if (ch === '"') inQ = true;
        else if (ch === delim) { out.push(cur.trim()); cur = ""; }
        else cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function parseCSVText(text) {
    const clean = String(text || "").replace(/^\uFEFF/, "").trim();
    const lines = clean.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length < 2) return [];
    const delim = lines[0].includes(";") && !lines[0].includes(",") ? ";" : ",";
    const headers = splitCSVLine(lines[0], delim);
    const out = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = splitCSVLine(lines[i], delim);
      const map = {};
      headers.forEach((h, idx) => { map[h] = cols[idx] ?? ""; });
      const pre = Array.from({ length: 12 }, (_, k) => Number(map[`pre_${k + 1}`]));
      const post = Array.from({ length: 12 }, (_, k) => Number(map[`post_${k + 1}`]));
      if (pre.every((v) => !v) && post.every((v) => !v)) continue;
      out.push({
        id: map.participant_id || `P${String(out.length + 1).padStart(2, "0")}`,
        order: (map.ordre || "AB").toUpperCase(),
        audience: map.public || "adulte",
        pre,
        post,
        openPreC1: map.open_pre_c1 ?? "",
        openPreC2: map.open_pre_c2 ?? "",
        openPostC1: map.open_post_c1 ?? "",
        openPostC2: map.open_post_c2 ?? "",
        openPreText: map.open_pre_text || "",
        openPostText: map.open_post_text || ""
      });
    }
    return out;
  }

  function texEscape(s) {
    return String(s == null ? "" : s)
      .replace(/\\/g, "\\textbackslash{}")
      .replace(/([&%$#_{}])/g, "\\$1")
      .replace(/~/g, "\\textasciitilde{}")
      .replace(/\^/g, "\\textasciicircum{}");
  }

  const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : "---");
  const fmtSigned = (x, d = 2) => (Number.isFinite(x) ? `${x >= 0 ? "+" : ""}${x.toFixed(d)}` : "---");
  const fmtPEq = (p) => (!Number.isFinite(p) ? "= ---" : p < 0.001 ? "< 0.001" : `= ${p.toFixed(3)}`);

  function buildCohortLatexTable(analysis) {
    const rows = analysis.metrics.map((r) => {
      const s = r.stats;
      const statCol = analysis.n >= 2 ? `$p ${fmtPEq(s.pT)}$ / $d_z = ${fmt(s.dz, 2)}$` : "---";
      return `  ${r.latexLabel} & ${fmt(s.mPre, r.digits)} $\\pm$ ${fmt(s.sdPre, r.digits)} & ${fmt(s.mPost, r.digits)} $\\pm$ ${fmt(s.sdPost, r.digits)} & ${fmtSigned(s.mDiff, r.digits)} & ${statCol} \\\\`;
    });
    if (analysis.openStats.n >= 1) {
      const o = analysis.openStats;
      const statCol = o.n >= 2 ? `$p ${fmtPEq(o.pT)}$ / $d_z = ${fmt(o.dz, 2)}$` : "---";
      rows.push(`  Score réflexe question ouverte (/8) & ${fmt(o.mPre, 2)} $\\pm$ ${fmt(o.sdPre, 2)} & ${fmt(o.mPost, 2)} $\\pm$ ${fmt(o.sdPost, 2)} & ${fmtSigned(o.mDiff, 2)} & ${statCol} \\\\`);
    }
    return [
      "% Tableau généré directement depuis Déclic (sans Node.js)",
      "\\begin{center}",
      "\\small",
      "\\begin{tabular}{@{}lcccc@{}}",
      "  \\toprule",
      `  \\textbf{Indicateur ($N = ${analysis.n}$)} & \\textbf{Pré-test (M $\\pm$ ET)} & \\textbf{Post-test (M $\\pm$ ET)} & \\textbf{$\\Delta$ (Post $-$ Pré)} & \\textbf{$p$ / $d_z$} \\\\`,
      "  \\midrule",
      ...rows,
      "  \\bottomrule",
      "\\end{tabular}",
      "\\end{center}"
    ].join("\n");
  }

  function buildIndividualLatexDoc(record, scenarioTitle) {
    const pre = scoreQuiz(record.pre);
    const post = scoreQuiz(record.post);
    const preVer = record.order === "BA" ? "B" : "A";
    const postVer = record.order === "BA" ? "A" : "B";
    const dateStr = new Date().toISOString().slice(0, 10);
    return `% !TEX program = pdflatex
% Fiche individuelle de mesure d'impact Déclic (V1) — générée dans le navigateur
\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}
\\usepackage[margin=2cm]{geometry}
\\usepackage{booktabs}
\\usepackage{amsmath}
\\begin{document}

\\begin{center}
  {\\LARGE\\bfseries Déclic · Ministère de la Vérité}\\\\[0.3em]
  {\\large Fiche individuelle de mesure d'impact (V1)}
\\end{center}

\\noindent\\textbf{Code participant :} ${texEscape(record.id)} \\hfill
\\textbf{Public :} ${texEscape(record.audience)} \\hfill
\\textbf{Ordre :} ${texEscape(record.order)} (Pré : ${preVer}, Post : ${postVer}) \\hfill
\\textbf{Date :} ${dateStr}\\\\
\\textbf{Scénario joué :} ${texEscape(scenarioTitle || "Déclic")}

\\section*{1. Synthèse Pré-test vs Post-test}
\\begin{center}
\\begin{tabular}{@{}lccc@{}}
  \\toprule
  \\textbf{Indicateur} & \\textbf{Pré-test (Version ${preVer})} & \\textbf{Post-test (Version ${postVer})} & \\textbf{Évolution ($\\Delta$)} \\\\
  \\midrule
  Vrais jugés vrais (\\%) & ${fmt(pre.trueRate, 1)}\\,\\% (${pre.hits}/7) & ${fmt(post.trueRate, 1)}\\,\\% (${post.hits}/7) & ${fmtSigned(post.trueRate - pre.trueRate, 1)}\\,pts \\\\
  Faux jugés faux (\\%) & ${fmt(pre.fakeRate, 1)}\\,\\% (${pre.correctRejections}/5) & ${fmt(post.fakeRate, 1)}\\,\\% (${post.correctRejections}/5) & ${fmtSigned(post.fakeRate - pre.fakeRate, 1)}\\,pts \\\\
  Écart de notes (Vrai $-$ Faux) & ${fmt(pre.noteGap, 2)} & ${fmt(post.noteGap, 2)} & ${fmtSigned(post.noteGap - pre.noteGap, 2)} \\\\
  Discernement $d'$ (Hautus) & ${fmt(pre.dPrime, 2)} & ${fmt(post.dPrime, 2)} & ${fmtSigned(post.dPrime - pre.dPrime, 2)} \\\\
  Biais de méfiance $c$ & ${fmt(pre.biasC, 2)} & ${fmt(post.biasC, 2)} & ${fmtSigned(post.biasC - pre.biasC, 2)} \\\\
  AUC ROC (0,5 à 1,0) & ${fmt(pre.auc, 3)} & ${fmt(post.auc, 3)} & ${fmtSigned(post.auc - pre.auc, 3)} \\\\
  \\bottomrule
\\end{tabular}
\\end{center}

\\section*{2. Réponses à la question ouverte (réflexe WhatsApp)}
\\noindent\\textbf{Pré-test (${preVer}13) :} ${texEscape(record.openPreText || "(non renseigné)")}\\\\[0.5em]
\\noindent\\textbf{Post-test (${postVer}13) :} ${texEscape(record.openPostText || "(non renseigné)")}

\\section*{3. Notes brutes (échelle 1 à 6)}
\\noindent\\textbf{Pré-test (${preVer}1..${preVer}12) :} ${record.pre.join(", ")}\\\\
\\noindent\\textbf{Post-test (${postVer}1..${postVer}12) :} ${record.post.join(", ")}

\\end{document}
`;
  }

  function buildCohortLatexDoc(analysis) {
    const dateStr = new Date().toISOString().slice(0, 10);
    const eqLine = analysis.eqAB
      ? `Version A : $d' = ${fmt(analysis.eqAB.mx, 2)}$ ($n=${analysis.eqAB.nx}$) vs Version B : $d' = ${fmt(analysis.eqAB.my, 2)}$ ($n=${analysis.eqAB.ny}$), $\\Delta = ${fmtSigned(analysis.eqAB.diff, 2)}$, test de Welch $p ${fmtPEq(analysis.eqAB.p)}$.`
      : "Effectif insuffisant dans les deux ordres AB et BA pour tester l'équivalence (minimum 2 par groupe).";
    const raterLine = analysis.rater
      ? `Accord exact : ${fmt(analysis.rater.exactPct, 1)}\\,\\%, écart $\\le 1$ pt : ${fmt(analysis.rater.withinOnePct, 1)}\\,\\%, $\\kappa$ pondéré $= ${fmt(analysis.rater.kappaW, 2)}$ ($n=${analysis.rater.n}$ doubles codages).`
      : "Double codage non encore renseigné sur la question ouverte.";
    return `% !TEX program = pdflatex
% Rapport consolidé de mesure d'impact Déclic (V1) — généré dans le navigateur
\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}
\\usepackage[margin=2cm]{geometry}
\\usepackage{booktabs}
\\usepackage{amsmath}
\\begin{document}

\\begin{center}
  {\\LARGE\\bfseries Déclic · Ministère de la Vérité}\\\\[0.3em]
  {\\large Synthèse statistique de mesure d'impact — Pilote ($N = ${analysis.n}$)}\\\\[0.2em]
  {\\small Généré le ${dateStr} depuis l'outil web Déclic}
\\end{center}

\\section*{1. Résultats appariés Pré-test vs Post-test}
${buildCohortLatexTable(analysis)}

\\section*{2. Contrôles méthodologiques}
\\begin{itemize}
  \\item \\textbf{Équivalence A / B au pré-test :} ${eqLine}
  \\item \\textbf{Fiabilité inter-codeurs (question ouverte) :} ${raterLine}
\\end{itemize}

\\section*{3. Rappel des limites assumées (pilote V1)}
\\begin{itemize}
  \\item Petit échantillon ($N = ${analysis.n}$) : résultats à interpréter comme \\emph{premiers signaux}, non comme preuve définitive.
  \\item Absence de groupe témoin en V1 ; mesure de compétence déclarée en contexte de quiz ; érosion à évaluer à J+15 / J+60 (Quiz C).
\\end{itemize}

\\end{document}
`;
  }

  function downloadFile(filename, content, mimeType) {
    if (typeof document === "undefined" || typeof Blob === "undefined") return;
    const blob = new Blob([content], { type: mimeType || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ========================================================================
  // Stockage local (tablette partagée en atelier / PO sans serveur)
  // ========================================================================
  function loadSavedSessions() {
    try {
      if (typeof localStorage === "undefined") return [];
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveSession(record) {
    try {
      if (typeof localStorage === "undefined") return;
      const list = loadSavedSessions().filter((r) => r.id !== record.id);
      list.push(record);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function clearSavedSessions() {
    try {
      if (typeof localStorage !== "undefined") localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  // ========================================================================
  // Parcours utilisateur intégré dans index.html
  // ========================================================================
  function createEvalState() {
    const order = Math.random() < 0.5 ? "AB" : "BA";
    const num = Math.floor(1000 + Math.random() * 9000);
    return {
      active: true,
      id: `P-${num}`,
      audience: "adulte",
      order,
      pre: Array(12).fill(null),
      post: Array(12).fill(null),
      openPreText: "",
      openPostText: "",
      preDone: false,
      postDone: false,
      saved: false
    };
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderQuizHTML(evalState, stage) {
    const isPre = stage === "pre";
    const version = isPre ? (evalState.order === "BA" ? "B" : "A") : (evalState.order === "BA" ? "A" : "B");
    const quiz = QUIZZES[version];
    const answers = isPre ? evalState.pre : evalState.post;
    const openText = isPre ? evalState.openPreText : evalState.openPostText;
    const answered = answers.filter((v) => v != null).length;
    const ready = answered === 12;

    const metaBlock = isPre ? `
      <div class="eval-meta">
        <label>Code participant (anonyme)
          <input type="text" class="eval-input" data-eval-field="id" value="${escHtml(evalState.id)}" maxlength="24" placeholder="ex. P01">
        </label>
        <label>Public
          <select class="eval-input" data-eval-field="audience">
            <option value="lycee" ${evalState.audience === "lycee" ? "selected" : ""}>Lycée / Étudiant</option>
            <option value="adulte" ${evalState.audience === "adulte" ? "selected" : ""}>Adulte / Grand public</option>
            <option value="ehpad" ${evalState.audience === "ehpad" ? "selected" : ""}>EHPAD / Senior</option>
          </select>
        </label>
        <div class="eval-badge">Ordre tiré au sort : <b>${evalState.order}</b> (Quiz ${version} maintenant)</div>
      </div>` : `<p class="muted" style="margin:0 0 10px">Participant <b>${escHtml(evalState.id)}</b> · Ordre <b>${evalState.order}</b> · Post-test <b>${quiz.name}</b></p>`;

    return `
      <header class="masthead">
        <span class="eyebrow">Mesure d’impact · ${isPre ? "Étape 1/3 : Pré-test (avant la partie)" : "Étape 3/3 : Post-test (après la partie)"} · ${quiz.name}</span>
        <h1>${isPre ? "Petit quiz avant de jouer" : "Dernier quiz après la partie"}</h1>
        <p class="seal">Environ 3 à 5 minutes · Pas de piège : évaluez chaque message de 1 (certainement faux) à 6 (certainement vrai).</p>
      </header>
      <section class="panel">
        ${metaBlock}
        <div class="eval-legend">
          <span><b>1</b> Certainement faux</span>
          <span><b>2</b> Plutôt faux</span>
          <span><b>3</b> Peut-être faux</span>
          <span><b>4</b> Peut-être vrai</span>
          <span><b>5</b> Plutôt vrai</span>
          <span><b>6</b> Certainement vrai</span>
        </div>
        <p class="eval-progress">Progression : <b>${answered} / 12</b> messages évalués</p>
        <div class="eval-list">
          ${quiz.items.map((item, idx) => `
            <article class="eval-item ${answers[idx] != null ? "done" : ""}">
              <p class="eval-q"><span class="eval-code">${item.code}</span> ${escHtml(item.text)}</p>
              <div class="eval-scale" role="group" aria-label="Note pour ${item.code}">
                ${SCALE.map((sc) => `
                  <button type="button" class="eval-rate" data-act="eval-rate" data-stage="${stage}" data-i="${idx}" data-v="${sc.v}" aria-pressed="${answers[idx] === sc.v}" title="${sc.label}">
                    <b>${sc.short}</b><span>${sc.v === 1 ? "Faux" : sc.v === 6 ? "Vrai" : ""}</span>
                  </button>`).join("")}
              </div>
            </article>`).join("")}
        </div>
      </section>
      <section class="panel">
        <span class="eyebrow">Question ouverte (${quiz.openCode})</span>
        <h3>Vous recevez ce message sur WhatsApp de la part d’un proche :</h3>
        <blockquote class="eval-wa">${escHtml(quiz.openMessage)}</blockquote>
        <label class="eval-open-label">Que faites-vous en premier ? <span class="muted">(2 à 3 phrases, ou dicté à l’animateur)</span>
          <textarea class="eval-textarea" rows="3" data-eval-field="${isPre ? "openPreText" : "openPostText"}" placeholder="Décrivez votre tout premier réflexe…">${escHtml(openText)}</textarea>
        </label>
        <div class="row" style="margin-top:14px">
          <button type="button" class="btn" data-act="${isPre ? "eval-pre-done" : "eval-post-done"}" ${ready ? "" : "disabled"}>
            ${ready ? (isPre ? "Valider le pré-test et lancer la partie" : "Voir mon bilan et télécharger mes résultats") : `Répondez aux ${12 - answered} message${12 - answered > 1 ? "s" : ""} restant${12 - answered > 1 ? "s" : ""}`}
          </button>
          <button type="button" class="btn ghost" data-act="home">Annuler</button>
        </div>
      </section>`;
  }

  function renderDoneHTML(evalState, scenarioTitle) {
    const pre = scoreQuiz(evalState.pre);
    const post = scoreQuiz(evalState.post);
    const preVer = evalState.order === "BA" ? "B" : "A";
    const postVer = evalState.order === "BA" ? "A" : "B";
    const savedCount = loadSavedSessions().length;

    return `
      <header class="masthead">
        <span class="eyebrow">Mesure d’impact terminée · Participant ${escHtml(evalState.id)}</span>
        <h1>Votre bilan Déclic</h1>
        <p class="seal">Comparaison entre votre pré-test (Version ${preVer}) et votre post-test (Version ${postVer}) — hors sujet éoliennes.</p>
      </header>
      <section class="panel">
        <h3>Votre évolution pré-test → post-test</h3>
        <div class="tablewrap">
          <table>
            <thead><tr><th>Indicateur</th><th>Avant (${preVer})</th><th>Après (${postVer})</th><th>Évolution</th></tr></thead>
            <tbody>
              <tr><td><b>Vrais reconnus vrais</b> (sur 7)</td><td class="num">${fmt(pre.trueRate, 1)} % (${pre.hits}/7)</td><td class="num">${fmt(post.trueRate, 1)} % (${post.hits}/7)</td><td class="num">${fmtSigned(post.trueRate - pre.trueRate, 1)} pts</td></tr>
              <tr><td><b>Faux démasqués</b> (sur 5)</td><td class="num">${fmt(pre.fakeRate, 1)} % (${pre.correctRejections}/5)</td><td class="num">${fmt(post.fakeRate, 1)} % (${post.correctRejections}/5)</td><td class="num">${fmtSigned(post.fakeRate - pre.fakeRate, 1)} pts</td></tr>
              <tr><td><b>Écart de notes (Vrai − Faux)</b></td><td class="num">${fmt(pre.noteGap, 2)}</td><td class="num">${fmt(post.noteGap, 2)}</td><td class="num">${fmtSigned(post.noteGap - pre.noteGap, 2)}</td></tr>
              <tr><td><b>Indice de discernement d’</b></td><td class="num">${fmt(pre.dPrime, 2)}</td><td class="num">${fmt(post.dPrime, 2)}</td><td class="num">${fmtSigned(post.dPrime - pre.dPrime, 2)}</td></tr>
              <tr><td><b>Biais de méfiance c</b></td><td class="num">${fmt(pre.biasC, 2)}</td><td class="num">${fmt(post.biasC, 2)}</td><td class="num">${fmtSigned(post.biasC - pre.biasC, 2)}</td></tr>
              <tr><td><b>AUC ROC</b> (0,5 = hasard, 1,0 = parfait)</td><td class="num">${fmt(pre.auc, 3)}</td><td class="num">${fmt(post.auc, 3)}</td><td class="num">${fmtSigned(post.auc - pre.auc, 3)}</td></tr>
            </tbody>
          </table>
        </div>
        <p class="muted" style="margin-top:10px">Un bon progrès se voit surtout par une hausse du discernement <b>d’</b> et de l’<b>AUC</b> (mieux séparer vrai et faux sans devenir méfiant face aux vraies infos).</p>
      </section>
      <section class="panel">
        <h3>Votre réflexe WhatsApp (question ouverte)</h3>
        <p><b>Avant la partie (${preVer}13) :</b> ${escHtml(evalState.openPreText || "Non renseigné")}</p>
        <p><b>Après la partie (${postVer}13) :</b> ${escHtml(evalState.openPostText || "Non renseigné")}</p>
      </section>
      <section class="panel eval-download-box">
        <span class="eyebrow">Export · Zéro installation requise</span>
        <h3>Télécharger vos résultats</h3>
        <p class="lead">Téléchargez votre fiche pour l’envoyer à l’animateur / Product Owner (fichier CSV compatible Excel & tableau de bord PO) ou votre bilan complet prêt à compiler en LaTeX.</p>
        <div class="row">
          <button type="button" class="btn" data-act="eval-dl-csv">Télécharger ma fiche (.csv)</button>
          <button type="button" class="btn ghost" data-act="eval-dl-tex">Télécharger mon bilan LaTeX (.tex)</button>
          <a class="btn ghost" href="evaluation.html" style="text-decoration:none">Ouvrir l’espace PO / Animateur (${savedCount} fiche${savedCount > 1 ? "s" : ""} sur cet appareil)</a>
        </div>
        <div class="row" style="margin-top:14px">
          <button type="button" class="btn ghost" data-act="home">Retour à l’accueil</button>
        </div>
      </section>`;
  }

  // Jeu d'exemple intégré (16 participants) pour démo instantanée dans evaluation.html
  const SAMPLE_CSV = `participant_id,ordre,public,pre_1,pre_2,pre_3,pre_4,pre_5,pre_6,pre_7,pre_8,pre_9,pre_10,pre_11,pre_12,post_1,post_2,post_3,post_4,post_5,post_6,post_7,post_8,post_9,post_10,post_11,post_12,open_pre_c1,open_pre_c2,open_post_c1,open_post_c2
P01,AB,lycee,5,4,3,4,5,3,4,4,6,4,3,5,6,1,5,2,6,1,5,2,6,5,1,6,2,2,6,7
P02,BA,lycee,6,3,4,4,5,4,3,3,5,5,4,5,6,2,5,1,5,2,5,2,6,5,2,5,3,3,7,7
P03,AB,ehpad,5,5,2,5,4,4,3,4,5,3,4,4,5,2,4,2,5,2,4,2,6,4,2,5,1,2,5,5
P04,BA,ehpad,4,4,3,4,5,3,4,4,5,3,3,5,5,2,5,2,5,1,5,2,5,4,1,5,2,2,6,5
P05,AB,adulte,5,2,4,3,6,2,5,3,6,5,2,6,6,1,5,1,6,1,6,1,6,6,1,6,4,4,7,8
P06,BA,adulte,6,3,3,4,5,3,4,3,6,4,3,5,6,1,5,2,6,2,5,1,6,5,1,6,3,4,7,7
P07,AB,lycee,4,4,3,3,5,4,3,4,5,4,3,4,5,2,4,2,5,2,5,2,5,5,2,5,2,1,5,6
P08,BA,lycee,5,4,3,5,4,3,4,4,5,3,4,5,5,1,5,2,5,2,5,2,6,4,2,5,2,2,6,6
P09,AB,ehpad,5,4,2,4,5,4,3,5,5,3,3,4,5,2,4,3,5,2,4,2,5,4,2,5,1,1,4,5
P10,BA,ehpad,4,5,3,4,4,4,3,4,5,4,4,4,5,2,4,2,5,2,4,3,5,5,2,5,2,1,5,5
P11,AB,adulte,6,3,4,3,6,3,4,3,6,5,2,5,6,1,6,1,6,1,5,1,6,6,1,6,4,3,8,8
P12,BA,adulte,5,3,4,4,5,2,5,3,5,4,3,5,6,1,5,2,6,1,5,2,6,5,1,6,3,3,7,6
P13,AB,lycee,4,4,3,4,5,3,3,3,5,4,4,4,5,2,5,2,5,1,4,2,6,4,2,5,2,2,6,6
P14,BA,lycee,5,4,2,4,4,4,4,4,5,3,3,5,5,1,4,2,5,2,5,2,5,4,1,5,1,2,5,5
P15,AB,adulte,5,3,4,3,5,3,4,2,6,5,3,5,6,1,5,1,6,1,6,1,6,5,1,6,3,4,7,7
P16,BA,adulte,6,2,3,4,5,3,5,3,5,4,2,6,6,1,5,2,6,2,5,1,6,5,1,6,4,4,8,7`;

  global.DECLIC_EVAL = {
    QUIZZES,
    SCALE,
    TRUE_ITEMS,
    FAKE_ITEMS,
    SAMPLE_CSV,
    scoreQuiz,
    analyzeCohort,
    recordsToCSV,
    parseCSVText,
    buildCohortLatexTable,
    buildIndividualLatexDoc,
    buildCohortLatexDoc,
    downloadFile,
    loadSavedSessions,
    saveSession,
    clearSavedSessions,
    createEvalState,
    renderQuizHTML,
    renderDoneHTML,
    fmt,
    fmtSigned,
    fmtPEq
  };
})(typeof window !== "undefined" ? window : globalThis);
