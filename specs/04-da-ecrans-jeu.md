# Spec — Nouvelle direction artistique des écrans de jeu

- **Issue GitHub :** aucune (demande directe de Tristan avec trois maquettes, le 3 décembre 2026)
- **Statut :** `Implémentée` (validée par Tristan le 3 décembre 2026 ; les images comics restent à produire)
- **Auteur(s) :** Tristan, avec Claude Code

## 1. Contexte et objectif

La spec 03 a donné au jeu son nouveau style (fond bleu nuit, logo Déclic, Urbanist, accent orange `#f59e0b`), mais seulement pour l'accueil et le choix du module. Les écrans de jeu restent chargés : beaucoup de panneaux empilés, à faire défiler. L'équipe a dessiné trois maquettes. Elles mettent chaque étape sur un seul écran et en font un moment de jeu : choisir son affaire et son camp, découvrir la scène, puis tenir ses cartes en main.

## 2. Comportement attendu

### Charte (en plus de la spec 03)

- En-tête de jeu : logo blanc et « VERSION VIRTUELLE » à gauche, au centre la manche en cours (« MANCHE 1 SUR 5 · *affaire* ») et le bouton « Dossier », icône maison à droite. Pas de bouton « Recommencer » : la maison suffit, avec la confirmation existante.
- Tableau des scores : la rangée des 6 pôles, en haut et centrée. Il garde ses couleurs, et le pôle du joueur porte « VOUS ».
- Cartes d'info : fond blanc cassé, texte sombre, coins arrondis, et une pastille « +N INTÉRÊT » en bas.
- Écran large : chaque étape tient sur la hauteur de l'écran, sans défilement. Sur téléphone, les blocs s'empilent.

### Écran 1 · Choix du scénario et du pôle (maquette 1)

Il remplace les deux écrans actuels (« Choix du scénario » puis « Choix du pôle »).

- En haut, au centre : une pastille avec l'icône du module, son nom (« DÉMOCRATIE NATIONALE ») et un interrupteur allumé. Un clic dessus ramène au choix du module.
- **À gauche :** « Qui vas-tu incarner ? / Clique sur le pôle de ton choix. », puis 6 tuiles de pôle en grille 2 × 3, chacune avec son nom et une icône blanche en trait. La tuile choisie est cerclée d'orange.
- **À droite, une liste déroulante** dans un cadre arrondi, avec une barre de défilement à curseur orange :
  - les 8 scénarios du module, chacun sur une ligne avec son titre à gauche et sa vignette (l'image de sa première manche) à droite ;
  - au survol ou une fois choisi, le court descriptif apparaît ;
  - en bas, toujours visible : le bouton « SCÉNARIO ALÉATOIRE ».
- Quand un pôle et un scénario sont choisis, le bouton « LANCER LA PARTIE » s'active.

### Écran 2 · Mise en contexte (maquette 2)

- En haut : le tableau des scores.
- **À gauche :**
  - le bandeau ORACLE (« ORACLE · BULLETIN OFFICIEL · *titre de la manche* » et le titre de l'annonce, qui s'écrit au clavier) ;
  - en dessous, le panneau « Le contexte » avec ses 3 paragraphes.
- **À droite :** l'image de la manche, **style comics, sans aucun texte** (voir § Images).
- **En bas :** un éventail de 5 cartes retournées, au dos « Déclic », avec par-dessus le bouton « VOIR MA MAIN ».
  - Les 5 cartes sont **entières**, jamais coupées par le bas de l'écran. Les cartes des bords sont plus inclinées et plus basses que celle du centre. Le bouton recouvre le haut des cartes du milieu (maquette d'éventail fournie par Tristan le 3 décembre 2026).
  - Conséquence acceptée : sur un écran de 1366 × 768, il faut défiler un peu pour voir le bas de l'éventail.
  - Sur téléphone, l'éventail est réduit pour tenir dans la largeur de l'écran.
- **Ce qui sort de l’écran principal** (gardé derrière le bouton « Dossier » de l’en-tête, qui ouvre un panneau latéral, disponible à toutes les étapes de la partie) :
  - le dossier des manches précédentes ;
  - la liste des acteurs et de leurs intérêts ;
  - le rappel des règles.

### Écran 3 · Ma main (maquette 3)

- En haut : le tableau des scores.
- Un bandeau « VOTRE INTÉRÊT : *intérêt du pôle* ».
- Si le joueur est désinformateur, un second bandeau rouge : « VOUS ÊTES DÉSINFORMATEUR ».
- **5 cartes en ligne :**
  - une info vraie a un cadre vert et une pastille ✓ en haut à gauche ;
  - une fausse info a un cadre rouge et un tampon « FAKE ! » incliné ;
  - chaque carte montre le texte, « SOURCE : … » et la pastille du gain d'Intérêt.
- **Le gain affiché suit le barème actuel :**
  - fausse info : +3, +5 ou +8 ;
  - vraie info : +1 ou +2 ;
  - vraie info jouée par le désinformateur : +1.
  - Les +4 et +6 de la maquette sont des exemples.
- Un clic sélectionne une carte (elle se soulève, avec un contour orange).
- « SOUMETTRE » envoie la carte choisie ; il reste grisé tant qu'aucune carte n'est choisie.

### Écran 4 · Table de flux et vote (même charte que les maquettes 1 à 3, ajouté le 3 décembre 2026)

