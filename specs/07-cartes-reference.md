# Spec — Cartes de référence

- **Issue GitHub :** `#35`
- **Statut :** `Brouillon` (à valider par l'équipe via la PR)
- **Auteur(s) :** Mehdi (avec Claude)

## 1. Contexte et objectif

Il manque au jeu des repères pour vérifier. Les cartes de référence donnent des faits vérifiés qui aident à comprendre ce qui peut être vrai ou faux. Elles apprennent un réflexe : aller chercher une source fiable avant de croire une info. Leur choix ajoute une part de stratégie et de chance.

## 2. Comportement attendu

- Chaque scénario a **5 cartes de référence** : un titre et un fait vérifié.
- **Rien n'est faux** sur ces cartes. Certaines aident à démasquer des fausses infos du scénario, d'autres sont vraies mais inutiles (« Horaires de la piscine »).
- Les cartes sont face cachée : on ne voit que leur titre. Sur **toute la partie**, on peut en retourner **3 au plus**, à n'importe quel moment de l'annonce ou de la Table de flux. Une carte retournée reste visible jusqu'à la fin.
- Le panneau « Cartes de référence » affiche le nombre de cartes qu'il reste à retourner.
- Dans le jeu physique : 5 cartes posées face cachée au centre, la table en retourne 3 au plus pendant la partie.
- Les bots n'utilisent pas les cartes de référence.

## 3. Hors périmètre

- Pas de changement du barème.
- Les scénarios aléatoires (`js/generateur.js`) n'ont pas encore de cartes de référence : le panneau ne s'affiche pas pour eux.

## 4. Fichiers impactés

- `index.html` (normalizeScenario, checkScenarios, état de partie, panneau `refsHTML`, styles)
- `js/i18n.js` (textes FR/EN), `scenarios/*.js` (champ `refs`), `README.md`, `specs/00-invariants.md`

## 5. Critères d'acceptation (testables dans la preview PR)

- [ ] Le panneau « Cartes de référence » apparaît sous l'annonce et sur la Table de flux, avec 5 titres.
- [ ] On peut retourner 3 cartes au plus sur toute la partie ; elles restent visibles aux manches suivantes.
- [ ] `node scripts/validate.mjs` passe sans erreur (5 cartes par scénario si le champ est présent).
