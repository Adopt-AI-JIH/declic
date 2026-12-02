# Règles de travail du projet Déclic

- Le dépôt GitHub `OveurLaMenace/declic` est la seule source de vérité. Tout le travail (code, scénarios, documentation) se fait dans ce dépôt.
- Avant toute modification : `git pull` pour partir de la dernière version de l'équipe.
- Après chaque modification : commit avec un message clair en français, puis `git push` aussitôt. Aucun travail ne reste seulement en local.
- Pas de copie du projet hors du dépôt (pas d'artifact, de document ou de fichier à part) : la documentation vit dans `docs/`.
- Le jeu en ligne (https://oveurlamenace.github.io/declic/) se met à jour automatiquement après chaque push sur `main`. Vérifier la modification sur ce site.
- Tout le jeu tient dans `index.html` (HTML, CSS, JS sans dépendance). Les données des scénarios sont dans `SCENARIO`, `MORE_FAKES` et `MODULES`.
