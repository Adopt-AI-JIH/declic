# AGENTS.md — Règles de travail du projet Déclic

Ce fichier est la **source de vérité unique** pour tous les agents IA et contributeurs travaillant sur le dépôt `Adopt-AI-JIH/declic` (Claude, Mistral, ChatGPT/Codex, Gemini/Antigravity, Copilot, etc.).

## 1. Contexte du projet

- **Déclic · Ministère de la Vérité** est un serious game web contre la désinformation (AdoptAI 2026).
- **Site en production :** https://adopt-ai-jih.github.io/declic/
- **Architecture volontairement simple (zéro build, zéro dépendance) :**
  - `index.html` : moteur complet du jeu (HTML, CSS, JavaScript vanilla).
  - `js/illustrations.js` : illustrations de contexte en SVG (`sceneSVG`), selon `docs/direction-artistique.md`.
  - `assets/` : images statiques (fond carte et réseau `assets/fond-reseau.svg`, spec 03 ; images comics des manches `assets/scenes/<type>.webp`, spec 04).
  - `scenarios/*.js` : un fichier par scénario au format compact (enregistré via `window.DECLIC_SCENARIOS.push(...)` et déclaré par `<script src="scenarios/...">` dans `index.html`). 8 scénarios par module.
  - `js/generateur.js` : générateur du bouton « Scénario aléatoire » (affaires inédites assemblées à partir de trames, sans IA ni serveur).
  - `specs/` : invariants et spécifications fonctionnelles (méthode SDD).
  - `docs/` : documentation produit (`docs/fiche-synthese.md`) et guide d'équipe (`docs/guide-equipe.md`).
  - `scripts/validate.mjs` : harness de validation automatique (Node.js sans dépendance).

## 2. Règles Git absolues (non négociables)

1. **Ne JAMAIS pousser directement sur `main`.** Toute modification passe par une branche dédiée et une Pull Request (PR).
2. **Toujours partir à jour** : `git fetch origin && git checkout -b <type>/<nom-court> origin/main`.
   - Préfixes recommandés : `feat/...`, `fix/...`, `scenario/...`, `docs/...`, `chore/...`.
3. **Une PR = un seul objectif clair**, lié à une Issue GitHub (`Closes #<numéro>` dans la description de la PR).
4. **Messages de commit et descriptions de PR en français**, compréhensibles par les membres non-techniques de l'équipe (expliquer *quoi* et *comment tester dans le lien de preview*).
5. **Aucune copie du projet hors du dépôt** : toute la documentation vit dans `docs/` ou `specs/`.

## 3. Méthode SDD (Spec-Driven Development)

Avant d'écrire ou de modifier du code :

1. **Lire `specs/00-invariants.md`** pour connaître les règles produit, pédagogiques et techniques intouchables.
2. **Lire l'Issue GitHub** (et ses commentaires) à l'origine de la demande.
3. **Choisir le bon niveau de spec :**
   - **Nouvelle fonctionnalité, changement de mécanique de jeu ou refonte UI :** rédiger (ou mettre à jour) une courte fiche dans `specs/<numero>-<slug>.md` en partant de `specs/_template.md`, et **attendre la validation humaine** avant d'implémenter (sauf si l'Issue est déjà explicitement validée comme prête à coder).
   - **Correction de bug ciblée, faute de frappe, ajustement mineur ou nouveau scénario standard :** l'Issue GitHub fait office de spec, inutile de créer un fichier dans `specs/`.
4. **Rester strictement dans le périmètre de la spec/issue** : pas de refactorisation opportuniste ni d'ajout hors périmètre.

## 4. Règles techniques et hygiène du code

- **Zéro dépendance externe / zéro étape de build** : le jeu doit rester ouvrable directement dans un navigateur (`index.html`) et déployable tel quel sur GitHub Pages.
- **Chemins relatifs obligatoires** : ne jamais utiliser de chemin commençant par `/` (ex. écrire `scenarios/mon-scenario.js`, jamais `/scenarios/mon-scenario.js`) pour garantir le fonctionnement des previews PR dans `/declic/pr-preview/pr-<N>/`.
- **Pas de numéro de version à la main dans les liens** : au déploiement, `scripts/versionner-fichiers.sh` ajoute automatiquement `?v=<commit>` aux scripts de `js/` et `scenarios/` et aux images de `assets/` (pour éviter qu'un navigateur garde un ancien fichier en cache). Dans `index.html`, écrire simplement `<script src="js/mon-fichier.js"></script>`.
- **Modifications chirurgicales dans `index.html`** : `index.html` est un fichier central partagé par toute l'équipe. Ne jamais le réécrire intégralement ni reformater des sections non concernées par la tâche.
- **Scénarios (`scenarios/*.js`)** :
  - Respecter exactement le format décrit dans `specs/00-invariants.md` et `README.md`.
  - Tout nouveau fichier dans `scenarios/` doit être déclaré via `<script src="scenarios/<fichier>.js"></script>` dans `index.html`.
  - Respecter les 6 techniques autorisées (`emotion`, `urgence`, `autorite`, `consensus`, `polarisation`, `dilemme`) et les 6 pôles (`media`, `reseaux`, `entreprises`, `association`, `politique`, `etranger`).

## 5. Boucle de vérification obligatoire (Harness)

**Avant chaque commit final et avant d'ouvrir ou mettre à jour une PR**, exécuter impérativement :

```bash
node scripts/validate.mjs
```

Ce script vérifie automatiquement :
- qu'aucun chemin absolu racine (`/`) ne casse les previews GitHub Pages,
- la synchronisation entre `scenarios/*.js` et les balises `<script>` de `index.html`,
- l'absence d'erreur de syntaxe JS ou de `console.error` au chargement,
- le passage complet de `checkScenarios()` (0 erreur),
- l'unicité des identifiants de scénarios,
- la validité de toutes les scènes SVG (`sceneSVG`),
- le démarrage sans erreur de l'accueil et de chaque scénario (smoke tests).

**Ne jamais ouvrir une PR si `node scripts/validate.mjs` échoue.**

## 6. Préparation de la Pull Request pour la review humaine

Une fois la PR ouverte, GitHub Actions déploie automatiquement un **environnement de staging / preview** propre à la PR et poste le lien dans un commentaire.

Dans la description de la PR (voir `.github/PULL_REQUEST_TEMPLATE.md`), toujours renseigner en français simple :
- L'issue résolue (`Closes #...`).
- Un résumé court compréhensible par un non-développeur.
- Des étapes précises pour tester la modification sur le lien de preview.
- La confirmation que `node scripts/validate.mjs` est passé.
