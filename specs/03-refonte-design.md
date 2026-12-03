# Spec — Refonte du design : page d'accueil et choix du module

- **Issue GitHub :** aucune (demande directe de Tristan avec deux maquettes, le 3 décembre 2026)
- **Statut :** `Validée`
- **Auteur(s) :** Tristan, avec Claude Code

## 1. Contexte et objectif

L'équipe a dessiné le nouveau design du jeu : une page d'accueil avec une barre blanche en haut, et un écran de choix du module. Ce design remplace l'interface HUD de la spec 01 (cyan lumineux, cadres à crochets) : plus sobre, plus lisible, il convient mieux à un public large, du lycée à l'EHPAD. On l'applique à tout le jeu pour garder un seul style.

## 2. Comportement attendu

### Charte commune

- Fond bleu nuit `#0f172a`, avec en filigrane une carte et un réseau de points reliés (`assets/fond-reseau.svg`).
- Logo « Déclic » en Playfair Display, avec un petit interrupteur à pastille orange à la place du point.
- Texte en Urbanist, blanc sur fond sombre.
- Cartes et boutons en dégradé, du gris ardoise `#595f6d` au bleu `#0f3d56`, aux coins arrondis.
- Couleur d'accent : orange `#f59e0b`. Elle sert aux interrupteurs, à la sélection et au bouton principal.
- Interrupteurs : une pilule blanche dont la pastille orange glisse à droite quand l'option est choisie.

### Page d'accueil (maquette 1)

- **Barre blanche en haut, sur toute la largeur :**
  - le logo et la phrase « Êtes-vous prêt à déjouer la désinformation ? » ;
  - deux drapeaux ronds FR et EN, qui changent la langue (sélecteur existant de la PR #20) ;
  - le menu « Accueil | Comment jouer | Nous connaître | Connexion ».
- **Menu :** « Accueil » ramène à cette page. Les trois autres pages n'ont pas encore de contenu ; un clic affiche « bientôt disponible ».
- **À gauche, un panneau :** le texte d'accueil (« Bienvenue en République de Frankia… »).
- **À droite, deux cartes :**
  - « JEU VIRTUEL » : un clic, sur la carte ou sur son interrupteur, ouvre le choix du module ;
  - « JEU PHYSIQUE » : un clic ouvre la page du kit à imprimer.

### Choix du module (maquette 2)

- **En-tête :** le logo blanc et la mention « VERSION VIRTUELLE » à gauche, une icône maison à droite pour revenir à l'accueil.
- **Deux cartes :** « Module Démocratie nationale » et « Module Souveraineté nationale ». Chacune porte une description, une phrase d'appel en gras et un interrupteur. Un seul module peut être choisi à la fois.
- **Deux boutons :**
  - « PARTIE PUBLIQUE » : les parties en ligne entre joueurs n'existent pas encore ; un clic affiche « bientôt disponible » ;
  - « JOUER CONTRE L'IA » : il mène au choix du scénario. Si aucun module n'est choisi, un message le demande.

### Écrans suivants (sans maquette, même charte)

- **Choix du scénario :** les 8 affaires du module plus « Scénario aléatoire » (spec 02). Un clic sur une affaire mène au choix du pôle.
- **Choix du pôle :**
  - les 6 pôles en cartes ;
  - un rappel du scénario choisi ;
  - le bouton « LANCER LA PARTIE ».
- **Navigation :** chaque écran a un lien « Retour ».
- **Partie et fin de partie :**
  - même fond, mêmes panneaux et mêmes boutons ;
  - un en-tête avec le logo et l'icône maison. Quitter une partie en cours demande une confirmation ;
  - les couleurs des pôles ne changent pas ; la fausse info révélée reste en rouge, la vraie en vert.
- **Langue :** tous les nouveaux textes existent en français et en anglais.

## 3. Hors périmètre (ce qu'on ne fait PAS)

- Pas de contenu pour « Comment jouer », « Nous connaître » et « Connexion » : ces pages viendront plus tard.
- Pas de partie publique en ligne : le bouton est prêt, la fonction viendra plus tard.
- Pas de changement des règles, du barème, des scénarios ni des illustrations de contexte (`js/illustrations.js`).

## 4. Fichiers probablement impactés

- `index.html` :
  - le bloc CSS du thème HUD est remplacé par le thème « Déclic » ;
  - les fonctions d'écran : accueil, modules, scénarios, pôles, kit ;
  - `render()` et la gestion des clics.
- `js/i18n.js` : les nouveaux textes en français et en anglais.
- `assets/fond-reseau.svg` (nouveau) : le fond carte et réseau.

## 5. Critères d'acceptation (testables dans la preview PR)

- [ ] L'accueil ressemble à la maquette 1 : barre blanche, panneau de bienvenue, cartes « Jeu virtuel » et « Jeu physique » avec interrupteurs.
- [ ] Un clic sur « Jeu virtuel » ouvre le choix du module, qui ressemble à la maquette 2.
- [ ] On choisit un module, puis « Jouer contre l'IA », un scénario, un pôle, et la partie se lance.
- [ ] Les drapeaux passent l'interface en anglais et la ramènent en français.
- [ ] La partie et la fin de partie gardent le même style, et tout se lit bien sur téléphone.
- [ ] `node scripts/validate.mjs` passe sans erreur.
- [ ] Aucun invariant de `specs/00-invariants.md` n'est cassé.
