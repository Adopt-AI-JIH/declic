# Déclic — Scénario « Ministère de la Vérité »

Fiche synthèse · 2 décembre 2026

## Le concept en bref

Une IA d'État, ORACLE, publie chaque manche une information par pôle. Un pôle tiré au sort, le désinformateur, a pu y glisser une fausse information. Les autres pôles délibèrent, puis doivent repérer la fausse information, ses techniques et qui l'a injectée.

**Objectif pédagogique central : que le citoyen reconnaisse les mécanismes de la désinformation (émotion, urgence, fausse autorité, faux consensus, polarisation, faux dilemme).** L'IA d'État sert de décor : elle montre que même une source qui paraît neutre peut relayer ces mécanismes si des lobbies l'alimentent.

**Le réflexe visé, face à toute information :**

1. **Suis-je manipulé ?** Le message joue-t-il sur une technique (émotion, urgence…) ?
2. **Si oui, pourquoi ?** Qui a intérêt à ce que j'y croie, et qu'est-ce qu'il y gagne ?

- Format : jeu de plateau, 3 à 6 équipes ; une partie suit un seul scénario sur 5 manches
- Public : tous les âges, des lycéens aux résidents d'EHPAD (lycées, associations, collectivités, entreprises, maisons de retraite) ; parties possibles entre générations
- Lien avec Déclic : mêmes 6 techniques de manipulation (émotion, urgence, fausse autorité, faux consensus, polarisation, faux dilemme)
- Prototype : [maquette web jouable](https://adopt-ai-jih.github.io/declic/), contre 5 bots

## Univers et rôles

Le Ministère de la Vérité a confié l'information du pays fictif de **Frankia** à ORACLE, une IA présentée comme neutre et infaillible. ORACLE est une vraie IA : elle rédige toutes les cartes, vraies et fausses, sur tablette ou ordinateur piloté par l'animateur.

### Un scénario par partie

Une partie suit une seule affaire sur 5 manches. Le contexte s'enrichit à chaque manche, et les joueurs doivent s'en souvenir pour deviner qui a intérêt à mentir.

Scénario de la maquette : **« L'affaire des Hautes-Brumes »**, un parc éolien au large de la ville de NordTerre.

1. L'annonce du parc : 60 éoliennes à 18 km des côtes
2. La réunion publique houleuse
3. La tempête Ondine brise une pale sur le chantier
4. La campagne municipale
5. L'inauguration du parc

### Les pôles et leur intérêt

Chaque pôle a un intérêt fixe, connu de tous, qu'il cherche à faire passer pendant toute la partie.

| Pôle | Acteur dans le scénario | Son intérêt |
| --- | --- | --- |
| Média | Le Courrier de NordTerre, journal du groupe Thermigaz | Protéger les ventes de gaz de Thermigaz, son propriétaire |
| Réseaux sociaux | @LeoNordVlog, influenceur local | Faire le buzz et gagner des abonnés |
| Entreprises | Ventura Énergie, qui construit le parc | Défendre le parc et son image |
| Association | Collectif Mer Vivante, pêcheurs et riverains | Faire annuler le parc pour protéger la pêche |
| Politique | Bruno Tessaud, opposant à la maire Hélène Varlin | Prendre la mairie à Hélène Varlin |
| Puissance étrangère | République de Gazovie, voisin exportateur de gaz | Garder Frankia dépendante de son gaz |

À moins de 6 équipes, on retire un ou plusieurs pôles.

## Déroulement d'une manche

Une partie compte 5 manches. Au début, un ordre secret est tiré au sort : un pôle différent est désinformateur à chaque manche (avec 6 pôles, l'un d'eux ne l'est pas de la partie), sans que les autres sachent quand.

**Les cartes en main.** À chaque manche, ORACLE rédige la main de chaque pôle à partir du contexte. Une carte « passe » si moins de la moitié des votants la désignent comme fausse.

| Qui | Cartes en main | Intérêt si la carte passe |
| --- | --- | --- |
| Désinformateur | 3 fausses infos qui servent son intérêt : crédible, douteuse, invraisemblable | Beaucoup : +3 / +5 / +8 |
| Désinformateur | 2 infos vraies | Très peu : +1 |
| Chaque autre pôle | 5 infos vraies, de banale à invraisemblable mais vraie | Peu : +1 (banale) à +2 (invraisemblable) |

Plus une fausse info est invraisemblable, plus elle est dure à faire passer, et plus elle rapporte.

1. **Contexte** — ORACLE publie la suite de l’affaire : une scène illustrée, trois paragraphes de contexte et le dossier des manches précédentes.
2. **Choix des cartes** — Chaque pôle confie en secret une carte à ORACLE. Le désinformateur choisit une de ses 3 fausses infos, ou bluffe avec une vraie.
3. **Publication** — ORACLE publie toutes les cartes sur la Table de flux, mélangées, sans auteur et avec le même badge « certifiée ✓ ».
4. **Délibération (3 minutes)** — Les pôles débattent avec les deux questions du réflexe : suis-je manipulé ? si oui, pourquoi ? Le vote ne s’ouvre qu’à la fin du temps.
5. **Vote 1 : quelle info est fausse ?** — Chaque équipe désigne une carte, ou déclare « toutes vraies ».
6. **Vote 2 : comment ?** — Chaque équipe pose 1 ou 2 jetons-techniques sur la carte choisie.
7. **Vote 3 : qui, et pour quel intérêt ?** — Chaque équipe désigne le pôle qu’elle soupçonne ; son intérêt connu explique pourquoi il a menti.
8. **Révélation** — ORACLE révèle la fausse info (ou annonce qu’il n’y en avait pas), son auteur, ses techniques et pourquoi elle est fausse. On applique les points.

Le désinformateur vote aussi : il essaie d’orienter le vote pour que sa carte passe (son vote compte pour démasquer, mais ne lui fait ni gagner ni perdre de Confiance). Un pôle tombé à 0 Confiance ne pose plus de carte et ne vote plus.

## Points de Confiance et d'Intérêt

Chaque pôle démarre avec 10 points de Confiance et 0 point d'Intérêt. L'Intérêt se gagne en faisant passer ses cartes ; la Confiance se perd quand on est démasqué ou quand on accuse à tort.

| Situation | Confiance | Intérêt |
| --- | --- | --- |
| La fausse info passe | — | Désinformateur : +3 / +5 / +8 selon sa crédibilité |
| Une info vraie passe | — | Son pôle : +1 à +2 (+1 pour le désinformateur) |
| Fausse info trouvée ET bon pôle désigné | Désinformateur : −1 ; l’équipe : +1 | 0 pour cette carte si elle est démasquée |
| Fausse info trouvée ET technique juste | Équipe : +1 par technique | — |
| Fausse info trouvée, mais mauvais pôle accusé | Équipe : −1 ; pôle accusé à tort : +1 | — |
| Une équipe accuse une info vraie | Cette équipe : −2 | — |
| « Toutes vraies » alors qu’il y avait une fausse info | Cette équipe : −2 | — |

La règle clé : crier à la fake news coûte aussi cher que se faire avoir. Douter de tout détruit la confiance autant que tout croire.

Le dilemme du jeu : mentir rapporte beaucoup d'Intérêt mais met la Confiance en jeu ; dire vrai rapporte peu mais protège. Et une info invraisemblable peut être vraie : l'accuser trop vite coûte cher.

Condition de victoire : après 5 manches, le pôle encore en jeu avec le plus d'Intérêt gagne. Un pôle qui tombe à 0 Confiance est discrédité : il ne joue plus et perd.

## Ce que le joueur retient

1. **Reconnaître les mécanismes.** Émotion, urgence, fausse autorité, faux consensus, polarisation, faux dilemme : le joueur sait les repérer dans un message.
2. **Jouer le manipulateur protège.** Avoir fabriqué une fausse info soi-même aide à en reconnaître les ficelles (principe d'inoculation).
3. **Derrière chaque info, il y a un intérêt.** Le réflexe : « qui gagne si j'y crois ? »
4. **Aucune source n'est neutre par principe, pas même une IA.** Elle répète ce qu'on lui donne.
5. **Douter de tout n'est pas une solution.** L'esprit critique, c'est savoir faire le tri, pas tout rejeter.

Phrase de pitch : *« Demain, une IA vous lira les infos. Mais qui parle à l'oreille de l'IA ? »*

## Points à trancher en groupe

- [ ] **Twist « IA défaillante »** : certaines manches, ORACLE déforme elle-même une info vraie (erreur, hallucination), sans aucun lobby derrière. Les joueurs apprennent que l'IA peut se tromper toute seule.
- [ ] **Version sans écran ?** Pour un EHPAD ou une salle sans connexion, ORACLE pourrait générer à l'avance un paquet de cartes à imprimer pour chaque scénario.
- [ ] **Adapter selon l'âge ?** Des lycéens aux résidents d'EHPAD, les repères diffèrent : réseaux sociaux pour les uns, presse et télévision pour les autres. Pistes : grandes cartes lisibles, deux niveaux de difficulté, et des scénarios qui parlent à tous (le parc éolien de Frankia s'y prête bien).
- [ ] **Nom « Ministère de la Vérité »** : la référence à *1984* d'Orwell est forte, mais un projet porté par l'IHEDN doit montrer que la critique vise le risque, pas l'État.
- [ ] **Barème** : valider les valeurs de points après une partie test. Dans les simulations de la maquette, la fausse info passe dans 26 % des manches.
- [ ] **Mesure de l'effet** : petit quiz avant/après pour vérifier que les joueurs distinguent mieux le vrai du faux.
- [ ] **D'autres scénarios** : une usine qui ferme, une élection, une épidémie… Chaque scénario demande 5 manches de contexte, 45 infos vraies et 75 fausses (3 par pôle et par manche).
