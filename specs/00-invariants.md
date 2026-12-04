# Invariants du projet Déclic

Ce document liste les règles **produit, pédagogiques et techniques** qui ne doivent jamais être cassées involontairement. Toute modification de l'un de ces invariants exige une validation explicite dans une spec (`specs/`) et une Issue dédiée.

## 1. Objectif pédagogique

- **Public cible** : tous les âges, du lycée à l'EHPAD (lisibilité, vocabulaire accessible, pas de jargon inutile).
- **Réflexe enseigné** : face à toute information, se poser 2 questions :
  1. *Suis-je manipulé ?* (repérer les techniques)
  2. *Si oui, pourquoi ?* (identifier quel pôle a intérêt à mentir)
- **Univers** : République de Frankia, IA d'État ORACLE.

## 2. Mécaniques de jeu immuables (sauf spec dédiée)

- **6 pôles d'influence** (identifiants fixes dans le code, voir `specs/02-poles-scenarios-generateur.md`) :
  - `media` (Média)
  - `reseaux` (Réseaux sociaux)
  - `entreprises` (Entreprises)
  - `association` (Association)
  - `politique` (Politique)
  - `etranger` (Puissance étrangère)
- **6 techniques de manipulation** (identifiants fixes dans `TECHS`) :
  - `emotion`, `urgence`, `autorite`, `consensus`, `polarisation`, `dilemme`
- **2 modules** (identifiants fixes dans `MODULES`) :
  - `democratie` (Démocratie nationale)
  - `souverainete` (Souveraineté nationale)
- **5 manches par scénario**, un désinformateur secret par manche.
- **Scores** : chaque pôle démarre à `10` Confiance et `0` Intérêt. Un pôle à `0` Confiance est discrédité.

## 3. Format d'un scénario (`scenarios/*.js`)

Chaque fichier dans `scenarios/` doit :
1. Appeler `window.DECLIC_SCENARIOS.push({ ... })`.
2. Être déclaré dans `index.html` via `<script src="scenarios/<nom>.js"></script>`.
3. Avoir un `id` unique, un `module` et un `theme` présents dans `MODULES`.
4. Définir les 6 `actors` et 6 `interests` (un par pôle), et un court descriptif `resume` affiché sur le bouton du scénario.
5. Contenir exactement **5 manches** (`rounds`), chacune avec :
   - `title`, `scene` (valide dans `sceneSVG`), `headline`, `brief` (au moins 2 paragraphes, idéalement 3).
   - `fakes` : pour chacun des 6 pôles, exactement **3 fausses infos** classées de la plus crédible à la moins crédible : `[texte, source, "techniques", pourquoi]`.
   - `trues` : exactement **9 vraies infos** : `[niveau ("b"|"s"|"i"), texte, source]`.
6. Avoir 5 cartes de référence `refs` : `[titre, fait vérifié]` (spec 07). Toutes vraies ; certaines utiles, d’autres non. Optionnel pour les scénarios aléatoires.
7. Passer `node scripts/validate.mjs` (qui exécute `checkScenarios()` et vérifie le rendu SVG + démarrage de partie).

## 4. Contraintes techniques

- **Zéro build, zéro dépendance runtime** : HTML/CSS/JS vanilla directement ouvrable dans un navigateur.
- **Compatibilité sous-dossier GitHub Pages** : tous les chemins vers des ressources locales doivent être **relatifs** (jamais `/...`) afin de fonctionner aussi bien en prod (`/declic/`) qu'en preview (`/declic/pr-preview/pr-<N>/`).
- **Pas de fuite de secrets / données** : dépôt public, tout est statique côté client.
