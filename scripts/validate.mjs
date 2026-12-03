#!/usr/bin/env node
/**
 * Harness de validation du projet Déclic (zéro dépendance).
 * Exécuté par les agents IA avant toute PR et par la CI GitHub Actions.
 *
 * Vérifie :
 * 1. Présence et structure de index.html et scenarios/*.js
 * 2. Synchronisation exacte entre scenarios/*.js sur disque et <script src="..."> dans index.html
 * 2 bis. Tout script local est dans un dossier publié par GitHub Pages (scenarios/, assets/, css/, js/, img/)
 * 3. Absence d'erreur JS et de console.error au chargement
 * 4. Résultat vide de checkScenarios() sur tous les scénarios chargés
 * 5. Unicité des identifiants de scénarios
 * 6. Rendu SVG valide pour chaque scène (manches + fin)
 * 7. Smoke test : démarrage et rendu de l'écran d'accueil et d'une partie
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const INDEX_PATH = path.join(ROOT, "index.html");
const SCENARIOS_DIR = path.join(ROOT, "scenarios");

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

if (!fs.existsSync(INDEX_PATH)) {
  console.error("❌ Fichier index.html introuvable.");
  process.exit(1);
}

const html = fs.readFileSync(INDEX_PATH, "utf8");

// 0. Vérifier qu'aucun lien local ne commence par "/" (casserait les previews GitHub Pages en sous-dossier)
const rootRelativeRegex = /\b(?:src|href)\s*=\s*["'](\/[^/"'][^"']*)["']/gi;
let relMatch;
while ((relMatch = rootRelativeRegex.exec(html)) !== null) {
  fail(`Chemin absolu racine interdit dans index.html ("${relMatch[1]}") : utiliser un chemin relatif (ex. "scenarios/...") pour que les previews GitHub Pages fonctionnent.`);
}

// 1. Extraire tous les scripts (externes et inline) dans l'ordre du DOM
const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
const scripts = [];
let match;
while ((match = scriptRegex.exec(html)) !== null) {
  const attrs = match[1] || "";
  const body = match[2] || "";
  const srcMatch = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(attrs);
  scripts.push({ src: srcMatch ? srcMatch[1] : null, body });
}

if (scripts.length === 0) {
  fail("Aucune balise <script> trouvée dans index.html.");
}

// 1 bis. Chaque script local doit être dans un dossier publié par .github/workflows/pages.yml
// (index.html, scenarios/, assets/, css/, js/, img/). Sinon il renvoie 404 en preview et en production,
// alors qu'il marche en local.
const PUBLISHED_DIRS = ["scenarios/", "assets/", "css/", "js/", "img/"];
for (const s of scripts) {
  if (!s.src || /^https?:\/\//i.test(s.src)) continue;
  const rel = s.src.replace(/^\.\//, "").split(/[?#]/)[0];
  if (!PUBLISHED_DIRS.some((dir) => rel.startsWith(dir))) {
    fail(`Le script "${s.src}" n'est pas dans un dossier publié par GitHub Pages (${PUBLISHED_DIRS.join(", ")}) : il ne sera pas déployé. Déplacez-le, par exemple dans js/.`);
  }
}

// 2. Vérifier la synchronisation des fichiers scenarios/*.js
const diskScenarios = fs.existsSync(SCENARIOS_DIR)
  ? fs.readdirSync(SCENARIOS_DIR).filter((f) => f.endsWith(".js")).sort()
  : [];

const htmlScenarioSrcs = scripts
  .map((s) => s.src)
  .filter((src) => src && src.startsWith("scenarios/"));

const htmlScenarioFiles = htmlScenarioSrcs.map((src) => src.replace(/^scenarios\//, ""));

for (const file of diskScenarios) {
  if (!htmlScenarioFiles.includes(file)) {
    fail(`Le fichier scenarios/${file} existe sur disque mais n'est pas chargé dans index.html (<script src="scenarios/${file}"></script>).`);
  }
}

for (const src of htmlScenarioSrcs) {
  const fullPath = path.join(ROOT, src);
  if (!fs.existsSync(fullPath)) {
    fail(`index.html référence "${src}" mais ce fichier n'existe pas sur disque.`);
  }
}

const seenSrcs = new Set();
for (const src of htmlScenarioSrcs) {
  if (seenSrcs.has(src)) {
    fail(`index.html charge deux fois "${src}".`);
  }
  seenSrcs.add(src);
}

// 3. Exécuter index.html + scénarios dans une sandbox VM isolée
const runtimeConsoleErrors = [];
const mockAppEl = {
  innerHTML: "",
  addEventListener() {},
  querySelector() { return null; },
  querySelectorAll() { return []; },
};
const mockBodyClasses = new Set();

const sandbox = {
  console: {
    log() {},
    info() {},
    warn(...args) { warn(`console.warn: ${args.join(" ")}`); },
    error(...args) { runtimeConsoleErrors.push(args.join(" ")); },
  },
  document: {
    body: {
      classList: {
        toggle(cls, force) {
          if (force === undefined) {
            if (mockBodyClasses.has(cls)) mockBodyClasses.delete(cls);
            else mockBodyClasses.add(cls);
          } else if (force) {
            mockBodyClasses.add(cls);
          } else {
            mockBodyClasses.delete(cls);
          }
        },
        add(cls) { mockBodyClasses.add(cls); },
        remove(cls) { mockBodyClasses.delete(cls); },
      },
    },
    getElementById(id) {
      if (id === "app") return mockAppEl;
      return { textContent: "", innerHTML: "", scrollTop: 0, scrollHeight: 0 };
    },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {},
  },
  setInterval() { return 0; },
  clearInterval() {},
  setTimeout() { return 0; },
  clearTimeout() {},
  Date,
  Math,
  Array,
  Object,
  String,
  Number,
  Boolean,
  JSON,
  Set,
  Map,
  RegExp,
  Error,
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.window.scrollTo = () => {};

const context = vm.createContext(sandbox);

for (let idx = 0; idx < scripts.length; idx++) {
  const s = scripts[idx];
  if (s.src) {
    if (/^https?:\/\//i.test(s.src)) {
      fail(`Script externe interdit par l'invariant zéro-dépendance : ${s.src}`);
      continue;
    }
    const filePath = path.join(ROOT, s.src);
    if (!fs.existsSync(filePath)) continue; // déjà signalé
    const code = fs.readFileSync(filePath, "utf8");
    try {
      vm.runInContext(code, context, { filename: s.src });
    } catch (err) {
      fail(`Erreur JS dans ${s.src} : ${err.message}`);
    }
  } else if (s.body.trim()) {
    try {
      vm.runInContext(s.body, context, { filename: `index.html#script-${idx + 1}` });
    } catch (err) {
      fail(`Erreur JS dans index.html (bloc <script> #${idx + 1}) : ${err.message}`);
    }
  }
}

for (const errMsg of runtimeConsoleErrors) {
  fail(`console.error au chargement : ${errMsg}`);
}

// 4. Exécuter checkScenarios() et inspecter SCENARIOS
let scenariosCount = 0;
if (errors.length === 0) {
  try {
    const checkResult = vm.runInContext(
      `(() => {
        if (typeof checkScenarios !== "function") {
          return { fatal: "Fonction checkScenarios() introuvable dans index.html." };
        }
        if (!Array.isArray(SCENARIOS)) {
          return { fatal: "Tableau SCENARIOS introuvable dans index.html." };
        }
        const problems = checkScenarios();
        const ids = SCENARIOS.map(s => s.id);
        const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
        const badScenes = [];
        if (typeof sceneSVG === "function") {
          for (const sc of SCENARIOS) {
            for (let i = 0; i < sc.rounds.length; i++) {
              const svg = sceneSVG(sc.rounds[i].scene);
              if (!svg || !svg.includes("<svg")) {
                badScenes.push(sc.id + " manche " + (i + 1) + " : scène invalide (" + sc.rounds[i].scene + ")");
              }
            }
            if (sc.end) {
              const endSvg = sceneSVG(sc.end);
              if (!endSvg || !endSvg.includes("<svg")) {
                badScenes.push(sc.id + " fin : scène invalide (" + sc.end + ")");
              }
            }
          }
        }
        // Smoke test : vérifier que l'accueil est rendu et qu'une partie démarre sur chaque scénario
        const homeRendered = Boolean(document.getElementById("app").innerHTML.trim());
        const bootErrors = [];
        if (typeof useScenario === "function" && typeof startGame === "function" && typeof render === "function") {
          for (const sc of SCENARIOS) {
            try {
              useScenario(sc.id);
              S.module = sc.module;
              S.choice = sc.id;
              startGame();
              render();
              if (!document.getElementById("app").innerHTML.trim()) {
                bootErrors.push(sc.id + " : rendu vide après startGame()");
              }
            } catch (e) {
              bootErrors.push(sc.id + " : " + e.message);
            }
          }
        }
        // Bouton « Scénario aléatoire » : chaque module doit produire des affaires valides et jouables
        const genProblems = [];
        if (typeof window.DECLIC_GENERATE === "function" && typeof findScenario === "function") {
          for (const m of MODULES) {
            for (let k = 0; k < 25; k++) {
              const id = "gen-" + m.id + "-test" + k;
              try {
                const sc = findScenario(id);
                if (!sc) { genProblems.push(id + " : scénario non généré"); continue; }
                for (const p of checkScenarios([sc])) genProblems.push(p);
                if (/undefined|NaN|\\{\\w+\\}/.test(JSON.stringify(sc))) {
                  genProblems.push(id + " : texte incomplet (undefined, NaN ou {balise} restante)");
                }
                S.module = m.id;
                S.choice = id;
                startGame();
                render();
              } catch (e) {
                genProblems.push(id + " : " + e.message);
              }
            }
          }
        }
        return {
          count: SCENARIOS.length,
          genProblems,
          problems,
          dupes,
          badScenes,
          homeRendered,
          bootErrors,
        };
      })()`,
      context
    );

    if (checkResult.fatal) {
      fail(checkResult.fatal);
    } else {
      scenariosCount = checkResult.count;
      const expectedCount = diskScenarios.length; // tous les scénarios vivent dans scenarios/*.js (spec 02)
      if (scenariosCount !== expectedCount) {
        fail(`Nombre de scénarios chargés (${scenariosCount}) différent du nombre de fichiers scenarios/*.js (${expectedCount}).`);
      }
      for (const g of checkResult.genProblems) {
        fail(`Scénario aléatoire — ${g}`);
      }
      for (const p of checkResult.problems) {
        fail(`checkScenarios() : ${p}`);
      }
      for (const d of checkResult.dupes) {
        fail(`Identifiant de scénario dupliqué : "${d}"`);
      }
      for (const bs of checkResult.badScenes) {
        fail(`Illustration de scène invalide — ${bs}`);
      }
      if (!checkResult.homeRendered) {
        fail("L'écran d'accueil (#app) est vide après boot().");
      }
      for (const be of checkResult.bootErrors) {
        fail(`Smoke test échoué — ${be}`);
      }
    }
  } catch (err) {
    fail(`Erreur lors des vérifications runtime : ${err.message}`);
  }
}

// 5. Affichage du rapport
console.log("────────────────────────────────────────");
console.log("  Validation Déclic (Harness SDD)");
console.log("────────────────────────────────────────");
console.log(`• Fichiers scenarios/*.js : ${diskScenarios.length}`);
console.log(`• Scénarios chargés       : ${scenariosCount}`);

if (warnings.length > 0) {
  console.log(`\n⚠️  Avertissements (${warnings.length}) :`);
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`\n❌ ÉCHEC (${errors.length} erreur${errors.length > 1 ? "s" : ""}) :`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("\n✅ Tous les contrôles sont passés (checkScenarios = [], scènes SVG OK, smoke tests OK).");
