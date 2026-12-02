# Instructions Gemini / Antigravity — Projet Déclic

Lire et appliquer intégralement [`AGENTS.md`](AGENTS.md) ainsi que [`specs/00-invariants.md`](specs/00-invariants.md) avant toute action.

@AGENTS.md

## Rappel rapide des règles non négociables
1. **Jamais de push direct sur `main`** : travailler sur une branche dédiée et ouvrir une Pull Request (`Closes #<N>`).
2. **SDD d'abord** : vérifier l'Issue et `specs/00-invariants.md` ; rédiger une mini-spec dans `specs/` avant toute nouvelle feature majeure.
3. **Validation obligatoire** : exécuter `node scripts/validate.mjs` et obtenir `✅` avant tout commit final / PR.
4. **Review accessible aux non-techs** : rédiger la description de la PR en français clair avec les étapes pour tester dans le lien de preview GitHub Pages.
