# Spec — Tableau de bord pédagogique de Déclic

- **Issue GitHub :** Demande directe équipe / PO (mesure d'impact pédagogique temps réel en partie)
- **Statut :** `Validée`
- **Auteur(s) :** Équipe Déclic

## 1. Contexte et objectif

Permettre à chaque joueur de visualiser, dès la fin de sa partie (et dans son espace personnel), son impact pédagogique réel calculé exclusivement à partir de ses décisions effectives durant les cinq manches (M1 à M5), sans perturber le déroulement du jeu et sans jamais afficher de données fictives.

## 2. Comportement attendu

1. **Collecte silencieuse pendant les manches (`resolveRound`)** : enregistre pour chaque manche M1..M5 l'identifiant joueur/équipe, le pôle incarné, les cartes publiées, le choix du joueur (carte ou « toutes vraies »), les techniques sélectionnées et réelles, le pôle accusé et le pôle réellement responsable (en distinguant le bluff du désinformateur), les points de Confiance/Intérêt et le résultat de la manche. Les manches sont conservées en mémoire de session et persistées localement (`localStorage`) pour le suivi individuel/historique, avec possibilité de corriger ou annuler une manche et recalculer immédiatement.
2. **Tableau de bord dans l'espace joueur (écran de fin + accès depuis l'accueil)** dans l'ordre exact :
   - **SCORE D'APPRENTISSAGE** en haut à gauche (très grand, vert, `/100`, moyenne équipondérée des compétences réellement évaluables ; mention explicite des dimensions incluses et de celles en « données insuffisantes »).
   - **Quatre indicateurs détaillés** en blocs visuels (`/100`, titre, courte explication) :
     1. Capacité de détection des fausses informations
     2. Reconnaissance des techniques de manipulation (points partiels +1 / −0,5 / 0, borné `[0, 100]`, sans double pénalité)
     3. Identification des intérêts derrière l'information
     4. Capacité de discernement (bonnes détections + bons « toutes vraies » / manches évaluables)
   - **Graphique `IMPACT DU JEU`** : courbe reliant **Avant – M1 et M2** et **Après – M4 et M5** sur la reconnaissance des techniques, avec progression en points de pourcentage et gestion explicite des « données insuffisantes » / faible effectif.
   - **Histogramme `TECHNIQUES DE MANIPULATION LES MIEUX RECONNUES`** : barres horizontales empilées pour les 6 techniques (Vert = bonne identification, Rouge = fausse identification, Orange = omission, sans « bonne abstention »), classées par taux de reconnaissance, affichant les comptes directement dans les barres + le nombre d'occasions réelles, et interactives au clic/survol.
3. **États gérés** : chargement, sans données (aucune donnée fictive), données insuffisantes, partie unique vs historique multi-parties.

## 3. Hors périmètre

- Aucune modification des règles du jeu, du barème Confiance/Intérêt ni des scénarios (`scenarios/*.js`).
- Zéro dépendance externe, zéro étape de build.

## 4. Fichiers impactés

- `js/pedagogical-dashboard.js` : modèle de données, calculs documentés, graphiques SVG/HTML interactifs et persistance locale.
- `index.html` : collecte silencieuse dans `resolveRound()`, affichage dans l'espace joueur (`endHTML()` + accès « Mon espace pédagogique » depuis l'accueil), styles responsive.
- `scripts/test-dashboard.mjs` : tests unitaires complets des calculs et états.
- `specs/004-tableau-de-bord-pedagogique.md` : cette spécification.

## 5. Critères d'acceptation

- [ ] Toutes les données de manche (M1 à M5) sont enregistrées automatiquement pendant une vraie partie.
- [ ] Aucune donnée fictive n'est affichée lorsqu'aucune partie n'a été jouée.
- [ ] Les 4 indicateurs, le score global, le graphique Avant/Après et l'histogramme des 6 techniques suivent exactement les formules et l'ordre visuel demandés.
- [ ] L'interface est responsive (desktop, tablette, mobile) et respecte la charte visuelle de Déclic.
- [ ] `node scripts/test-dashboard.mjs` et `node scripts/validate.mjs` passent sans erreur (`✅`).
