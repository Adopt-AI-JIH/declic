# Spec — Le joueur est désinformateur à la première manche

- **Issue GitHub :** aucune (demande directe de Tristan, le 4 décembre 2026)
- **Statut :** `Validée`
- **Auteur(s) :** Tristan, avec Claude Code

## 1. Contexte et objectif

Aujourd'hui, le désinformateur de chaque manche est tiré au sort, et le joueur peut ne jamais l'être de la partie. Or fabriquer soi-même une fausse info est le cœur de l'apprentissage (principe d'inoculation : on reconnaît mieux les ficelles qu'on a tirées soi-même). En partie contre l'IA, le joueur commence donc toujours par ce rôle.

## 2. Comportement attendu

- **Manche 1 :** le pôle choisi par le joueur est toujours le désinformateur. Il voit le bandeau « Vous êtes désinformateur », sa main de 3 fausses infos et 2 vraies, et il ne vote pas.
- **Manches 2 à 5 :** le désinformateur est tiré au sort et reste secret parmi les 5 autres pôles. Chacun l'est au plus une fois, et l'un d'eux ne l'est pas de la partie. Le joueur n'est plus désinformateur après la manche 1.
- **Sans pôle choisi** (cas technique, par exemple les tests automatiques) : le tirage reste entièrement au hasard, comme avant.
- **Rappel des règles (FR / EN) :** il précise « Contre l'IA, vous êtes le désinformateur de la première manche. »

## 3. Hors périmètre (ce qu'on ne fait PAS)

- Pas de changement du barème, de la main du désinformateur ni des votes.
- Le jeu physique (`docs/fiche-synthese.md`) garde le tirage au sort à chaque manche.

## 4. Fichiers impactés

- `index.html` : `startGame()`, ordre des désinformateurs (`S.dorder`).
- `js/i18n.js` : rappel des règles (FR / EN).

## 5. Critères d'acceptation (testables dans la preview PR)

- [ ] Quel que soit le pôle choisi, la manche 1 affiche « Vous êtes désinformateur » avec 3 cartes « FAKE ! ».
- [ ] Aux manches 2 à 5, le joueur n'est jamais désinformateur, et le désinformateur change à chaque manche.
- [ ] La partie se joue jusqu'au bout, dans les 16 scénarios et le scénario aléatoire.
- [ ] `node scripts/validate.mjs` passe sans erreur.
- [ ] Aucun invariant de `specs/00-invariants.md` n'est cassé (un désinformateur secret par manche, 5 manches).
