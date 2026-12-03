# Spec — Nouveaux pôles, 8 scénarios par module, scénario aléatoire

- **Issue GitHub :** aucune (demande directe de Tristan, validée en conversation le 3 décembre 2026)
- **Statut :** `Validée`
- **Auteur(s) :** Tristan, avec Claude Code

## 1. Contexte et objectif

Trois changements de fond demandés par Tristan :

1. **Le jeu passe à 6 pôles** : Média, Réseaux sociaux, Entreprises, Association, Politique, Puissance étrangère. Le pôle « Journaux » devient « Média », et le pôle « Association » est nouveau.
2. **Chaque module propose 8 scénarios prédéfinis.** Le joueur les voit sous forme de 8 boutons, chacun avec son titre et un court descriptif, et choisit celui qu'il veut jouer.
3. **Un bouton « Scénario aléatoire »** crée un scénario inédit à chaque clic.

## 2. Comportement attendu

### Pôles

| Identifiant | Nom affiché | Rôle générique | Remplace |
| --- | --- | --- | --- |
| `media` | Média | Presse, radio, télé et sites d'info | `journaux` (Journaux) |
| `reseaux` | Réseaux sociaux | Influenceurs et comptes viraux | — |
| `entreprises` | Entreprises | Industriels et lobbies | — |
| `association` | Association | ONG, collectifs, associations de citoyens | — (nouveau) |
| `politique` | Politique | Élus, partis et candidats | — |
| `etranger` | Puissance étrangère | Un État étranger et ses relais | — |

- Dans chaque scénario, l'Association est un acteur concret : collectif de riverains, association écologiste, parents d'élèves, association de patients, etc. Elle défend une cause, et ses fausses infos exagèrent pour servir cette cause. Le jeu montre ainsi que même un acteur « bien intentionné » peut manipuler.
- **Conséquences de 6 pôles sur 5 manches :** le désinformateur reste tiré au sort et secret à chaque manche, mais un pôle ne le sera pas de la partie. Le tableau des scores passe à 6 colonnes (3 sur tablette, 2 sur téléphone). Le désinformateur joué par un bot ne « bluffe » avec une vraie info que s'il en reste assez pour les autres bots.

### Choix du scénario

1. Le joueur choisit un module.
2. Le jeu affiche les 8 scénarios du module : un bouton par scénario, avec le titre, la thématique et un court descriptif d'une phrase.
3. Un 9ᵉ bouton, « Scénario aléatoire », génère un scénario inédit pour ce module.
4. Le joueur choisit son pôle, puis lance la partie.

### Scénario aléatoire

- Généré **dans le jeu**, sans serveur ni IA externe : zéro dépendance, gratuit, utilisable hors ligne.
- Le générateur assemble une affaire fictive à partir de banques d'éléments :
  - trames de 5 manches selon le module (grand projet, soupçon sur un élu, fermeture d'un service, fait divers, crise avec un voisin, rachat stratégique, incident numérique, réforme d'Europa) ;
  - noms de lieux, de personnes et d'organisations fictifs ;
  - chiffres cohérents d'une manche à l'autre ;
  - fausses infos rédigées pour chaque pôle selon sa posture (minimiser, dramatiser, accuser), avec leurs techniques et leur explication ;
  - vraies infos banales, surprenantes et invraisemblables.
- Chaque scénario généré respecte le même format que les scénarios écrits et passe `checkScenarios()`.
- Un scénario généré est reproductible : il est identifié par une graine, ce qui permet de reprendre la partie après un rechargement.

## 3. Hors périmètre (ce qu'on ne fait PAS)

- Pas de changement du barème, du nombre de manches ni des 6 techniques.
- Pas d'appel à une IA ou à un serveur externe.
- Pas de nouvelle illustration : les scénarios utilisent les scènes existantes.

## 4. Fichiers impactés

- `index.html` : pôles, couleurs et icônes, écran de choix du scénario, branchement du générateur, conversion du scénario des Hautes-Brumes en fichier.
- `scenarios/*.js` : pôles `media`, `association` et `etranger` dans les 11 scénarios existants, 5 nouveaux scénarios (8 par module), champ `resume` (descriptif court).
- `js/generateur.js` (nouveau) : générateur de scénarios aléatoires.
- `specs/00-invariants.md`, `README.md`, `AGENTS.md`, `docs/fiche-synthese.md` : nouveaux pôles et nouveaux fichiers.

## 5. Critères d'acceptation (testables dans la preview PR)

- [ ] Les 6 pôles affichés sont Média, Réseaux sociaux, Entreprises, Association, Politique, Puissance étrangère, partout dans le jeu.
- [ ] Chaque module affiche 8 boutons de scénario avec titre et descriptif, plus le bouton « Scénario aléatoire ».
- [ ] Chacun des 16 scénarios se joue jusqu'à la fin sans erreur.
- [ ] Le bouton « Scénario aléatoire » produit à chaque clic une affaire différente, jouable jusqu'à la fin.
- [ ] `node scripts/validate.mjs` passe sans erreur.
- [ ] `specs/00-invariants.md` est mis à jour avec les nouveaux identifiants de pôles.
