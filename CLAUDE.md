# Règles de travail du projet Déclic

- Le dépôt GitHub `Adopt-AI-JIH/declic` est la seule source de vérité. Tout le travail (code, scénarios, documentation) se fait dans ce dépôt.
- Avant toute modification : `git pull` pour partir de la dernière version de l'équipe.
- Après chaque modification : commit avec un message clair en français, puis `git push` aussitôt. Aucun travail ne reste seulement en local.
- Pas de copie du projet hors du dépôt (pas d'artifact, de document ou de fichier à part) : la documentation vit dans `docs/`.
- Le jeu en ligne (https://adopt-ai-jih.github.io/declic/) se met à jour automatiquement après chaque push sur `main`. Vérifier la modification sur ce site.
- Le moteur tient dans `index.html` (HTML, CSS, JS sans dépendance). Les scénarios sont dans `scenarios/*.js` (format compact décrit dans le README) ; après toute modification, `checkScenarios()` dans la console doit renvoyer une liste vide.
