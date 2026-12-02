# Instructions GitHub Copilot — Projet Déclic

Lire et suivre intégralement le fichier `AGENTS.md` à la racine du dépôt ainsi que `specs/00-invariants.md`.

Règles non négociables :
- Ne jamais committer ni pousser directement sur `main` : toujours créer une branche et une Pull Request liée à une Issue (`Closes #<N>`).
- Ne pas introduire de dépendances externes ni d'étape de build.
- Toujours utiliser des chemins relatifs (`scenarios/...`, jamais `/scenarios/...`).
- Exécuter `node scripts/validate.mjs` avant toute PR et s'assurer que tous les contrôles passent.
- Rédiger les commits et descriptions de PR en français clair pour des relecteurs non-techniques.