- En haut : le tableau des scores.
- Une barre : « TABLE DE FLUX » à gauche, le bandeau du réflexe (« suis-je manipulé ? si oui, pourquoi ? ») au centre, le minuteur dans une pastille à droite.
- **Les cartes publiées** reprennent le style de la main (fond blanc, coins arrondis), avec un cadre bleu-vert neutre : on ne sait pas encore lesquelles sont fausses. Chacune porte la mention « ORACLE · information certifiée ✓ », le texte et la source. La carte du joueur porte « Votre carte » et ne peut pas être choisie.
- **Le vote**, en trois bandeaux numérotés sous les cartes :
  1. Quelle info est fausse ? Un clic sur une carte (elle se soulève, contour orange), ou le bouton « Toutes les infos sont vraies ».
  2. Comment ? Les 6 techniques en pastilles, 1 ou 2 au choix.
  3. Qui, et pour quel intérêt ? Les pôles en tuiles à icône, comme sur l'écran de choix, avec leur intérêt en petit.
- Le bouton « VALIDER MON VOTE » reste grisé jusqu'à la fin du temps et tant que le vote est incomplet. Un message dit ce qu'il manque.
- **La délibération** (messages des bots) est dans une colonne à droite sur ordinateur, sous le vote sur téléphone.
- Le désinformateur voit les cartes sans pouvoir voter, et le bandeau rouge « VOUS ÊTES DÉSINFORMATEUR ».

### Images de contexte « style comics »

- **Une image par type de scène** (les 17 types de `docs/direction-artistique.md` § 7 : `annonce`, `usine`, `hopital`…), rangée dans `assets/scenes/<type>.webp`. Chaque manche, y compris celles du générateur aléatoire, choisit déjà son type de scène : elle reçoit donc l'image correspondante sans toucher aux scénarios.
- **Style :** celui de l'image de référence `docs/images/reference-comics.webp` (incendie de voitures, pompiers).
  - Une scène réaliste, retravaillée en comics : contours encrés noirs, trame de points, couleurs saturées.
  - Une lumière dramatique, et une palette chaude (orange, rouge) contrastée avec des bleus froids ;
  - format paysage 4:3, environ 1200 × 900 px, moins de 250 Ko.
- **Aucun texte dans l'image :** ni enseigne, ni bulle, ni bandeau. Le texte du panneau (`"usine:TEXTE"`) n'est plus dessiné.
- **Si une image manque**, le jeu affiche l'illustration SVG actuelle (`sceneSVG`) : rien ne casse pendant la production des images.
- `docs/direction-artistique.md` reçoit une section « Images comics » avec ces règles et le prompt type pour les générer.

## 3. Hors périmètre (ce qu'on ne fait PAS)

- Pas de changement des règles, du barème, des scénarios ni du générateur.
- Les écrans de révélation et de fin ne sont pas redessinés (pas encore de maquette). Ils prennent seulement le nouvel en-tête et le nouveau tableau des scores, avec la charte de la spec 03.
- Pas de suppression de `js/illustrations.js` : il reste la solution de secours.

## 4. Fichiers probablement impactés

- `index.html` :
  - CSS des écrans de jeu ;
  - `scenarioPickHTML()` et `poleHTML()`, fusionnés en un seul écran ;
  - les phases `news` et `hand` de `gameHTML()` ;
  - `boardHTML()` et `cardHTML()` ;
  - `drawScene()`, qui utilise l'image si elle existe et sinon le SVG ;
  - la gestion des clics (« Dossier »).
- `js/i18n.js` : les nouveaux textes en français et en anglais.
- `assets/scenes/*.webp` (nouveau) : les images comics.
- `docs/direction-artistique.md` : la section « Images comics ».
- `scripts/validate.mjs` : inchangé (le secours SVG est déjà vérifié par le contrôle des scènes `sceneSVG`).

## 5. Critères d'acceptation (testables dans la preview PR)

- [ ] Après « Jouer contre l'IA », un seul écran permet de choisir le pôle (tuiles) et le scénario (liste déroulante avec vignettes et « Scénario aléatoire »), puis de lancer la partie.
- [ ] La mise en contexte montre les scores, le bulletin ORACLE, le contexte, l'image comics sans texte et « Voir ma main ». Le haut de l'écran tient sans défiler sur un ordinateur.
- [ ] Les 5 cartes « Déclic » de l'éventail sont entières (aucune coupée), sur ordinateur comme sur téléphone.
- [ ] Le dossier et les acteurs restent accessibles par le bouton « Dossier ».
- [ ] « Ma main » affiche l'intérêt du pôle, le bandeau désinformateur quand il le faut, les 5 cartes (✓ vert ou « FAKE ! » rouge) et le bon gain d'Intérêt, et « Soumettre » envoie la carte.
- [ ] Sans image comics pour une scène, l'ancienne illustration s'affiche.
- [ ] Tout se lit sur téléphone, en français et en anglais.
- [ ] `node scripts/validate.mjs` passe sans erreur.
- [ ] Aucun invariant de `specs/00-invariants.md` n'est cassé.

## 6. Points à valider

1. **Qui produit les 17 images comics ?** L'équipe, avec un générateur d'images (Midjourney, DALL·E, Gemini…) à partir du prompt type, ou une autre source. Le code peut être livré avant les images, grâce au secours SVG.
2. **Une image par type de scène (17), ou une par manche (80) ?** Une par type est recommandée : c'est réaliste et cela couvre aussi le scénario aléatoire.
