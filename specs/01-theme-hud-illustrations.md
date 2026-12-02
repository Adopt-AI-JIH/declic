# Spec — Interface HUD sur tout le jeu et illustrations en style « dessin de presse »

- **Issue GitHub :** aucune (demande directe de Tristan, validée en conversation le 2 décembre 2026)
- **Statut :** `Validée`
- **Auteur(s) :** Tristan, avec Claude Code

## 1. Contexte et objectif

L’écran d’accueil a un style HUD « guerre de l’information » : bleu nuit, lignes cyan lumineuses, cadres à crochets. Le reste du jeu garde un style cartoon clair, ce qui casse la cohérence. On applique le style de l’accueil à tous les écrans, et on redessine les illustrations de contexte dans un style d’illustration éditoriale : aplats de couleurs, palette réduite (vert d’eau, corail, crème), traits fins, grain de papier, feuillages qui encadrent la scène.

## 2. Comportement attendu

- Tous les écrans (accueil, manche, choix de carte, délibération, vote, révélation, fin de partie) utilisent le fond bleu nuit quadrillé, les panneaux translucides à crochets cyan et les polices Orbitron / Rajdhani.
- Le bulletin d’ORACLE, le tableau des scores, les cartes, la délibération, le vote, la révélation et le tableau de fin sont lisibles en clair sur fond sombre.
- La fausse info révélée reste très visible (cadre rouge corail lumineux), une info vraie en vert.
- Les illustrations de contexte (toutes les scènes, y compris celles des Hautes-Brumes) passent en palette éditoriale : ciel vert d’eau, corail et saumon, verts profonds, crème. Traits fins, grain de papier léger, feuillages en premier plan sur les scènes d’extérieur. Le soleil n’a plus de visage.

## 3. Hors périmètre (ce qu’on ne fait PAS)

- Pas de changement des règles, du barème ou des scénarios.
- Pas de nouvelle image externe : tout reste dessiné en SVG dans la page (zéro dépendance).
- Les couleurs des pôles restent les mêmes (repères du joueur).

## 4. Fichiers probablement impactés

- `index.html` : bloc CSS « Écran de démarrage : interface HUD » étendu aux écrans de jeu, fonction `render()` (classe `hud` toujours active), fonction `sceneSVG()` (post-traitement éditorial des scènes).

## 5. Critères d’acceptation (testables dans la preview PR)

- [ ] L’accueil, une manche complète et l’écran de fin ont tous le style HUD.
- [ ] Les textes des cartes, du chat et du tableau de fin se lisent sans effort sur mobile et sur ordinateur.
- [ ] Les illustrations de chaque manche sont en palette éditoriale, avec grain et feuillages sur les scènes d’extérieur.
- [ ] `node scripts/validate.mjs` passe sans erreur.
- [ ] Aucun invariant de `specs/00-invariants.md` n’est cassé.
