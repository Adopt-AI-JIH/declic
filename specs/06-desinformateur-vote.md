# Spec — Le désinformateur vote aussi

- **Issue GitHub :** `#31`
- **Statut :** `Brouillon` (à valider par l'équipe via la PR)
- **Auteur(s) :** Mehdi (avec Claude)

## 1. Contexte et objectif

Dans le jeu physique, le désinformateur est assis à la table : il débat et vote comme les autres, en essayant d'orienter le groupe pour que sa carte passe. Pour gagner, il faut à la fois bien démasquer quand on enquête et bien manipuler quand c'est son tour. La version web disait l'inverse (« le désinformateur ne vote pas »).

## 2. Comportement attendu

- Le désinformateur (joueur ou bot) vote à chaque manche, avec le même formulaire que les autres. Il ne peut pas voter pour sa propre carte.
- Quand le joueur est désinformateur, il a les mêmes 3 minutes de délibération et voit le chat (avant : résolution automatique après 5 s).
- Son vote compte dans la majorité nécessaire pour démasquer une carte : il peut donc détourner les soupçons vers une carte innocente.
- **Barème proposé (à valider) :** le vote du désinformateur ne lui fait ni gagner ni perdre de Confiance. Sinon il perdrait presque toujours 2 points (accuser une vraie info ou dire « toutes vraies » alors que sa fausse info est sur la table), ce qui pénaliserait le fait d'être désinformateur.
- Règles mises à jour : écran de jeu (FR/EN), `README.md`, `docs/fiche-synthese.md`.

## 3. Hors périmètre

- Pas de changement du barème des autres joueurs.
- Pas de changement du nombre de manches ni de pôles.
- Cette spec remplace la ligne « Joueur désinformateur : inchangé » de la spec 05.

## 4. Fichiers impactés

- `index.html` (confirmPick, resolveRound, écran Table de flux, minuteur)
- `js/i18n.js`, `README.md`, `docs/fiche-synthese.md`

## 5. Critères d'acceptation (testables dans la preview PR)

- [ ] Quand je suis désinformateur, je peux voter (sauf pour ma carte) et je vois le chat pendant 3 minutes.
- [ ] Dans le tableau des votes à la révélation, le désinformateur a une ligne de vote.
- [ ] Les règles affichées disent que le désinformateur vote.
- [ ] `node scripts/validate.mjs` passe sans erreur
