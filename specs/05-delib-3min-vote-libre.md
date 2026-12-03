# Spec — Délibération de 3 minutes, vote libre contre l'IA

- **Issue GitHub :** aucune (demande directe de Tristan, validée en conversation le 3 décembre 2026)
- **Statut :** `Validée`
- **Auteur(s) :** Tristan, avec Claude Code

## 1. Contexte et objectif

La délibération dure 30 secondes : c'était un réglage de test. Le joueur doit aussi attendre la fin du temps pour voter, alors qu'en partie contre l'IA il est le seul humain : attendre ne sert à rien une fois qu'il a choisi. On passe à la vraie durée, et c'est le vote du joueur qui fait avancer la partie.

## 2. Comportement attendu

- **Durée de délibération :** 3 minutes (`DELIB_SECONDS = 180`).
- **Vote libre :** en partie contre l'IA, le bouton « Valider mon vote » s'active dès que le vote du joueur est complet, sans attendre la fin du minuteur :
  - soit une carte, 1 ou 2 techniques et un pôle ;
  - soit « Toutes les infos sont vraies ».
- **Le vote du joueur clôt la manche :** au clic, les votes des bots (déjà décidés) et celui du joueur sont comptés, et la révélation s'affiche tout de suite. Le minuteur s'arrête.
- **Si les 3 minutes passent sans vote :** le minuteur affiche « Temps écoulé ». La manche attend le vote du joueur, comme aujourd'hui.
- **Messages des bots :** ils arrivent pendant la première minute (et non étalés sur les 3), pour que le joueur ait le débat sous les yeux avant de voter.
- **Joueur désinformateur :** inchangé. Il ne vote pas, et la manche se résout après le court temps de réflexion des bots (`BOT_THINK_SECONDS`).
- **Textes :** l'indication « Le vote s'ouvre à la fin de la délibération » est remplacée par « Votez quand vous êtes prêt : votre vote clôt la délibération. » (FR / EN). Le rappel des règles annonce 3 minutes.

## 3. Hors périmètre (ce qu'on ne fait PAS)

- Pas de changement du barème, du calcul des votes ni du comportement des bots.
- Le jeu physique (`docs/fiche-synthese.md`) garde sa règle : en groupe, le vote s'ouvre à la fin des 3 minutes.

## 4. Fichiers impactés

- `index.html` : `DELIB_SECONDS`, condition d'activation du bouton de vote, indication sous le bouton, étalement des messages des bots.
- `js/i18n.js` : `hintWait` et `rulesItems` (FR / EN).
- `README.md` : réglage `DELIB_SECONDS`.

## 5. Critères d'acceptation (testables dans la preview PR)

- [ ] Le minuteur de la Table de flux démarre à 3:00.
- [ ] Dès qu'une carte, une technique et un pôle sont choisis (ou « Toutes vraies »), « Valider mon vote » s'active, même s'il reste du temps.
- [ ] Le clic affiche directement la révélation de la manche.
- [ ] Les messages des bots apparaissent pendant la première minute.
- [ ] En désinformateur, la manche se résout seule après quelques secondes.
- [ ] `node scripts/validate.mjs` passe sans erreur.
- [ ] Aucun invariant de `specs/00-invariants.md` n'est cassé.
